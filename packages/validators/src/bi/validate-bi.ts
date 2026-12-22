import { assertString } from '../internal/assert-string';
import { getDocumentPattern } from '../internal/document-pattern';
import { findFormatErrors } from '../internal/find-format-errors';
import { normalizeCode } from '../internal/normalize-code';
import type { BiValidationResult } from '../types';

const biPattern = getDocumentPattern('bi');

/** Checks the shape of an identity card number, which has no public check digit. */
export function validateBi(input: string): BiValidationResult {
  assertString(input, 'input');
  const normalized = normalizeCode(input);
  const errors = findFormatErrors(normalized, biPattern);
  return { isValid: errors.length === 0, normalized, errors, formatStatus: biPattern.status };
}
