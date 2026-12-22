/** Removes spaces, dots and hyphens and turns letters into upper case. */
export function normalizeCode(input: string): string {
  return input.replace(/[\s.-]/g, '').toUpperCase();
}
