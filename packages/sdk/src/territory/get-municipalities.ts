import { municipalities, type Municipality } from '@samakaka-sdk/data';

/** Every municipality, or only those of a province. An unknown province has none. */
export function getMunicipalities(provinceCode?: string): readonly Municipality[] {
  if (provinceCode === undefined) return municipalities.items;
  return municipalities.items.filter((item) => item.provinceCode === provinceCode);
}
