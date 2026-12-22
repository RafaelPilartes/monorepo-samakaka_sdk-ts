import { phonePrefixes } from '@samakaka-sdk/data';

import { assertString } from '../internal/assert-string';
import { getDocumentPattern } from '../internal/document-pattern';
import { findFormatErrors } from '../internal/find-format-errors';
import { normalizeCode } from '../internal/normalize-code';
import type { PhoneValidationResult, ValidationErrorCode } from '../types';
import { COUNTRY_CALLING_CODE } from './country-calling-code';

const phonePattern = getDocumentPattern('mobile-phone');
const angolanDialingPrefix = new RegExp(`^(?:\\+|00)${COUNTRY_CALLING_CODE}`);

function normalizePhone(input: string): string {
  return normalizeCode(input).replace(/[()]/g, '').replace(angolanDialingPrefix, '');
}

function findShapeErrors(phone: string): ValidationErrorCode[] {
  if (/^(?:\+|00)/.test(phone)) return ['invalid_country'];
  if (/[A-Z]/.test(phone)) return ['invalid_characters'];
  return findFormatErrors(phone, phonePattern, 'invalid_prefix');
}

/** Validates an Angolan mobile number, with or without `+244` or `00244`. */
export function validatePhone(input: string): PhoneValidationResult {
  assertString(input, 'input');
  const normalized = normalizePhone(input);
  const formatStatus = phonePattern.status;

  const errors = findShapeErrors(normalized);
  const assignment = phonePrefixes.items.find(({ prefix }) => normalized.startsWith(prefix));
  if (errors.length > 0 || !assignment) {
    return {
      isValid: false,
      normalized,
      errors: errors.length > 0 ? errors : ['invalid_prefix'],
      formatStatus,
      e164: null,
      nationalNumber: null,
      prefix: null,
      originalOperator: null,
    };
  }

  return {
    isValid: true,
    normalized,
    errors,
    formatStatus,
    e164: `+${COUNTRY_CALLING_CODE}${normalized}`,
    nationalNumber: normalized,
    prefix: assignment.prefix,
    originalOperator: assignment.operator,
  };
}
