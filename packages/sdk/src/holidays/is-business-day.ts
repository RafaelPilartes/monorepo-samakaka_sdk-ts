import { parseDateInput } from '../internal/calendar-date';
import type { DateInput } from '../types';
import { isWorkingDay } from './is-working-day';

/**
 * Monday to Friday, except holidays, bridges and national days off. Days with only the
 * afternoon off, such as 24 and 31 December, still count. Throws a `RangeError` for an invalid date or unsupported year.
 */
export function isBusinessDay(date: DateInput): boolean {
  return isWorkingDay(parseDateInput(date));
}
