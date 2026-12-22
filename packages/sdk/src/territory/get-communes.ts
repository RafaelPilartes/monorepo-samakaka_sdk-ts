import { type Commune, communes } from '@samakaka-sdk/data';

/** Every commune, or only those of a municipality. Many municipalities have none. */
export function getCommunes(municipalityCode?: string): readonly Commune[] {
  if (municipalityCode === undefined) return communes.items;
  return communes.items.filter((item) => item.municipalityCode === municipalityCode);
}
