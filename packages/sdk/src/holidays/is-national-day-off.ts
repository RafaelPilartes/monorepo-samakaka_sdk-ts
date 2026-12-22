import { daysOff } from '@samakaka-sdk/data';

import { type CalendarDate, toIsoDate } from '../internal/calendar-date';

/** Whether the whole country has the whole day off by decree. */
export function isNationalDayOff(date: CalendarDate): boolean {
  const isoDate = toIsoDate(date);
  return daysOff.items.some(
    (dayOff) => dayOff.date === isoDate && dayOff.scope === 'national' && dayOff.startsAt === null,
  );
}
