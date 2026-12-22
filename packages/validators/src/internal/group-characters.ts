/** Splits a value into space-separated groups, e.g. `923 000 000`. */
export function groupCharacters(value: string, groupSize: number): string {
  return value.match(new RegExp(`.{1,${groupSize}}`, 'g'))?.join(' ') ?? '';
}
