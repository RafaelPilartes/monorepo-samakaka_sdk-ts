import { assertString } from '../internal/assert-string';
import { getDocumentPattern } from '../internal/document-pattern';
import { findFormatErrors } from '../internal/find-format-errors';
import { normalizeCode } from '../internal/normalize-code';
import type { NifKind, NifValidationResult, ValidationErrorCode } from '../types';

const nifPatterns = {
  person: getDocumentPattern('nif-person'),
  company: getDocumentPattern('nif-company'),
};

function guessKind(nif: string): NifKind {
  return nif.length === nifPatterns.company.length ? 'company' : 'person';
}

function mismatchError(nif: string, kind: NifKind): ValidationErrorCode {
  const isUnknownSeries = kind === 'company' && /^\d+$/.test(nif);
  return isUnknownSeries ? 'unknown_format' : 'invalid_characters';
}

/** With `any`, the length decides which kind the number is checked against. */
export function validateNif(input: string, kind: NifKind | 'any' = 'any'): NifValidationResult {
  assertString(input, 'input');
  const normalized = normalizeCode(input);
  const candidateKind = kind === 'any' ? guessKind(normalized) : kind;
  const nifPattern = nifPatterns[candidateKind];

  const errors = findFormatErrors(normalized, nifPattern, mismatchError(normalized, candidateKind));
  const isValid = errors.length === 0;
  return {
    isValid,
    normalized,
    errors,
    formatStatus: nifPattern.status,
    kind: isValid ? candidateKind : null,
  };
}
