import type { Bank } from '@samakaka-sdk/data';

import type { ValidationResult } from './validation-result';

export interface NbaValidationResult extends ValidationResult {
  /** `null` when the input does not have the shape of an account number. */
  bankCode: string | null;
  /** `null` when the bank code is not in the list; an unknown bank is not an error. */
  bank: Bank | null;
}
