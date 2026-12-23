import { fileURLToPath } from 'node:url';

import { Validator } from '@seriousme/openapi-schema-validator';
import { describe, expect, it } from 'vitest';

import { contract, schemaErrors, schemaMismatches } from '../src/contract';

const operations = Object.entries(contract.paths).flatMap(([path, methods]) =>
  Object.entries(methods).map(([method, operation]) => ({ path, method, ...operation })),
);

function escapePointer(segment: string): string {
  return encodeURIComponent(segment.replaceAll('~', '~0').replaceAll('/', '~1'));
}

it('is a valid OpenAPI 3.1 document', async () => {
  const file = fileURLToPath(new URL('../openapi.yaml', import.meta.url));
  const validator = new Validator();
  expect(await validator.validate(file)).toEqual({ valid: true });
  expect(validator.version).toBe('3.1');
});

describe('operations', () => {
  it('have unique ids and known tags', () => {
    const ids = operations.map(({ operationId }) => operationId);
    expect(new Set(ids).size).toBe(ids.length);
    const tags = contract.tags.map(({ name }) => name);
    expect(operations.flatMap((operation) => operation.tags)).toSatisfy((used: string[]) =>
      used.every((tag) => tags.includes(tag)),
    );
  });

  it.each(operations)('$method $path is versioned and has the common errors', (operation) => {
    expect(operation.path).toMatch(/^\/v1\//);
    expect(Object.keys(operation.responses)).toEqual(
      expect.arrayContaining(['400', '401', '429', '500', '503']),
    );
    expect('404' in operation.responses).toBe(operation.path.includes('{'));
  });

  it.each(operations)('$method $path has a body schema that compiles', (operation) => {
    const [status = ''] = Object.keys(operation.responses);
    const pointer = ['paths', operation.path, operation.method, 'responses', status]
      .concat('content', 'application/json', 'schema')
      .map(escapePointer)
      .join('/');
    expect(schemaErrors(`#/${pointer}`, {})).toContain(" must have required property 'data'");
  });
});

describe('parameters', () => {
  const inOperations = operations.flatMap(({ path, method, parameters = [], ...operation }) =>
    parameters.map((parameter, position) => ({
      ...parameter,
      owner: operation.operationId,
      isDraft: operation['x-stability'] === 'draft',
      pointer: ['paths', path, method, 'parameters', String(position)].map(escapePointer).join('/'),
    })),
  );
  const shared = Object.entries(contract.components.parameters).map(([owner, parameter]) => ({
    ...parameter,
    owner,
    isDraft: false,
    pointer: `components/parameters/${owner}`,
  }));
  const parameters = [...inOperations, ...shared].filter(
    ({ name }) => name !== undefined && name !== 'If-None-Match',
  );

  it.each(parameters)('$owner: $name has a name for people', ({ schema }) => {
    expect(schema?.title).toMatch(/^[A-Z]/);
  });

  it.each(parameters.filter(({ isDraft }) => !isDraft))(
    '$owner: $name has an example that it accepts',
    ({ example, pointer }) => {
      expect(example).toBeDefined();
      expect(schemaErrors(`#/${pointer}/schema`, example)).toEqual([]);
    },
  );
});

describe('corrections', () => {
  const report = { path: '/v1/banks', suggestion: 'x', evidenceUrl: 'https://www.bna.ao/' };

  it.each([
    [{ ...report, evidenceUrl: 'javascript:alert(1)' }],
    [{ ...report, evidenceUrl: 'https://' }],
    [{ ...report, email: 'someone@example.com' }],
    [{ ...report, path: '/admin' }],
  ])('cannot be %j', (request) => {
    expect(schemaMismatches('CorrectionRequest', report)).toEqual([]);
    expect(schemaErrors('#/components/schemas/CorrectionRequest', request)).not.toEqual([]);
  });
});

describe('examples', () => {
  const schemas = Object.entries(contract.components.schemas).flatMap(([name, { examples = [] }]) =>
    examples.map((example) => ({ name, example })),
  );
  it.each(schemas)('of $name match the schema', ({ name, example }) => {
    expect(schemaMismatches(name, example)).toEqual([]);
  });

  const errors = Object.values(contract.components.responses).flatMap(({ content = {} }) =>
    Object.values(content['application/json']?.examples ?? {}).map(({ value }) => value),
  );
  it('of errors match the schema and cover every code', () => {
    expect(errors.flatMap((error) => schemaMismatches('ErrorResponse', error))).toEqual([]);
    const codes = (errors as { error: { code: string } }[]).map(({ error }) => error.code);
    expect(codes.sort()).toEqual([...(contract.components.schemas.ErrorCode?.enum ?? [])].sort());
  });

  it('of requests match the schema', () => {
    const request = contract.paths['/v1/corrections']?.post?.requestBody;
    const examples = Object.values(request?.content['application/json']?.examples ?? {});
    expect(examples).not.toEqual([]);
    expect(examples.flatMap(({ value }) => schemaMismatches('CorrectionRequest', value))).toEqual(
      [],
    );
  });
});
