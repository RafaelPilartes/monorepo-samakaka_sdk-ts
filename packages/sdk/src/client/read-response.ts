import { ApiError } from './api-error';
import type { ApiErrorDetail, ApiReceipt } from './types';

interface ErrorBody {
  error: {
    code: string;
    message: string | null;
    details: ApiErrorDetail[];
    requestId: string;
  };
}

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function isErrorBody(body: unknown): body is ErrorBody {
  return isObject(body) && isObject(body.error) && typeof body.error.code === 'string';
}

function isReceipt(body: unknown): body is ApiReceipt<unknown> {
  return isObject(body) && 'data' in body;
}

function hasMeta(body: object): boolean {
  return 'meta' in body && isObject(body.meta);
}

function parseJson(text: string): unknown {
  try {
    return JSON.parse(text);
  } catch {
    // A proxy in the way may answer with HTML; the caller reports it as an invalid response.
    return undefined;
  }
}

function readRetryAfter(response: Response): number | null {
  const seconds = response.headers.get('Retry-After') ?? '';
  return /^\d+$/.test(seconds) ? Number(seconds) : null;
}

/** Returns the body of a success and throws an `ApiError` for anything else. */
export async function readResponse(
  response: Response,
  needsMeta: boolean,
): Promise<ApiReceipt<unknown>> {
  const { ok, status } = response;
  const body = parseJson(await response.text());
  if (ok && isReceipt(body) && (!needsMeta || hasMeta(body))) return body;

  const retryAfterSeconds = readRetryAfter(response);
  if (ok || !isErrorBody(body)) {
    throw new ApiError({ code: 'invalid_response', status, retryAfterSeconds });
  }
  const { code, message, details, requestId } = body.error;
  throw new ApiError({ code, status, userMessage: message, details, requestId, retryAfterSeconds });
}
