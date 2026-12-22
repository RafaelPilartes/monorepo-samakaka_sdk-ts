/** Turns `YYMMDD` into an ISO date in the given century, or `null` if that day does not exist. */
export function parseMrzDate(value: string, century: 19 | 20): string | null {
  const isoDate = `${century}${value.slice(0, 2)}-${value.slice(2, 4)}-${value.slice(4, 6)}`;
  const date = new Date(`${isoDate}T00:00:00Z`);
  const exists = !Number.isNaN(date.getTime()) && date.toISOString().startsWith(isoDate);
  return exists ? isoDate : null;
}
