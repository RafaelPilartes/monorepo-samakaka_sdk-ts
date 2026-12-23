export type IndicatorFrequency = 'daily' | 'monthly' | 'quarterly' | 'yearly' | 'irregular';

export interface Observation {
  /** YYYY-MM-DD, YYYY-MM, YYYY-Qn or YYYY, depending on the frequency. */
  period: string;
  /** Decimal text. */
  value: string;
  sourceUrl: string;
  readAt: string;
}

export interface Indicator {
  id: string;
  name: string;
  issuer: string;
  unit: 'percent';
  frequency: IndicatorFrequency;
  /** `null` until the first reading. */
  latest: Observation | null;
  /** There may be a newer value, because the source could not be read. */
  isStale: boolean;
}

export interface IndicatorsMeta {
  /** `null` without values. */
  updatedAt: string | null;
  isStale: boolean;
}
