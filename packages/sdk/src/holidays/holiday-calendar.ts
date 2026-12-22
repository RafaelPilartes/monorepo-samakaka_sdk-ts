import { type HolidayRule, holidayRules } from '@samakaka-sdk/data';

import {
  addDays,
  type CalendarDate,
  createCalendarDate,
  parseDateInput,
  toIsoDate,
  today,
} from '../internal/calendar-date';
import { isInForce } from '../internal/is-in-force';
import type { HolidayOccurrence } from '../types';
import { getEasterSunday } from './get-easter-sunday';

/** First full year of the holidays set by Law 11/18. */
const FIRST_YEAR = 2019;
const YEARS_AHEAD = 10;
const TUESDAY = 2;
const THURSDAY = 4;

export function isSupportedYear(year: number): boolean {
  const lastYear = today().getUTCFullYear() + YEARS_AHEAD;
  return Number.isInteger(year) && year >= FIRST_YEAR && year <= lastYear;
}

function getRuleDate(rule: HolidayRule, year: number): CalendarDate {
  return rule.kind === 'fixed'
    ? createCalendarDate(year, rule.month, rule.day)
    : addDays(parseDateInput(getEasterSunday(year)), rule.easterOffset);
}

/** A holiday on Tuesday bridges the Monday before; on Thursday, the Friday after. */
function getBridgeDate(holiday: CalendarDate): CalendarDate | null {
  if (holiday.getUTCDay() === TUESDAY) return addDays(holiday, -1);
  if (holiday.getUTCDay() === THURSDAY) return addDays(holiday, 1);
  return null;
}

function getRuleOccurrences(rule: HolidayRule, year: number): HolidayOccurrence[] {
  const date = getRuleDate(rule, year);
  if (!isInForce(rule, toIsoDate(date))) return [];

  const occurrence: HolidayOccurrence = {
    date: toIsoDate(date),
    ruleId: rule.id,
    name: rule.name,
    type: rule.type,
    startsAt: rule.startsAt,
    isBridge: false,
    legalBasis: rule.legalBasis,
  };
  const bridgeDate = rule.bridgeEligible ? getBridgeDate(date) : null;
  if (!bridgeDate) return [occurrence];

  const bridge: HolidayOccurrence = {
    ...occurrence,
    date: toIsoDate(bridgeDate),
    name: `Ponte (${rule.name})`,
    type: 'bridge',
    isBridge: true,
  };
  return [occurrence, bridge];
}

/** Whole days come before partial ones, so the first entry of a date is the one that prevails. */
function compareOccurrences(left: HolidayOccurrence, right: HolidayOccurrence): number {
  return (
    left.date.localeCompare(right.date) ||
    Number(left.startsAt !== null) - Number(right.startsAt !== null)
  );
}

function buildCalendar(year: number): readonly HolidayOccurrence[] {
  // The bridge of 1 January may fall on 31 December of the year before.
  return [year, year + 1]
    .flatMap((ruleYear) => holidayRules.items.flatMap((rule) => getRuleOccurrences(rule, ruleYear)))
    .filter(({ date }) => date.startsWith(`${year}-`))
    .sort(compareOccurrences);
}

const calendarsByYear = new Map<number, readonly HolidayOccurrence[]>();

/** Every occurrence of a supported year, celebrations included. */
export function getHolidayCalendar(year: number): readonly HolidayOccurrence[] {
  const calendar = calendarsByYear.get(year) ?? buildCalendar(year);
  calendarsByYear.set(year, calendar);
  return calendar;
}

/** Throws a `RangeError` if the year is not supported, since a plain answer would be wrong. */
export function getOccurrencesOn(date: CalendarDate): HolidayOccurrence[] {
  const year = date.getUTCFullYear();
  if (!isSupportedYear(year)) throw new RangeError(`Unsupported year: ${year}`);
  const isoDate = toIsoDate(date);
  return getHolidayCalendar(year).filter((occurrence) => occurrence.date === isoDate);
}
