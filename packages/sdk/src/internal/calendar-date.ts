import type { DateInput } from '../types';

const MILLISECONDS_PER_DAY = 86_400_000;
/** Angola is on WAT (UTC+1) all year round. */
const WAT_OFFSET_MILLISECONDS = 3_600_000;

/** A day without time, held as midnight UTC so that the host time zone never matters. */
export type CalendarDate = Date;

export function createCalendarDate(year: number, month: number, day: number): CalendarDate {
  return new Date(Date.UTC(year, month - 1, day));
}

export function addDays(date: CalendarDate, days: number): CalendarDate {
  return new Date(date.getTime() + days * MILLISECONDS_PER_DAY);
}

export function toIsoDate(date: CalendarDate): string {
  return date.toISOString().slice(0, 10);
}

/** Throws a `RangeError` if the input is not an existing day. */
export function parseDateInput(input: DateInput): CalendarDate {
  const isoDate =
    input instanceof Date && !Number.isNaN(input.getTime())
      ? toIsoDate(new Date(input.getTime() + WAT_OFFSET_MILLISECONDS))
      : String(input);

  const date = new Date(`${isoDate}T00:00:00Z`);
  const exists =
    /^\d{4}-\d{2}-\d{2}$/.test(isoDate) &&
    !Number.isNaN(date.getTime()) &&
    toIsoDate(date) === isoDate;
  if (!exists) throw new RangeError(`Invalid date: ${isoDate}`);
  return date;
}

export function today(): CalendarDate {
  return parseDateInput(new Date());
}
