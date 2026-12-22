const LETTER_OFFSET = 55;

/** ISO 7064 MOD 97-10 remainder of a digit string; 1 means the check digits are right. */
export function mod97(digits: string): number {
  return Number(BigInt(digits) % 97n);
}

/** Moves the country code and check digits to the end and turns letters into numbers (ISO 13616). */
export function ibanToDigits(iban: string): string {
  return (iban.slice(4) + iban.slice(0, 4)).replace(/[A-Z]/g, (letter) =>
    String(letter.charCodeAt(0) - LETTER_OFFSET),
  );
}
