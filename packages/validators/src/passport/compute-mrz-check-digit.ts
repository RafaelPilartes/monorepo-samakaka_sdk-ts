import { assertString } from '../internal/assert-string';

const WEIGHTS = [7, 3, 1] as const;
const LETTER_OFFSET = 55;

function characterValue(character: string): number {
  if (character === '<') return 0;
  if (/^\d$/.test(character)) return Number(character);
  return /^[A-Z]$/.test(character) ? character.charCodeAt(0) - LETTER_OFFSET : NaN;
}

/** ICAO 9303 check digit. Returns `NaN` if a character does not belong in an MRZ. */
export function computeMrzCheckDigit(value: string): number {
  assertString(value, 'value');
  const sum = Array.from(value).reduce(
    (total, character, index) =>
      total + characterValue(character) * (WEIGHTS[index % WEIGHTS.length] ?? 0),
    0,
  );
  return sum % 10;
}
