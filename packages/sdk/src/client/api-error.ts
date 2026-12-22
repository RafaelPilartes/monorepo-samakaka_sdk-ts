import type { ApiErrorCode, ApiErrorDetail, ApiErrorInfo } from './types';

/** Any failure of an API request. Decide by `code`. */
export class ApiError extends Error implements ApiErrorInfo {
  override readonly name = 'ApiError';
  readonly code: ApiErrorCode;
  readonly status: number | null;
  readonly userMessage: string | null;
  readonly details: ApiErrorDetail[];
  readonly requestId: string | null;
  readonly retryAfterSeconds: number | null;

  constructor(info: Pick<ApiErrorInfo, 'code'> & Partial<ApiErrorInfo>, options?: ErrorOptions) {
    super(`Samakaka API request failed: ${info.code}`, options);
    this.code = info.code;
    this.status = info.status ?? null;
    this.userMessage = info.userMessage ?? null;
    this.details = info.details ?? [];
    this.requestId = info.requestId ?? null;
    this.retryAfterSeconds = info.retryAfterSeconds ?? null;
  }
}
