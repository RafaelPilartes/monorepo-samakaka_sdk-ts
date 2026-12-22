import { describe, expect, it } from 'vitest';

import { computeMrzCheckDigit, validatePassportMrz } from '../src';
import { documentExample } from './support/document-examples';
import { replaceDigit } from './support/replace-digit';

const example = documentExample('passport-mrz');
const line1 = example.slice(0, 44);
const line2 = example.slice(44);

/** Second line with right check digits for the given `YYMMDD` dates. */
function secondLine(birthDate: string, expiryDate: string, optionalCheckDigit = '<'): string {
  const withCheckDigit = (field: string) => `${field}${computeMrzCheckDigit(field)}`;
  const number = withCheckDigit('N0000000<');
  const birth = withCheckDigit(birthDate);
  const expiryAndOptional = `${withCheckDigit(expiryDate)}${'<'.repeat(14)}${optionalCheckDigit}`;
  const composite = computeMrzCheckDigit(number + birth + expiryAndOptional);
  return `${number}AGO${birth}M${expiryAndOptional}${composite}`;
}

describe('computeMrzCheckDigit', () => {
  // Worked examples of ICAO 9303 part 3.
  it.each([
    ['520727', 3],
    ['AB2134<<<', 5],
    ['', 0],
  ])('%j gives %i', (value, expected) => {
    expect(computeMrzCheckDigit(value)).toBe(expected);
  });

  it('gives NaN for a character that is not allowed', () => {
    expect(computeMrzCheckDigit('AB-1')).toBeNaN();
  });
});

describe('validatePassportMrz', () => {
  it('reads the documented example', () => {
    expect(validatePassportMrz(line1.toLowerCase(), ` ${line2} `)).toEqual({
      isValid: true,
      normalized: example,
      errors: [],
      formatStatus: 'confirmed',
      issuingState: 'AGO',
      documentNumber: 'N0000000',
      birthDate: '1990-01-01',
      expiryDate: '2030-12-31',
    });
  });

  it('rejects any changed digit of the number, dates and check digits', () => {
    const digitPositions = [1, 9, 13, 14, 19, 21, 22, 27, 42, 43];
    for (const index of digitPositions) {
      for (const changed of replaceDigit(line2, index)) {
        expect(validatePassportMrz(line1, changed).errors, changed).toContain('invalid_checksum');
      }
    }
  });

  it('accepts zero or a filler as check digit of the empty optional field', () => {
    expect(validatePassportMrz(line1, secondLine('900101', '301231', '0')).isValid).toBe(true);
    expect(validatePassportMrz(line1, secondLine('900101', '301231', '<')).isValid).toBe(true);
  });

  it('picks the latest century that puts the birth before the expiry', () => {
    expect(validatePassportMrz(line1, secondLine('200229', '301231')).birthDate).toBe('2020-02-29');
    expect(validatePassportMrz(line1, secondLine('310101', '301231')).birthDate).toBe('1931-01-01');
  });

  it('reports dates that do not exist', () => {
    expect(validatePassportMrz(line1, secondLine('900230', '301231'))).toMatchObject({
      errors: ['invalid_date'],
      birthDate: null,
    });
    expect(validatePassportMrz(line1, secondLine('900101', '301301'))).toMatchObject({
      errors: ['invalid_date'],
      expiryDate: null,
    });
  });

  it.each([
    ['', '', ['empty']],
    [line1, '', ['invalid_length']],
    [line1.slice(1), `${line2}0`, ['invalid_length']],
    [`V${line1.slice(1)}`, line2, ['unknown_format']],
    [line1, line2.replace('M', '*'), ['invalid_characters']],
    [line1, line2.replace('M', 'X'), ['invalid_characters']],
  ])('rejects %j + %j with %j', (first, second, errors) => {
    expect(validatePassportMrz(first, second)).toMatchObject({ isValid: false, errors });
  });
});
