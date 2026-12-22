import { ApiError } from './api-error';
import { readResponse } from './read-response';
import type { ApiResponse, ClientOptions } from './types';

const DEFAULT_TIMEOUT_MS = 10_000;

type QueryValue = string | number | boolean | readonly string[] | undefined;
type Query = Record<string, QueryValue>;

/** Sends a `GET` and trusts the API to answer with the type of its contract. */
export type SendRequest = <Data>(
  segments: readonly (string | number)[],
  query?: object,
) => Promise<ApiResponse<Data>>;

function buildUrl(baseUrl: string, segments: readonly (string | number)[], query: Query): string {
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
}: ClientOptions): SendRequest {
  const headers: Record<string, string> = { Accept: 'application/json' };
  if (apiKey !== undefined) headers.Authorization = `Bearer ${apiKey}`;

  return async <Data>(segments: readonly (string | number)[], query: object = {}) => {
    if (segments.some(isUnsafeSegment)) throw new ApiError({ code: 'invalid_request' });
    const url = buildUrl(baseUrl, segments, query as Query);
    try {
      const response = await (customFetch ?? fetch)(url, {
        headers,
        signal: AbortSignal.timeout(timeoutMs),
      });
      return (await readResponse(response)) as ApiResponse<Data>;
    } catch (error) {
      throw toApiError(error);
    }
  };
}
