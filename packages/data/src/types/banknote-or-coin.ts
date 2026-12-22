import type { Currency } from './currency';
import type { DecimalString } from './decimal-string';

export const CASH_KINDS = ['banknote', 'coin'] as const;
export type CashKind = (typeof CASH_KINDS)[number];

export const BANKNOTE_SUBSTRATES = ['polymer', 'cotton-paper'] as const;
export type BanknoteSubstrate = (typeof BANKNOTE_SUBSTRATES)[number];

export interface BanknoteOrCoin {
  id: string;
  kind: CashKind;
  faceValue: DecimalString;
  currency: Currency;
  series: string;
  color: string | null;
  widthMm: number | null;
  heightMm: number | null;
  substrate: BanknoteSubstrate | null;
  circulationFrom: string | null;
  inCirculation: boolean;
  legalBasis: string;
}
