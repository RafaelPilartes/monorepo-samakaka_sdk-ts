import { type DecimalString, type VatRegime, vatRegimes } from '@samakaka-sdk/data';

import { MONEY_SCALE, parseDecimal, parseKnownDecimal } from '../internal/decimal';

function isWithinRegime(turnover: bigint, { turnoverFrom, turnoverBelow }: VatRegime): boolean {
  return (
    (turnoverFrom === null || turnover >= parseKnownDecimal(turnoverFrom, MONEY_SCALE)) &&
    (turnoverBelow === null || turnover < parseKnownDecimal(turnoverBelow, MONEY_SCALE))
  );
}

/** Regime for a yearly turnover in kwanzas, or `null` if the amount is not a plain decimal. */
export function getVatRegime(annualTurnover: DecimalString): VatRegime | null {
  const turnover = parseDecimal(annualTurnover, MONEY_SCALE);
  if (turnover === null) return null;
  return vatRegimes.items.find((regime) => isWithinRegime(turnover, regime)) ?? null;
}
