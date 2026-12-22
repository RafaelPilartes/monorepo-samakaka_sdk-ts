import { documentFormats } from '@samakaka-sdk/data';

export function documentExample(formatId: string): string {
  const example = documentFormats.items.find(({ id }) => id === formatId)?.example;
  if (!example) throw new Error(`No example for ${formatId}`);
  return example;
}
