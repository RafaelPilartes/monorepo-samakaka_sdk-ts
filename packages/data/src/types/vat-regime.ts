import type { DecimalString } from './decimal-string';

export const VAT_REGIME_IDS = ['exclusion', 'simplified', 'general'] as const;
export type VatRegimeId = (typeof VAT_REGIME_IDS)[number];

export interface VatRegime {
  id: VatRegimeId;
  name: string;
  /** Inclusive lower bound of the yearly turnover. */
  turnoverFrom: DecimalString | null;
  /** Exclusive upper bound of the yearly turnover. */
  turnoverBelow: DecimalString | null;
  legalBasis: string;
}
