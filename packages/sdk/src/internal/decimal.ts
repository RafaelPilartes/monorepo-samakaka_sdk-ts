import type { DecimalString } from '@samakaka-sdk/data';

export const MONEY_SCALE = 2;

/** Integer with `scale` implied decimal places, or `null` if the value does not fit in them. */
export function parseDecimal(value: DecimalString, scale: number): bigint | null {
  const [, whole, fraction = ''] = /^(\d+)(?:\.(\d+))?$/.exec(value) ?? [];
  if (whole === undefined || fraction.length > scale) return null;
  return BigInt(whole + fraction.padEnd(scale, '0'));
}

/** For values of our own datasets, which the data tests already check. */
export function parseKnownDecimal(value: DecimalString, scale: number): bigint {
  const parsed = parseDecimal(value, scale);
  if (parsed === null) throw new Error(`Unexpected decimal in the data: ${value}`);
  return parsed;
}

export function formatMoney(cents: bigint): DecimalString {
  const digits = cents.toString().padStart(MONEY_SCALE + 1, '0');
  return `${digits.slice(0, -MONEY_SCALE)}.${digits.slice(-MONEY_SCALE)}`;
}
