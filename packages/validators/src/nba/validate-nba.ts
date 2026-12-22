import { assertString } from '../internal/assert-string';
import { getDocumentPattern } from '../internal/document-pattern';
import { findBank } from '../internal/find-bank';
import { findFormatErrors } from '../internal/find-format-errors';
import { hasValidMod97 } from '../internal/has-valid-mod97';
import { normalizeCode } from '../internal/normalize-code';
import type { NbaValidationResult } from '../types';

const nbaPattern = getDocumentPattern('nba');

/** Validates an Angolan bank account number (NBA), the IBAN without its first four characters. */
export function validateNba(input: string): NbaValidationResult {
  assertString(input, 'input');
  const normalized = normalizeCode(input);
  const formatStatus = nbaPattern.status;

  const errors = findFormatErrors(normalized, nbaPattern);
  if (errors.length > 0) {
    return { isValid: false, normalized, errors, formatStatus, bankCode: null, bank: null };
  }

  const isValid = hasValidMod97(normalized);
  return {
    isValid,
    normalized,
    errors: isValid ? [] : ['invalid_checksum'],
    formatStatus,
    ...findBank(normalized),
  };
}
