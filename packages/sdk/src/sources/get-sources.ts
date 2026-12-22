import { type Source, sources } from '@samakaka-sdk/data';

export function getSources(): readonly Source[] {
  return sources.items;
}
