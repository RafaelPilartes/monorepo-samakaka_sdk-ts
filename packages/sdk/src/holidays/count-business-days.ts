import { addDays, parseDateInput } from '../internal/calendar-date';
import type { DateInput } from '../types';
import { isWorkingDay } from './is-working-day';

/**
 * Business days from `from` up to, but not including, `to`. Throws a `RangeError` for an
 * invalid date, unsupported year or a `from` later than `to`.
 */
export function countBusinessDays(from: DateInput, to: DateInput): number {
  const end = parseDateInput(to);
  let current = parseDateInput(from);
  if (current > end) throw new RangeError('`from` must not be later than `to`');

  let total = 0;
  while (current < end) {
    if (isWorkingDay(current)) total += 1;
    current = addDays(current, 1);
  }
  return total;
}
