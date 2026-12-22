import type { ValidationResult } from './validation-result';

/** The extra fields are `null` when the lines do not have the TD3 shape. */
export interface MrzValidationResult extends ValidationResult {
  issuingState: string | null;
  documentNumber: string | null;
  /**
   * ISO date, `null` if it does not exist. The MRZ has no century: the latest one
   * that puts the birth before the expiry date is assumed.
   */
  birthDate: string | null;
  /** ISO date, always in the 2000s; `null` if it does not exist. */
  expiryDate: string | null;
}
