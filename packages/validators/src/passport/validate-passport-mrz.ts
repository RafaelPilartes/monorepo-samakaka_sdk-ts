import { assertString } from '../internal/assert-string';
import { getDocumentPattern } from '../internal/document-pattern';
import type { MrzValidationResult, ValidationErrorCode } from '../types';
import { computeMrzCheckDigit } from './compute-mrz-check-digit';
import { parseMrzDate } from './parse-mrz-date';

const DOCUMENT_TYPE = 'P';
const mrzPattern = getDocumentPattern('passport-mrz');
const lineLength = mrzPattern.length / 2;

function normalizeLine(line: string): string {
  return line.replace(/\s/g, '').toUpperCase();
}

function findShapeErrors(line1: string, line2: string): ValidationErrorCode[] {
  const mrz = line1 + line2;
  if (mrz === '') return ['empty'];

  const errors: ValidationErrorCode[] = [];
  if (/[^A-Z0-9<]/.test(mrz)) errors.push('invalid_characters');
  if (line1.length !== lineLength || line2.length !== lineLength) errors.push('invalid_length');
  if (errors.length > 0 || mrzPattern.pattern.test(mrz)) return errors;
  return [mrz.startsWith(DOCUMENT_TYPE) ? 'invalid_characters' : 'unknown_format'];
}

function matchesCheckDigit(field: string, checkDigit: string): boolean {
  return String(computeMrzCheckDigit(field)) === checkDigit;
}

/** The check digit of an empty optional field may be a filler instead of zero. */
function hasValidOptionalData(field: string, checkDigit: string): boolean {
  return (checkDigit === '<' && /^<+$/.test(field)) || matchesCheckDigit(field, checkDigit);
}

/** Second line of a TD3 document, at the positions set by ICAO 9303 part 4. */
function hasValidCheckDigits(line2: string): boolean {
  const compositeField = line2.slice(0, 10) + line2.slice(13, 20) + line2.slice(21, 43);
  return (
    matchesCheckDigit(line2.slice(0, 9), line2.charAt(9)) &&
    matchesCheckDigit(line2.slice(13, 19), line2.charAt(19)) &&
    matchesCheckDigit(line2.slice(21, 27), line2.charAt(27)) &&
    hasValidOptionalData(line2.slice(28, 42), line2.charAt(42)) &&
    matchesCheckDigit(compositeField, line2.charAt(43))
  );
}

function parseBirthDate(value: string, expiryDate: string | null): string | null {
  const recentDate = parseMrzDate(value, 20);
  const isBeforeExpiry = recentDate !== null && (expiryDate === null || recentDate <= expiryDate);
  return isBeforeExpiry ? recentDate : parseMrzDate(value, 19);
}

function removeFillers(field: string): string {
  return field.replace(/</g, '');
}

/** Validates the two machine-readable lines of a passport (ICAO 9303, TD3). */
export function validatePassportMrz(line1: string, line2: string): MrzValidationResult {
  assertString(line1, 'line1');
  assertString(line2, 'line2');
  const firstLine = normalizeLine(line1);
  const secondLine = normalizeLine(line2);
  const normalized = firstLine + secondLine;
  const formatStatus = mrzPattern.status;

  const shapeErrors = findShapeErrors(firstLine, secondLine);
  if (shapeErrors.length > 0) {
    return {
      isValid: false,
      normalized,
      errors: shapeErrors,
      formatStatus,
      issuingState: null,
      documentNumber: null,
      birthDate: null,
      expiryDate: null,
    };
  }

  const expiryDate = parseMrzDate(secondLine.slice(21, 27), 20);
  const birthDate = parseBirthDate(secondLine.slice(13, 19), expiryDate);
  const errors: ValidationErrorCode[] = [];
  if (!hasValidCheckDigits(secondLine)) errors.push('invalid_checksum');
  if (birthDate === null || expiryDate === null) errors.push('invalid_date');

  return {
    isValid: errors.length === 0,
    normalized,
    errors,
    formatStatus,
    issuingState: removeFillers(firstLine.slice(2, 5)),
    documentNumber: removeFillers(secondLine.slice(0, 9)),
    birthDate,
    expiryDate,
  };
}
