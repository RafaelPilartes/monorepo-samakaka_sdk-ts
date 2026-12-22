import type { HolidayOccurrence, HolidayRule } from '../../src';

const MILLISECONDS_PER_DAY = 86_400_000;
const TUESDAY = 2;
const THURSDAY = 4;

function toIsoDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}

function addDays(date: Date, days: number): Date {
  return new Date(date.getTime() + days * MILLISECONDS_PER_DAY);
}

/** Easter Sunday in the Gregorian calendar (Meeus/Jones/Butcher algorithm). */
export function easterSunday(year: number): Date {
  const goldenIndex = year % 19;
  const century = Math.floor(year / 100);
  const yearOfCentury = year % 100;
  const moonCorrection = Math.floor((century - Math.floor((century + 8) / 25) + 1) / 3);
  const epact = (19 * goldenIndex + century - Math.floor(century / 4) - moonCorrection + 15) % 30;
  const weekdayCorrection =
    (32 + 2 * (century % 4) + 2 * Math.floor(yearOfCentury / 4) - epact - (yearOfCentury % 4)) % 7;
  const lateMoonCorrection = Math.floor((goldenIndex + 11 * epact + 22 * weekdayCorrection) / 451);
  const monthAndDay = epact + weekdayCorrection - 7 * lateMoonCorrection + 114;
  return new Date(Date.UTC(year, Math.floor(monthAndDay / 31) - 1, (monthAndDay % 31) + 1));
}

function ruleDate(rule: HolidayRule, year: number): Date {
  return rule.kind === 'fixed'
    ? new Date(Date.UTC(year, rule.month - 1, rule.day))
    : addDays(easterSunday(year), rule.easterOffset);
}

function isInForce(rule: HolidayRule, isoDate: string): boolean {
  return rule.validFrom <= isoDate && (rule.validTo === null || isoDate <= rule.validTo);
}

/** A holiday on Tuesday bridges the Monday before; on Thursday, the Friday after. */
function bridgeDate(holiday: Date): Date | null {
  if (holiday.getUTCDay() === TUESDAY) return addDays(holiday, -1);
  if (holiday.getUTCDay() === THURSDAY) return addDays(holiday, 1);
  return null;
}

function ruleOccurrences(rule: HolidayRule, year: number): HolidayOccurrence[] {
  if (rule.type === 'celebration') return [];

  const date = ruleDate(rule, year);
  const isoDate = toIsoDate(date);
  if (!isInForce(rule, isoDate)) return [];

  const occurrence = { date: isoDate, id: rule.id, type: rule.type, startsAt: rule.startsAt };
  const bridge = rule.bridgeEligible ? bridgeDate(date) : null;
  if (!bridge) return [occurrence];
  return [
    occurrence,
    { date: toIsoDate(bridge), id: `${rule.id}-bridge`, type: 'bridge', startsAt: null },
  ];
}

/** Whole days come before partial ones, so the first entry of a date is the one that prevails. */
function compareOccurrences(left: HolidayOccurrence, right: HolidayOccurrence): number {
  return (
    left.date.localeCompare(right.date) ||
    Number(left.startsAt !== null) - Number(right.startsAt !== null)
  );
}

export function holidayCalendar(rules: HolidayRule[], year: number): HolidayOccurrence[] {
  // The bridge of 1 January may fall on 31 December of the year before.
  return [year, year + 1]
    .flatMap((ruleYear) => rules.flatMap((rule) => ruleOccurrences(rule, ruleYear)))
    .filter(({ date }) => date.startsWith(`${year}-`))
    .sort(compareOccurrences);
}
