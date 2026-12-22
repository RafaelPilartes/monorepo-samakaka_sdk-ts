import { parseDateInput } from '../internal/calendar-date';
import type { DateInput } from '../types';
import { getOccurrencesOn } from './holiday-calendar';

/**
 * Whether the day is a national holiday; bridges and work suspensions are not.
 * Throws a `RangeError` for an invalid date or unsupported year.
 */
export function isHoliday(date: DateInput): boolean {
  return getOccurrencesOn(parseDateInput(date)).some(({ type }) => type === 'holiday');
}
