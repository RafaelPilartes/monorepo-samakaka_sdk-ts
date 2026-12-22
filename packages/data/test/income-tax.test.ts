import { expect, it } from 'vitest';

import { irtGroupA, irtGroupATestVectors } from '../src';
import { calculateIncomeTax } from './support/income-tax';

it('has one table and 14 test vectors', () => {
  expect(irtGroupA.items).toHaveLength(1);
  expect(irtGroupATestVectors.items).toHaveLength(14);
});

// The jumps right above 150 000 and 200 000 Kz are in the law itself.
it.each(irtGroupATestVectors.items)(
  'taxes $taxableIncome Kz with $expectedTax Kz',
  ({ taxableIncome, expectedTax }) => {
    const [table] = irtGroupA.items;
    expect(table && calculateIncomeTax(taxableIncome, table)).toBe(expectedTax);
  },
);
