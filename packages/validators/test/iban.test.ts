import { banks } from '@samakaka-sdk/data';
import { describe, expect, it } from 'vitest';

import { formatIban, validateIban, validateNba } from '../src';
import { documentExample } from './support/document-examples';
import { replaceDigit } from './support/replace-digit';
import { syntheticIban } from './support/synthetic-iban';

const example = documentExample('iban');

describe('validateIban', () => {
  it('accepts the documented example, whose bank code is unknown', () => {
    expect(validateIban(example)).toEqual({
      isValid: true,
      normalized: example,
      errors: [],
      formatStatus: 'confirmed',
      bankCode: '9999',
      bank: null,
    });
  });

  it.each(banks.items)('recognizes the bank of a synthetic $code IBAN', (bank) => {
    const iban = syntheticIban(bank.ibanBankCode);
    expect(validateIban(iban)).toMatchObject({ isValid: true, bankCode: bank.ibanBankCode, bank });
    expect(validateNba(iban.slice(4))).toMatchObject({ isValid: true, bank });
  });

  it('ignores spaces, dots, hyphens and letter case', () => {
    expect(validateIban(' ao06-9999.0000 0000 0000 0018 2 ')).toMatchObject({
      isValid: true,
      normalized: example,
    });
  });

  it('rejects any single changed digit', () => {
    for (let index = 2; index < example.length; index += 1) {
      for (const changed of replaceDigit(example, index)) {
        expect(validateIban(changed).errors, changed).toEqual(['invalid_checksum']);
      }
    }
  });

  it('rejects a right IBAN checksum over a wrong account checksum', () => {
    // 98 - (999900000000000000183 102400 mod 97) = 76
    const iban = 'AO76999900000000000000183';
    expect(validateIban(iban).errors).toEqual(['invalid_checksum']);
  });

  it.each([
    ['', ['empty']],
    [' - ', ['empty']],
    ['PT50000000000000000000000', ['invalid_country']],
    [example.slice(0, -1), ['invalid_length']],
    [`${example.slice(0, -1)}X`, ['invalid_characters']],
    [`${example}/`, ['invalid_characters', 'invalid_length']],
  ])('rejects %j with %j', (input, errors) => {
    expect(validateIban(input)).toMatchObject({ isValid: false, errors, bankCode: null });
  });
});

describe('validateNba', () => {
  it('accepts the documented example', () => {
    expect(validateNba(documentExample('nba'))).toMatchObject({ isValid: true, errors: [] });
  });

  it.each([
    ['', ['empty']],
    ['999900000000000000183', ['invalid_checksum']],
    ['99990000000000000018', ['invalid_length']],
    ['99990000000000000018A', ['invalid_characters']],
  ])('rejects %j with %j', (input, errors) => {
    expect(validateNba(input)).toMatchObject({ isValid: false, errors });
  });
});

describe('formatIban', () => {
  it('groups a valid IBAN in blocks of four', () => {
    expect(formatIban(example.toLowerCase())).toBe('AO06 9999 0000 0000 0000 0018 2');
  });

  it('only normalizes an invalid one', () => {
    expect(formatIban('ao07 9999')).toBe('AO079999');
  });
});
