import { type Source, sources } from '@samakaka-sdk/data';

/** Finds the law or document behind a `legalBasis`. */
export function getSource(id: string): Source | null {
  return sources.items.find((source) => source.id === id) ?? null;
}
