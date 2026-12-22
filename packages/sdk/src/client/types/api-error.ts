/** Codes of the API contract, plus the last three, which come from the client itself. */
export type KnownApiErrorCode =
  | 'invalid_request'
  | 'invalid_api_key'
  | 'not_found'
  | 'unsupported_year'
  | 'rate_limited'
  | 'internal_error'
  | 'service_unavailable'
  | 'network_error'
  | 'timeout'
  | 'invalid_response';

/** The API may add codes, so any text is accepted. */
export type ApiErrorCode = KnownApiErrorCode | (string & {});

export interface ApiErrorDetail {
  field: string;
  code: string;
}

export interface ApiErrorInfo {
  code: ApiErrorCode;
  /** HTTP status; `null` when there was no response. */
  status: number | null;
  /** Portuguese text for the end user; `null` when only the developer can fix the problem. */
  userMessage: string | null;
  details: ApiErrorDetail[];
  requestId: string | null;
  /** Seconds to wait before trying again, when the API says so. */
  retryAfterSeconds: number | null;
}
