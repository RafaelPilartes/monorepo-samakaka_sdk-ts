import { assertString } from '../internal/assert-string';
import { getDocumentPattern } from '../internal/document-pattern';
import { findBank } from '../internal/find-bank';
import { findFormatErrors } from '../internal/find-format-errors';
import { hasValidMod97 } from '../internal/has-valid-mod97';
import { normalizeCode } from '../internal/normalize-code';
import type { IbanValidationResult, ValidationErrorCode } from '../types';

const COUNTRY_CODE = 'AO';
/** Country code and IBAN check digits, before the account number. */
const HEADER_LENGTH = 4;
const ibanPattern = getDocumentPattern('iban');

function findShapeErrors(iban: string): ValidationErrorCode[] {
  if (iban !== '' && !iban.startsWith(COUNTRY_CODE)) return ['invalid_country'];
  return findFormatErrors(iban, ibanPattern);
}

/** Validates an Angolan IBAN, including the check digits of the account number inside it. */
export function validateIban(input: string): IbanValidationResult {
  assertString(input, 'input');
  const normalized = normalizeCode(input);
  const formatStatus = ibanPattern.status;

  const errors = findShapeErrors(normalized);
  if (errors.length > 0) {
    return { isValid: false, normalized, errors, formatStatus, bankCode: null, bank: null };
  }

  const nba = normalized.slice(HEADER_LENGTH);
  const isValid = hasValidMod97(nba + normalized.slice(0, HEADER_LENGTH)) && hasValidMod97(nba);
  return {
    isValid,
    normalized,
    errors: isValid ? [] : ['invalid_checksum'],
    formatStatus,
    ...findBank(nba),
  };
}
