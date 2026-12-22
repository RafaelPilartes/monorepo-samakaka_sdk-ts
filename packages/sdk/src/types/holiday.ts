export type HolidayType = 'holiday' | 'bridge' | 'work-suspension' | 'celebration';

export interface HolidayOccurrence {
  /** ISO date (YYYY-MM-DD). */
  date: string;
  /** Rule behind the date; a bridge has the id of the holiday it extends. */
  ruleId: string;
  name: string;
  type: HolidayType;
  /** Local time (HH:MM) when only part of the day is off; `null` for the whole day. */
  startsAt: string | null;
  isBridge: boolean;
  legalBasis: string;
}

export interface HolidayOptions {
  /** Holidays, bridges and work suspensions by default. */
  include?: readonly HolidayType[];
}

export type HolidaysResult =
  { error: null; holidays: HolidayOccurrence[] } | { error: 'unsupported_year'; holidays: [] };
