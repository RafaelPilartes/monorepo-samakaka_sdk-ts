import type { Currency } from './currency';
import type { DecimalString } from './decimal-string';

export interface IncomeTaxBracket {
  order: number;
  lowerBoundExclusive: DecimalString;
  /** `null` in the last bracket, which has no upper bound. */
  upperBoundInclusive: DecimalString | null;
  fixedAmount: DecimalString;
  rate: DecimalString;
  excessOver: DecimalString;
}

export interface IncomeTaxTable {
  id: string;
  currency: Currency;
  period: 'monthly';
  exemptUpTo: DecimalString;
  formula: string;
  rounding: 'half-up-2';
  validFrom: string;
  validTo: string | null;
  legalBasis: string;
  brackets: IncomeTaxBracket[];
}
