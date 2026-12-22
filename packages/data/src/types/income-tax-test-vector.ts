import type { DecimalString } from './decimal-string';

export interface IncomeTaxTestVector {
  taxableIncome: DecimalString;
  expectedTax: DecimalString;
}
