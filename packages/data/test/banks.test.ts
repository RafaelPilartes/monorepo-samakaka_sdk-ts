import { expect, it } from 'vitest';

import { banks } from '../src';

const IBAN_BANK_CODE_LENGTH = 4;

it('lists 22 banks with unique codes', () => {
  expect(banks.items).toHaveLength(22);
  expect(new Set(banks.items.map(({ code }) => code)).size).toBe(22);
  expect(new Set(banks.items.map(({ ibanBankCode }) => ibanBankCode)).size).toBe(22);
});

it.each(banks.items)(
  '$code has its zero-padded BNA registration number as IBAN bank code',
  ({ bnaRegistrationNumber, ibanBankCode }) => {
    expect(ibanBankCode).toMatch(/^\d{4}$/);
    expect(ibanBankCode).toBe(bnaRegistrationNumber.padStart(IBAN_BANK_CODE_LENGTH, '0'));
  },
);
