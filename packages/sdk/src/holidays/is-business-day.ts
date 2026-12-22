import { parseDateInput } from '../internal/calendar-date';
import type { DateInput } from '../types';
import { isWorkingDay } from './is-working-day';

/**
 * Monday to Friday, except holidays and bridges. 24 and 31 December count, although
 * work stops at 12:30. Throws a `RangeError` for an invalid date or unsupported year.
 */
export function isBusinessDay(date: DateInput): boolean {
  return isWorkingDay(parseDateInput(date));
}
