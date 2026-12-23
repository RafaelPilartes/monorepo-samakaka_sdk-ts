import { ApiError } from './api-error';
import { readResponse } from './read-response';
import type { ApiReceipt, ApiResponse, ClientOptions, DatasetMeta } from './types';

const DEFAULT_TIMEOUT_MS = 10_000;

type QueryValue = string | number | boolean | readonly string[] | undefined;
type Query = Record<string, QueryValue>;

type Segments = readonly (string | number)[];

/** Trusts the API to answer with the types of its contract. */
export interface RequestSender {
  get: <Data, Meta = DatasetMeta>(
    segments: Segments,
    query?: object,
  ) => Promise<ApiResponse<Data, Meta>>;
  post: <Data>(segments: Segments, body: object) => Promise<ApiReceipt<Data>>;
}

function buildUrl(baseUrl: string, segments: Segments, query: Query): string {
  const path = segments.map((segment) => encodeURIComponent(segment)).join('/');
  const search = new URLSearchParams();
  for (const [name, value] of Object.entries(query)) {
    if (value !== undefined) search.set(name, String(value));
  }
  const suffix = search.size > 0 ? `?${search.toString()}` : '';
  return `${baseUrl.replace(/\/+$/, '')}/v1/${path}${suffix}`;
}

/** An empty code would ask for the whole list, and a dotted one for another route. */
function isUnsafeSegment(segment: string | number): boolean {
  return ['', '.', '..'].includes(String(segment).trim());
}

function toApiError(error: unknown): ApiError {
  if (error instanceof ApiError) return error;
  const isTimeout = error instanceof Error && error.name === 'TimeoutError';
  return new ApiError({ code: isTimeout ? 'timeout' : 'network_error' }, { cause: error });
}

export function createRequest({
  baseUrl,
  apiKey,
  timeoutMs = DEFAULT_TIMEOUT_MS,
  fetch: customFetch,
}: ClientOptions): RequestSender {
  const commonHeaders: Record<string, string> = { Accept: 'application/json' };
  if (apiKey !== undefined) commonHeaders.Authorization = `Bearer ${apiKey}`;

  async function send(segments: Segments, query: object, body?: object): Promise<unknown> {
    if (segments.some(isUnsafeSegment)) throw new ApiError({ code: 'invalid_request' });
    const url = buildUrl(baseUrl, segments, query as Query);
    try {
      const response = await (customFetch ?? fetch)(url, {
        headers: commonHeaders,
        ...(body && {
          method: 'POST',
          headers: { ...commonHeaders, 'Content-Type': 'application/json' },
          body: JSON.stringify(body),
        }),
        signal: AbortSignal.timeout(timeoutMs),
      });
      return await readResponse(response, body === undefined);
    } catch (error) {
      throw toApiError(error);
    }
  }

  return {
    get: async <Data, Meta = DatasetMeta>(segments: Segments, query: object = {}) =>
      (await send(segments, query)) as ApiResponse<Data, Meta>,
    post: async <Data>(segments: Segments, body: object) =>
      (await send(segments, {}, body)) as ApiReceipt<Data>,
  };
}
