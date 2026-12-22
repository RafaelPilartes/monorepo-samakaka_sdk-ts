/** Returns every variant of `value` with the digit at `index` changed. */
export function replaceDigit(value: string, index: number): string[] {
  return Array.from('0123456789')
    .filter((digit) => digit !== value.charAt(index))
    .map((digit) => value.slice(0, index) + digit + value.slice(index + 1));
}
