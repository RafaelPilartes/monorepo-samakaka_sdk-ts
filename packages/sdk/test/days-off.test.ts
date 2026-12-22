import type * as Data from '@samakaka-sdk/data';
import { expect, it, vi } from 'vitest';

import { addBusinessDays, countBusinessDays, isBusinessDay, isHoliday } from '../src';

vi.mock('@samakaka-sdk/data', async (importOriginal) => {
  const data = await importOriginal<typeof Data>();
  const synthetic = { name: 'Synthetic day off', excludes: null, legalBasis: 'synthetic' };
  const items: Data.DayOff[] = [
    { ...synthetic, date: '2026-06-09', scope: 'national', startsAt: null },
    { ...synthetic, date: '2026-06-10', scope: 'national', startsAt: '12:30' },
    { ...synthetic, date: '2026-06-11', scope: 'AOLDA05', startsAt: null },
  ];
  return { ...data, daysOff: { ...data.daysOff, count: items.length, items } };
});

it('a national day off is not a business day, nor a holiday', () => {
  expect(isBusinessDay('2026-06-09')).toBe(false);
  expect(isHoliday('2026-06-09')).toBe(false);
});

it('a national afternoon off is still a business day', () => {
  expect(isBusinessDay('2026-06-10')).toBe(true);
});

it('a day off in one province is a business day for the country', () => {
  expect(isBusinessDay('2026-06-11')).toBe(true);
});

it('adding and counting business days skip the national day off', () => {
  expect(addBusinessDays('2026-06-08', 1)).toBe('2026-06-10');
  expect(countBusinessDays('2026-06-08', '2026-06-13')).toBe(4);
});
