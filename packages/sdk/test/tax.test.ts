import { afterEach, beforeEach, expect, it, vi } from 'vitest';

import { calculateIrtGroupA, getIrtTable, getVatRates } from '../src';

beforeEach(() => {
  vi.useFakeTimers({ now: new Date('2026-12-22T12:00:00Z') });
});

afterEach(() => {
  vi.useRealTimers();
});

it('uses the rules of today by default', () => {
  expect(getIrtTable()?.id).toBe('irt-group-a-2026');
  expect(getVatRates()).toHaveLength(6);
  expect(calculateIrtGroupA('250000')).toMatchObject({ error: null, tax: '40250.00' });
});

it('stays exact far above what a float can hold', () => {
  // 2 342 250 + (90 071 992 547 409 930.01 - 10 000 000) * 0.25
  expect(calculateIrtGroupA('90071992547409930.01', '2026-01-01')).toMatchObject({
    tax: '22517998136694732.50',
  });
});
