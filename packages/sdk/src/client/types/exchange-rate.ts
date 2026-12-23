export type ExchangeInstitution = 'BNA' | 'BFA' | 'BAI';
export type ExchangeRateType = 'reference' | 'transfer' | 'cash';

export interface ExchangeRate {
  institution: ExchangeInstitution;
  /** ISO 4217 code. */
  currency: string;
  type: ExchangeRateType;
  /** ISO date (YYYY-MM-DD). */
  date: string;
  /** Kwanzas the institution pays for one unit, as decimal text. */
  buy: string;
  /** Kwanzas the institution charges for one unit, as decimal text. */
  sell: string;
  sourceUrl: string;
  readAt: string;
  /** There may be a newer rate, because the institution could not be read. */
  isStale: boolean;
}

export interface ExchangeRatesMeta {
  /** `null` without rates. */
  updatedAt: string | null;
  isStale: boolean;
}

export interface ExchangeRatesFilter {
  institution: ExchangeInstitution;
  currency: string;
  /** YYYY-MM-DD, like `to`. At most 366 days apart. */
  from: string;
  to: string;
}
