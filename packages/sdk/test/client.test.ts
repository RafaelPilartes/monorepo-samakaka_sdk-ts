import { contract, schemaMismatches } from '@samakaka-sdk/api-contract';
import { describe, expect, it, vi } from 'vitest';

import * as sdk from '../src';
import { ApiError } from '../src/client/api-error';
import { createClient } from '../src/client/create-client';
import type { ClientOptions, SamakakaClient } from '../src/client/types';

const BASE_URL = 'https://api.test';
const success = { data: [], meta: { updatedOn: '2026-12-22', sourceIds: [] } };

function setUp(respond: () => Response | Promise<Response>, options: Partial<ClientOptions> = {}) {
  const fetchStub = vi.fn<typeof fetch>(async () => respond());
  const client = createClient({ baseUrl: BASE_URL, fetch: fetchStub, ...options });
  return { client, fetchStub };
}

function requestedUrl({ fetchStub }: Pick<ReturnType<typeof setUp>, 'fetchStub'>): string {
  const input = fetchStub.mock.calls[0]?.[0];
  if (typeof input !== 'string') throw new Error('Expected a request to a text URL');
  return input;
}

async function catchError(promise: Promise<unknown>): Promise<ApiError> {
  const error: unknown = await promise.then(
    () => null,
    (reason: unknown) => reason,
  );
  if (!(error instanceof ApiError)) throw new Error('Expected an ApiError');
  return error;
}

const correction = {
  path: '/v1/banks/BAI',
  field: 'name',
  suggestion: 'Banco Angolano de Investimentos, S.A.',
  evidenceUrl: 'https://www.bna.ao/',
};

/** Each method with every argument it takes, and the URL the contract gives it. */
const calls: Record<
  keyof SamakakaClient,
  [call: (client: SamakakaClient) => Promise<unknown>, path: string, query: string]
> = {
  listProvinces: [(client) => client.listProvinces(), '/v1/provinces', ''],
  getProvince: [(client) => client.getProvince('AOLDA05'), '/v1/provinces/{code}', ''],
  listMunicipalities: [
    (client) => client.listMunicipalities({ provinceCode: 'AOLDA05' }),
    '/v1/municipalities',
    'provinceCode=AOLDA05',
  ],
  getMunicipality: [
    (client) => client.getMunicipality('AOLDA0501'),
    '/v1/municipalities/{code}',
    '',
  ],
  listCommunes: [
    (client) => client.listCommunes({ municipalityCode: 'AOCDA0102' }),
    '/v1/communes',
    'municipalityCode=AOCDA0102',
  ],
  getCommune: [(client) => client.getCommune('AOCDA010201'), '/v1/communes/{code}', ''],
  searchTerritory: [
    (client) => client.searchTerritory('uíge', { kinds: ['province', 'commune'], limit: 5 }),
    '/v1/territory/search',
    'kinds=province%2Ccommune&limit=5&query=u%C3%ADge',
  ],
  getTerritoryChain: [
    (client) => client.getTerritoryChain('AOCDA01'),
    '/v1/territory/{code}/chain',
    '',
  ],
  listHolidays: [
    (client) => client.listHolidays(2026, { include: ['holiday', 'bridge'] }),
    '/v1/holidays/{year}',
    'include=holiday%2Cbridge',
  ],
  listDaysOff: [(client) => client.listDaysOff(), '/v1/days-off', ''],
  listIrtTables: [
    (client) => client.listIrtTables({ onDate: '2026-12-22' }),
    '/v1/taxes/irt-tables',
    'onDate=2026-12-22',
  ],
  listVatRates: [
    (client) => client.listVatRates({ onDate: '2026-12-22' }),
    '/v1/taxes/vat-rates',
    'onDate=2026-12-22',
  ],
  listVatRegimes: [(client) => client.listVatRegimes(), '/v1/taxes/vat-regimes', ''],
  listBanks: [
    (client) => client.listBanks({ ibanBankCode: '0040' }),
    '/v1/banks',
    'ibanBankCode=0040',
  ],
  getBank: [(client) => client.getBank('BAI'), '/v1/banks/{code}', ''],
  listLanguages: [(client) => client.listLanguages(), '/v1/languages', ''],
  listBanknotesAndCoins: [
    (client) => client.listBanknotesAndCoins({ inCirculation: false }),
    '/v1/banknotes-and-coins',
    'inCirculation=false',
  ],
  listPhonePrefixes: [(client) => client.listPhonePrefixes(), '/v1/phone-prefixes', ''],
  listDocumentFormats: [(client) => client.listDocumentFormats(), '/v1/document-formats', ''],
  listSources: [(client) => client.listSources(), '/v1/sources', ''],
  getSource: [(client) => client.getSource('lei-14-25'), '/v1/sources/{id}', ''],
  listLatestExchangeRates: [
    (client) => client.listLatestExchangeRates({ institution: 'BNA', currency: 'USD' }),
    '/v1/exchange-rates/latest',
    'institution=BNA&currency=USD',
  ],
  listExchangeRates: [
    (client) =>
      client.listExchangeRates({
        institution: 'BNA',
        currency: 'USD',
        from: '2026-12-01',
        to: '2026-12-22',
      }),
    '/v1/exchange-rates',
    'institution=BNA&currency=USD&from=2026-12-01&to=2026-12-22',
  ],
  listIndicators: [(client) => client.listIndicators(), '/v1/indicators', ''],
  listObservations: [
    (client) => client.listObservations('luibor-3m'),
    '/v1/indicators/{id}/observations',
    '',
  ],
  createCorrection: [(client) => client.createCorrection(correction), '/v1/corrections', ''],
};

describe('requests', () => {
  it('there is one method per stable operation of the contract', () => {
    const stable = Object.entries(contract.paths).flatMap(([path, methods]) =>
      Object.values(methods)
        .filter((operation) => operation['x-stability'] !== 'draft')
        .map(({ operationId }) => [operationId, path]),
    );
    const covered = Object.entries(calls).map(([name, [, path]]) => [name, path]);
    expect(covered).toEqual(stable);
  });

  it.each(Object.entries(calls))('%s follows the contract', async (_name, [call, path, query]) => {
    const { client, fetchStub } = setUp(() => Response.json(success));
    expect(await call(client)).toEqual(success);

    const url = new URL(requestedUrl({ fetchStub }));
    expect(url.origin).toBe(BASE_URL);
    expect(url.pathname).toMatch(new RegExp(`^${path.replace(/\{\w+\}/, '[^/]+')}$`));
    expect(url.search).toBe(query && `?${query}`);

    const documented = (contract.paths[path]?.get?.parameters ?? []).map(
      ({ $ref, name }) =>
        name ?? contract.components.parameters[$ref?.split('/').at(-1) ?? '']?.name,
    );
    expect([...url.searchParams.keys()].filter((name) => !documented.includes(name))).toEqual([]);
  });

  it('only send a body with a correction', async () => {
    const receipt = { data: { id: '01' } };
    const { client, fetchStub } = setUp(() => Response.json(receipt, { status: 202 }), {
      apiKey: 'test-key',
    });
    expect(await client.createCorrection(correction)).toEqual(receipt);
    const options = fetchStub.mock.calls[0]?.[1];
    expect(options?.method).toBe('POST');
    expect(Object.fromEntries(new Headers(options?.headers))).toEqual({
      accept: 'application/json',
      authorization: 'Bearer test-key',
      'content-type': 'application/json',
    });
    const body = JSON.parse(options?.body as string) as unknown;
    expect(body).toEqual(correction);
    expect(schemaMismatches('CorrectionRequest', body)).toEqual([]);

    const query = setUp(() => Response.json(success));
    await query.client.listBanks();
    expect(query.fetchStub.mock.calls[0]?.[1]).not.toHaveProperty('body');
  });

  it('send the key only when there is one', async () => {
    const withKey = setUp(() => Response.json(success), { apiKey: 'test-key' });
    await withKey.client.listBanks();
    const withoutKey = setUp(() => Response.json(success));
    await withoutKey.client.listBanks();

    const [headers, anonymousHeaders] = [withKey, withoutKey].map(
      ({ fetchStub }) => new Headers(fetchStub.mock.calls[0]?.[1]?.headers),
    );
    expect(headers?.get('Authorization')).toBe('Bearer test-key');
    expect(anonymousHeaders?.has('Authorization')).toBe(false);
  });

  it('escape codes and accept a base URL with a final slash', async () => {
    const { client, fetchStub } = setUp(() => Response.json(success), { baseUrl: `${BASE_URL}/` });
    await client.getBank('../sources?x=1');
    expect(requestedUrl({ fetchStub })).toBe(`${BASE_URL}/v1/banks/..%2Fsources%3Fx%3D1`);
  });

  it.each(['', ' ', '.', '..'])('are not sent for the code %j', async (code) => {
    const { client, fetchStub } = setUp(() => Response.json(success));
    expect(await catchError(client.getBank(code))).toMatchObject({
      code: 'invalid_request',
      status: null,
    });
    expect(fetchStub).not.toHaveBeenCalled();
  });
});

describe('failures', () => {
  it('carry everything the API says', async () => {
    const error = {
      code: 'rate_limited',
      message: 'Demasiados pedidos.',
      details: [],
      requestId: 'req_01',
    };
    const { client } = setUp(() =>
      Response.json({ error }, { status: 429, headers: { 'Retry-After': '30' } }),
    );
    expect(await catchError(client.listBanks())).toMatchObject({
      code: 'rate_limited',
      status: 429,
      userMessage: 'Demasiados pedidos.',
      requestId: 'req_01',
      retryAfterSeconds: 30,
    });
  });

  it.each([
    ['an HTML page from a proxy', () => new Response('<html>', { status: 502 }), 502],
    ['a success without data', () => Response.json({}), 200],
    ['data without its sources', () => Response.json({ data: [] }), 200],
    ['a success that is not JSON', () => new Response('ok'), 200],
  ])('report %s as an invalid response', async (_name, respond, status) => {
    const { client } = setUp(respond);
    expect(await catchError(client.listBanks())).toMatchObject({
      code: 'invalid_response',
      status,
    });
  });

  it('tell a network failure from a timeout', async () => {
    const offline = setUp(() => Promise.reject(new TypeError('fetch failed')));
    expect(await catchError(offline.client.listBanks())).toMatchObject({
      code: 'network_error',
      status: null,
    });

    const slowFetch: typeof fetch = (_url, init) =>
      new Promise((_resolve, reject) => {
        init?.signal?.addEventListener('abort', () => {
          reject(init.signal?.reason as Error);
        });
      });
    const slow = createClient({ baseUrl: BASE_URL, fetch: slowFetch, timeoutMs: 5 });
    expect(await catchError(slow.listBanks())).toMatchObject({ code: 'timeout', status: null });
  });
});

it('the package does not export the client while the API is not online', () => {
  expect(Object.keys(sdk)).not.toContain('createClient');
});
