import type { HolidayOptions, HolidaysResult, HolidayType } from '../types';
import { getHolidayCalendar, isSupportedYear } from './holiday-calendar';

const DEFAULT_TYPES: readonly HolidayType[] = ['holiday', 'bridge', 'work-suspension'];

/** Supports the years from 2019 to ten years from now. */
export function getHolidays(
  year: number,
  { include = DEFAULT_TYPES }: HolidayOptions = {},
): HolidaysResult {
  if (!isSupportedYear(year)) return { error: 'unsupported_year', holidays: [] };
  const holidays = getHolidayCalendar(year)
    .filter(({ type }) => include.includes(type))
    .map((occurrence) => ({ ...occurrence }));
  return { error: null, holidays };
}
