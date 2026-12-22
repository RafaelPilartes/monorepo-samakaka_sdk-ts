import type { DateInput } from '../types';
import { parseDateInput, toIsoDate, today } from './calendar-date';

interface ValidityPeriod {
  validFrom: string;
  validTo: string | null;
}

/** Both ends of the period are inclusive. */
export function isInForce({ validFrom, validTo }: ValidityPeriod, isoDate: string): boolean {
  return validFrom <= isoDate && (validTo === null || isoDate <= validTo);
}

export function filterInForce<Item extends ValidityPeriod>(
  items: readonly Item[],
  onDate: DateInput | undefined,
): Item[] {
  const isoDate = toIsoDate(onDate === undefined ? today() : parseDateInput(onDate));
  return items.filter((item) => isInForce(item, isoDate));
}
