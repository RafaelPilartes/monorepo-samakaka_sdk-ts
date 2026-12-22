import { type VatRate, vatRates } from '@samakaka-sdk/data';

import { filterInForce } from '../internal/is-in-force';
import type { DateInput } from '../types';

/** Rates in force on a date (today by default). Check `conditions`: some only apply if met. */
export function getVatRates(onDate?: DateInput): VatRate[] {
  return filterInForce(vatRates.items, onDate);
}
