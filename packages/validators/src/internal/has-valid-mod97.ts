const LETTER_OFFSET = 55;

/** ISO 7064 MOD 97-10, with letters counted as A = 10 ... Z = 35. */
export function hasValidMod97(value: string): boolean {
  const digits = value.replace(/[A-Z]/g, (letter) => String(letter.charCodeAt(0) - LETTER_OFFSET));
  return BigInt(digits) % 97n === 1n;
}
