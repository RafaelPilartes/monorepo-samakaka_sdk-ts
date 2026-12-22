import type { DecimalString } from '@samakaka-sdk/data';

export interface IrtCalculation {
  error: null;
  taxableIncome: DecimalString;
  tax: DecimalString;
  bracketOrder: number;
  rate: DecimalString;
  fixedAmount: DecimalString;
  excessOver: DecimalString;
  tableId: string;
  legalBasis: string;
}

export interface IrtFailure {
  /** `invalid_amount`: not a plain decimal with up to two places. `unsupported_date`: no table. */
  error: 'invalid_amount' | 'unsupported_date';
}

export type IrtResult = IrtCalculation | IrtFailure;
