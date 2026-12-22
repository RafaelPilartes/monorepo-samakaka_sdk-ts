import type { DecimalString, IncomeTaxTable } from '../../src';

const CENTS_SCALE = 2;
const RATE_SCALE = 3;
const RATE_UNIT = 10n ** BigInt(RATE_SCALE);

/** Turns a decimal string into an integer with `scale` implied decimal places. */
function toScaledInteger(value: DecimalString, scale: number): bigint {
  const match = /^(\d+)(?:\.(\d+))?$/.exec(value);
  const [, whole = '', fraction = ''] = match ?? [];
  if (!match || fraction.length > scale) throw new Error(`Unsupported decimal: ${value}`);
  return BigInt(whole + fraction.padEnd(scale, '0'));
}

function formatCents(cents: bigint): DecimalString {
  const digits = cents.toString().padStart(CENTS_SCALE + 1, '0');
  return `${digits.slice(0, -CENTS_SCALE)}.${digits.slice(-CENTS_SCALE)}`;
}

export function calculateIncomeTax(
  taxableIncome: DecimalString,
  table: IncomeTaxTable,
): DecimalString {
  const income = toScaledInteger(taxableIncome, CENTS_SCALE);
  if (income <= toScaledInteger(table.exemptUpTo, CENTS_SCALE)) return formatCents(0n);

  const bracket = table.brackets.find(
    ({ lowerBoundExclusive, upperBoundInclusive }) =>
      income > toScaledInteger(lowerBoundExclusive, CENTS_SCALE) &&
      (upperBoundInclusive === null || income <= toScaledInteger(upperBoundInclusive, CENTS_SCALE)),
  );
  if (!bracket) throw new Error(`No bracket for ${taxableIncome}`);

  const excess = income - toScaledInteger(bracket.excessOver, CENTS_SCALE);
  const variableAmount = excess * toScaledInteger(bracket.rate, RATE_SCALE);
  const roundedHalfUp = (variableAmount + RATE_UNIT / 2n) / RATE_UNIT;
  return formatCents(toScaledInteger(bracket.fixedAmount, CENTS_SCALE) + roundedHalfUp);
}
