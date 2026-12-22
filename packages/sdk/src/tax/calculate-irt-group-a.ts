import type { DecimalString, IncomeTaxBracket } from '@samakaka-sdk/data';

import { formatMoney, MONEY_SCALE, parseDecimal, parseKnownDecimal } from '../internal/decimal';
import type { DateInput, IrtResult } from '../types';
import { getIrtTable } from './get-irt-table';

const RATE_SCALE = 4;
const RATE_UNIT = 10n ** BigInt(RATE_SCALE);

function toCents(amount: DecimalString): bigint {
  return parseKnownDecimal(amount, MONEY_SCALE);
}

function isWithinBracket(income: bigint, { upperBoundInclusive }: IncomeTaxBracket): boolean {
  return upperBoundInclusive === null || income <= toCents(upperBoundInclusive);
}

/** `fixedAmount + (income - excessOver) * rate`, rounded half up to the cent. */
function calculateTax(income: bigint, bracket: IncomeTaxBracket): bigint {
  const excess = income - toCents(bracket.excessOver);
  const variableAmount = excess * parseKnownDecimal(bracket.rate, RATE_SCALE);
  return toCents(bracket.fixedAmount) + (variableAmount + RATE_UNIT / 2n) / RATE_UNIT;
}

/** Monthly employment income tax (IRT, group A) with the table in force on a date. */
export function calculateIrtGroupA(taxableIncome: DecimalString, onDate?: DateInput): IrtResult {
  const income = parseDecimal(taxableIncome, MONEY_SCALE);
  if (income === null) return { error: 'invalid_amount' };

  const table = getIrtTable(onDate);
  const bracket = table?.brackets.find((candidate) => isWithinBracket(income, candidate));
  if (!table || !bracket) return { error: 'unsupported_date' };

  return {
    error: null,
    taxableIncome: formatMoney(income),
    tax: formatMoney(calculateTax(income, bracket)),
    bracketOrder: bracket.order,
    rate: bracket.rate,
    fixedAmount: bracket.fixedAmount,
    excessOver: bracket.excessOver,
    tableId: table.id,
    legalBasis: table.legalBasis,
  };
}
