import { type IncomeTaxTable, irtGroupA } from '@samakaka-sdk/data';

import { filterInForce } from '../internal/is-in-force';
import type { DateInput } from '../types';

/** Group A table in force on a date (today by default), or `null` if there is none in the data. */
export function getIrtTable(onDate?: DateInput): IncomeTaxTable | null {
  return filterInForce(irtGroupA.items, onDate)[0] ?? null;
}
