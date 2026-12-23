import { readFileSync } from 'node:fs';

import { Ajv2020 } from 'ajv/dist/2020.js';
import addFormats from 'ajv-formats';
import { parse } from 'yaml';

export interface Schema {
  $ref?: string;
  enum?: unknown[];
  examples?: unknown[];
  items?: Schema;
  oneOf?: Schema[];
  properties?: Record<string, Schema>;
}

interface MediaType {
  schema: Schema;
  examples?: Record<string, { value: unknown }>;
}

export interface Response {
  $ref?: string;
  content?: Record<string, MediaType>;
}

export interface Parameter {
  $ref?: string;
  name?: string;
  example?: unknown;
  schema?: Schema & { title?: string };
}

export interface Operation {
  operationId: string;
  tags: string[];
  'x-stability'?: string;
  parameters?: Parameter[];
  requestBody?: { content: Record<string, MediaType> };
  responses: Record<string, Response>;
}

interface Contract {
  tags: { name: string }[];
  paths: Record<string, Record<string, Operation>>;
  components: {
    parameters: Record<string, Parameter>;
    responses: Record<string, Response>;
    schemas: Record<string, Schema>;
  };
}

export const contract = parse(
  readFileSync(new URL('../openapi.yaml', import.meta.url), 'utf8'),
) as Contract;

const CONTRACT_ID = 'contract';
const ajv = new Ajv2020({ allErrors: true, strict: false });
addFormats(ajv);
ajv.addSchema({ $id: CONTRACT_ID, ...contract });

/** Compiling also fails if a `$ref` points nowhere. */
export function schemaErrors(pointer: string, value: unknown): string[] {
  const validate = ajv.compile({ $ref: `${CONTRACT_ID}${pointer}` });
  void validate(value);
  return (validate.errors ?? []).map((error) => `${error.instancePath} ${error.message ?? ''}`);
}

function resolve(schema: Schema): Schema {
  const name = schema.$ref?.split('/').at(-1);
  return name === undefined ? schema : resolve(contract.components.schemas[name] ?? {});
}

/** Fields of a valid value that its schema does not mention. */
export function undocumentedFields(schema: Schema, value: unknown): string[] {
  const { items, oneOf = [], properties = {} } = resolve(schema);
  if (Array.isArray(value)) {
    return items ? value.flatMap((item) => undocumentedFields(items, item)) : [];
  }
  if (typeof value !== 'object' || value === null) return [];
  if (oneOf[0]) return undocumentedFields(oneOf[0], value);
  return Object.entries(value).flatMap(([field, fieldValue]) => {
    const fieldSchema = properties[field];
    return fieldSchema ? undocumentedFields(fieldSchema, fieldValue) : [field];
  });
}

export function schemaMismatches(name: string, value: unknown): string[] {
  const pointer = `#/components/schemas/${name}`;
  return [...schemaErrors(pointer, value), ...undocumentedFields({ $ref: pointer }, value)];
}
