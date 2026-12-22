export const HOLIDAY_OCCURRENCE_TYPES = ['holiday', 'bridge', 'work-suspension'] as const;
export type HolidayOccurrenceType = (typeof HOLIDAY_OCCURRENCE_TYPES)[number];

export interface HolidayOccurrence {
  /** ISO date (YYYY-MM-DD). */
  date: string;
  id: string;
  type: HolidayOccurrenceType;
  startsAt: string | null;
}

export interface ExpectedHolidaysByYear {
  note: string;
  years: Record<string, HolidayOccurrence[]>;
}
