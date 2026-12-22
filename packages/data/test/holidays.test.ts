import { expect, it } from 'vitest';

import { daysOff, expectedHolidaysByYear, holidayRules, provinces } from '../src';
import { holidayCalendar } from './support/holiday-calendar';

const FIRST_YEAR = 2019;
const LAST_YEAR = 2030;
const years = Array.from({ length: LAST_YEAR - FIRST_YEAR + 1 }, (_, index) => FIRST_YEAR + index);

it('covers 2019 to 2030', () => {
  expect(Object.keys(expectedHolidaysByYear.years)).toEqual(years.map(String));
});

it.each(years)('the rules generate the expected calendar of %i', (year) => {
  expect(holidayCalendar(holidayRules.items, year)).toEqual(expectedHolidaysByYear.years[year]);
});

it('lists a whole-day bridge before the afternoon suspension it prevails over', () => {
  const christmasEve = holidayCalendar(holidayRules.items, 2029).filter(
    ({ date }) => date === '2029-12-24',
  );
  expect(christmasEve.map(({ id }) => id)).toEqual(['christmas-bridge', 'christmas-eve-afternoon']);
});

it('days off are national or belong to a known province', () => {
  const scopes: string[] = ['national', ...provinces.items.map(({ code }) => code)];
  expect(daysOff.items.filter(({ scope }) => !scopes.includes(scope))).toEqual([]);
});
