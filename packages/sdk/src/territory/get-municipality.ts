import type { Municipality } from '@samakaka-sdk/data';

import { findTerritoryUnit } from '../internal/find-territory-unit';
import { getMunicipalities } from './get-municipalities';

/** A slug used in more than one province needs `provinceCode`; without it the result is `null`. */
export function getMunicipality(codeOrSlug: string, provinceCode?: string): Municipality | null {
  return findTerritoryUnit(getMunicipalities(provinceCode), codeOrSlug);
}
