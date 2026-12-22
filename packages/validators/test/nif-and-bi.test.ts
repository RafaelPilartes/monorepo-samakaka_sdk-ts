import { describe, expect, it } from 'vitest';

import { validateBi, validateNif } from '../src';
import { documentExample } from './support/document-examples';

const personNif = documentExample('nif-person');
const companyNif = documentExample('nif-company');

describe('validateNif', () => {
  it('recognizes a person', () => {
    expect(validateNif(personNif.toLowerCase())).toEqual({
      isValid: true,
      normalized: personNif,
      errors: [],
      formatStatus: 'confirmed',
      kind: 'person',
    });
  });

  it('recognizes a company, whose format is only observed', () => {
    expect(validateNif(companyNif)).toMatchObject({
      isValid: true,
      formatStatus: 'observed',
      kind: 'company',
    });
  });

  it('rejects a valid number of the other kind', () => {
    expect(validateNif(companyNif, 'person')).toMatchObject({
      errors: ['invalid_length'],
      kind: null,
    });
    expect(validateNif(personNif, 'company')).toMatchObject({
      errors: ['invalid_length'],
      kind: null,
    });
  });

  it.each([
    ['', ['empty']],
    ['123', ['invalid_length']],
    ['4000000000', ['unknown_format']],
    ['5A00000000', ['invalid_characters']],
    ['A00000000LA000', ['invalid_characters']],
  ])('rejects %j with %j', (input, errors) => {
    expect(validateNif(input)).toMatchObject({ isValid: false, errors, kind: null });
  });
});

describe('validateBi', () => {
  it('accepts the documented example', () => {
    expect(validateBi('000000000 la 000')).toEqual({
      isValid: true,
      normalized: documentExample('bi'),
      errors: [],
      formatStatus: 'confirmed',
    });
  });

  it.each([
    ['', ['empty']],
    ['000000000LA00', ['invalid_length']],
    ['000000000LA00X', ['invalid_characters']],
    ['000000000L#000', ['invalid_characters']],
  ])('rejects %j with %j', (input, errors) => {
    expect(validateBi(input)).toMatchObject({ isValid: false, errors });
  });
});
