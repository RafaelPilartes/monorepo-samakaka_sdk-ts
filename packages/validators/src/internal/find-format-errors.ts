import type { ValidationErrorCode } from '../types';
import type { DocumentPattern } from './document-pattern';

/** `mismatchError` is reported when characters and length are fine but the pattern still fails. */
export function findFormatErrors(
  normalized: string,
  { pattern, length }: DocumentPattern,
  mismatchError: ValidationErrorCode = 'invalid_characters',
): ValidationErrorCode[] {
  if (normalized === '') return ['empty'];

  const errors: ValidationErrorCode[] = [];
  if (/[^A-Z0-9]/.test(normalized)) errors.push('invalid_characters');
  if (normalized.length !== length) errors.push('invalid_length');
  if (errors.length === 0 && !pattern.test(normalized)) errors.push(mismatchError);
  return errors;
}
