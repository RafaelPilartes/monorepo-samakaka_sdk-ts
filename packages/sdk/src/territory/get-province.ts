import { type Province, provinces } from '@samakaka-sdk/data';

import { findTerritoryUnit } from '../internal/find-territory-unit';

export function getProvince(codeOrSlug: string): Province | null {
  return findTerritoryUnit(provinces.items, codeOrSlug);
}
