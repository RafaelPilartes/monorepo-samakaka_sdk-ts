import type { CalendarDate } from '../internal/calendar-date';
import { getOccurrencesOn } from './holiday-calendar';
import { isNationalDayOff } from './is-national-day-off';

const SUNDAY = 0;
const SATURDAY = 6;

export function isWorkingDay(date: CalendarDate): boolean {
  const isHolidayOrBridge = getOccurrencesOn(date).some(
    ({ type }) => type === 'holiday' || type === 'bridge',
  );
  const weekday = date.getUTCDay();
  const isWeekend = weekday === SATURDAY || weekday === SUNDAY;
  return !isWeekend && !isHolidayOrBridge && !isNationalDayOff(date);
}
