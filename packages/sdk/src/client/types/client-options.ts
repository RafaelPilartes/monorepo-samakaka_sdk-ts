export interface ClientOptions {
  /** Address of the API, without the version. */
  baseUrl: string;
  /** Optional: a key only raises the limit of requests per minute. */
  apiKey?: string;
  /** 10 seconds by default. */
  timeoutMs?: number;
  /** Replaces the global `fetch`. */
  fetch?: typeof fetch;
}
