import { documentFormats, phonePrefixes } from '@samakaka-sdk/data';
import { describe, expect, it } from 'vitest';

import { formatPhone, validatePhone } from '../src';

describe('validatePhone', () => {
  it.each(['923 000 000', '+244923000000', '00244 923000000', '(+244) 923-000-000'])(
    'accepts %j',
    (input) => {
      expect(validatePhone(input)).toEqual({
        isValid: true,
        normalized: '923000000',
        errors: [],
        formatStatus: 'confirmed',
        e164: '+244923000000',
        nationalNumber: '923000000',
        prefix: '92',
        originalOperator: 'Unitel',
      });
    },
  );

  it('accepts the documented example', () => {
    const example = documentFormats.items.find(({ id }) => id === 'mobile-phone')?.example;
    expect(validatePhone(example ?? '').isValid).toBe(true);
  });

  it.each(phonePrefixes.items)('gives $prefix to $operator', ({ prefix, operator }) => {
    expect(validatePhone(`${prefix}0000000`)).toMatchObject({ prefix, originalOperator: operator });
  });

  it.each([
    ['', ['empty']],
    ['+244', ['empty']],
    ['953000000', ['invalid_prefix']],
    ['900000000', ['invalid_prefix']],
    ['222000000', ['invalid_prefix']],
    ['92300000', ['invalid_length']],
    ['92300000A', ['invalid_characters']],
    ['+351923000000', ['invalid_country']],
  ])('rejects %j with %j', (input, errors) => {
    expect(validatePhone(input)).toMatchObject({ isValid: false, errors, e164: null });
  });
});

describe('formatPhone', () => {
  it.each([
    ['e164', '+244923000000'],
    ['national', '923 000 000'],
    ['international', '+244 923 000 000'],
  ] as const)('formats as %s', (style, expected) => {
    expect(formatPhone('00244923000000', style)).toBe(expected);
  });

  it('only normalizes an invalid number', () => {
    expect(formatPhone('953 000 000', 'international')).toBe('953000000');
  });
});
