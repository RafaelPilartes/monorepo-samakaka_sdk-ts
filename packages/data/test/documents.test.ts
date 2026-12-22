import { expect, it } from 'vitest';

import { documentFormats } from '../src';
import { ibanToDigits, mod97 } from './support/mod97';

const formatsWithPattern = documentFormats.items.filter(({ pattern }) => pattern !== null);

function exampleOf(formatId: string): string {
  const example = documentFormats.items.find(({ id }) => id === formatId)?.example;
  if (!example) throw new Error(`No example for ${formatId}`);
  return example;
}

it('only pending formats have no pattern', () => {
  const withoutPattern = documentFormats.items.filter(({ pattern }) => pattern === null);
  expect(withoutPattern.map(({ status }) => status)).toEqual(['pending', 'pending']);
});

it.each(formatsWithPattern)('$id example matches its pattern and length', (format) => {
  expect(format.example).toMatch(new RegExp(format.pattern ?? ''));
  expect(format.example).toHaveLength(format.length ?? 0);
});

it('the IBAN example passes mod 97 as an IBAN and as an NBA', () => {
  const iban = exampleOf('iban');
  expect(mod97(ibanToDigits(iban))).toBe(1);
  expect(mod97(iban.slice(4))).toBe(1);
  expect(iban.slice(4)).toBe(exampleOf('nba'));
});
