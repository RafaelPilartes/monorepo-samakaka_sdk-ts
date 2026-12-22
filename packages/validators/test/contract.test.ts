import { expect, it } from 'vitest';

import * as validators from '../src';

const validate = {
  validateBi: validators.validateBi,
  validateIban: validators.validateIban,
  validateNba: validators.validateNba,
  validateNif: validators.validateNif,
  validatePhone: validators.validatePhone,
  validatePassportMrz: (input: string) => validators.validatePassportMrz(input, input),
};

const hostileInputs = ['\0', '💥', '<', 'ß'.repeat(50), '٩٢٣٠٠٠٠٠٠', '9'.repeat(10_000)];

it.each(Object.entries(validate))('%s never throws for a string', (_name, validator) => {
  for (const input of hostileInputs) {
    const { isValid, errors } = validator(input);
    expect(isValid).toBe(false);
    expect(errors).not.toEqual([]);
  }
});

it.each(Object.entries(validate))(
  '%s throws when the input is not a string',
  (_name, validator) => {
    expect(() => validator(null as unknown as string)).toThrow(TypeError);
  },
);

it('has a Portuguese message for every error code', () => {
  expect(Object.keys(validators.errorMessagesPt).sort()).toEqual(
    [...validators.VALIDATION_ERROR_CODES].sort(),
  );
});
