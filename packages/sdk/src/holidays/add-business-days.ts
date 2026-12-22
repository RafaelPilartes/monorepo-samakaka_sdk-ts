import { addDays, parseDateInput, toIsoDate } from '../internal/calendar-date';
import type { DateInput } from '../types';
import { isWorkingDay } from './is-working-day';

/**
 * Moves forward, or back if `days` is negative, by that many business days. Zero gives the
 * same date. Throws a `RangeError` for an invalid date, unsupported year or fractional `days`.
 */
export function addBusinessDays(date: DateInput, days: number): string {
  if (!Number.isInteger(days)) throw new RangeError(`Days must be an integer: ${days}`);

  const step = Math.sign(days);
  let current = parseDateInput(date);
  let remaining = Math.abs(days);
  while (remaining > 0) {
    current = addDays(current, step);
    if (isWorkingDay(current)) remaining -= 1;
  }
  return toIsoDate(current);
}
