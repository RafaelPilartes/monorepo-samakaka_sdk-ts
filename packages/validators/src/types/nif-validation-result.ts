import type { ValidationResult } from './validation-result';

export type NifKind = 'person' | 'company';

export interface NifValidationResult extends ValidationResult {
  /** Recognized kind; `null` when the input is not valid. */
  kind: NifKind | null;
}
