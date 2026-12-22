import type { CalendarDate } from '../internal/calendar-date';
import { getOccurrencesOn } from './holiday-calendar';

const SUNDAY = 0;
const SATURDAY = 6;

export function isWorkingDay(date: CalendarDate): boolean {
  const isDayOff = getOccurrencesOn(date).some(
    ({ type }) => type === 'holiday' || type === 'bridge',
  );
  const weekday = date.getUTCDay();
  return !isDayOff && weekday !== SATURDAY && weekday !== SUNDAY;
}
