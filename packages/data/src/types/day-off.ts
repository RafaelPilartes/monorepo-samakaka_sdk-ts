/** The whole country, or the code of a single province. */
export type DayOffScope = 'national' | `AO${string}`;

/** A day off granted by decree ("tolerância de ponto"), outside the yearly rules. */
export interface DayOff {
  /** ISO date (YYYY-MM-DD). */
  date: string;
  name: string;
  scope: DayOffScope;
  /** Local time (HH:MM) when only part of the day is off; `null` for the whole day. */
  startsAt: string | null;
  /** Who the day off does not cover, in the words of the decree. */
  excludes: string | null;
  legalBasis: string;
}
