import type { ValidationErrorCode } from './validation-error-code';

/** `confirmed`: the format is set by law or standard. `observed`: only seen in practice. */
export type FormatStatus = 'confirmed' | 'observed';

export interface ValidationResult {
  isValid: boolean;
  /** Input without separators and in upper case, whether it is valid or not. */
  normalized: string;
  errors: ValidationErrorCode[];
  formatStatus: FormatStatus;
}
