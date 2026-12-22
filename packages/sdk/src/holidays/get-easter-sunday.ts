import { createCalendarDate, toIsoDate } from '../internal/calendar-date';

const FIRST_GREGORIAN_YEAR = 1583;
const LAST_FOUR_DIGIT_YEAR = 9999;

/**
 * Easter Sunday as an ISO date (Meeus/Jones/Butcher algorithm).
 * Throws a `RangeError` for a year outside 1583-9999.
 */
export function getEasterSunday(year: number): string {
  if (!Number.isInteger(year) || year < FIRST_GREGORIAN_YEAR || year > LAST_FOUR_DIGIT_YEAR) {
    throw new RangeError(`Unsupported year: ${year}`);
  }

  const goldenIndex = year % 19;
  const century = Math.floor(year / 100);
  const yearOfCentury = year % 100;
  const moonCorrection = Math.floor((century - Math.floor((century + 8) / 25) + 1) / 3);
  const epact = (19 * goldenIndex + century - Math.floor(century / 4) - moonCorrection + 15) % 30;
  const weekdayCorrection =
    (32 + 2 * (century % 4) + 2 * Math.floor(yearOfCentury / 4) - epact - (yearOfCentury % 4)) % 7;
  const lateMoonCorrection = Math.floor((goldenIndex + 11 * epact + 22 * weekdayCorrection) / 451);
  const monthAndDay = epact + weekdayCorrection - 7 * lateMoonCorrection + 114;
  return toIsoDate(createCalendarDate(year, Math.floor(monthAndDay / 31), (monthAndDay % 31) + 1));
}
