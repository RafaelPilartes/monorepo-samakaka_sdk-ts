import type { ValidationResult } from './validation-result';

export type PhoneFormatStyle = 'e164' | 'national' | 'international';

/** The extra fields are `null` when the number is not valid. */
export interface PhoneValidationResult extends ValidationResult {
  e164: string | null;
  nationalNumber: string | null;
  prefix: string | null;
  /** Operator the prefix was assigned to; the number may have been ported since. */
  originalOperator: string | null;
}
