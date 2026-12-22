import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import {
  addBusinessDays,
  countBusinessDays,
  getEasterSunday,
  getHolidays,
  isBusinessDay,
  isHoliday,
} from '../src';

beforeEach(() => {
  vi.useFakeTimers({ now: new Date('2026-12-22T12:00:00Z') });
});

afterEach(() => {
  vi.useRealTimers();
});

describe('supported years', () => {
  it('go from 2019 to ten years from now', () => {
    expect(getHolidays(2018).error).toBe('unsupported_year');
    expect(getHolidays(2019).error).toBeNull();
    expect(getHolidays(2036).error).toBeNull();
    expect(getHolidays(2037)).toEqual({ error: 'unsupported_year', holidays: [] });
    expect(getHolidays(2026.5).error).toBe('unsupported_year');
  });

  it('follow the year in Angola, not in UTC', () => {
    vi.setSystemTime(new Date('2026-12-31T23:30:00Z'));
    expect(getHolidays(2037).error).toBeNull();
  });
});

it('a caller cannot change the calendar of the next one', () => {
  const [newYear] = getHolidays(2026).holidays;
  if (newYear) newYear.date = 'changed';
  expect(getHolidays(2026).holidays[0]?.date).toBe('2026-01-01');
});

it('reads a Date as a day in Angola', () => {
  expect(isHoliday(new Date('2026-11-10T22:59:59Z'))).toBe(false);
  expect(isHoliday(new Date('2026-11-10T23:00:00Z'))).toBe(true);
});

it('adding and counting business days agree', () => {
  for (const days of [1, 5, 20, 250]) {
    const end = addBusinessDays('2026-01-05', days);
    expect(countBusinessDays('2026-01-05', end)).toBe(days);
    expect(addBusinessDays(end, -days)).toBe('2026-01-05');
  }
});

describe('errors that a plain answer would hide', () => {
  it.each(['2026-02-30', '2026-1-1', '22/12/2026', '', '2026-01-01T00:00:00Z'])(
    'rejects the date %j',
    (date) => {
      expect(() => isBusinessDay(date)).toThrow(RangeError);
    },
  );

  it('rejects an invalid Date', () => {
    expect(() => isHoliday(new Date(NaN))).toThrow(RangeError);
  });

  it('rejects unsupported years, also when reached on the way', () => {
    expect(() => isHoliday('2018-12-25')).toThrow(RangeError);
    expect(() => addBusinessDays('2019-01-02', -1)).toThrow(RangeError);
    expect(() => getEasterSunday(1582)).toThrow(RangeError);
  });

  it('rejects fractional days and reversed intervals', () => {
    expect(() => addBusinessDays('2026-01-05', 1.5)).toThrow(RangeError);
    expect(() => countBusinessDays('2026-01-06', '2026-01-05')).toThrow(RangeError);
  });
});
