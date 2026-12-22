import { communes, municipalities, provinces } from '@samakaka-sdk/data';

import type { TerritoryChain } from '../types';

/** The unit with this code and the ones above it, or `null` if the code does not exist. */
export function getParentChain(code: string): TerritoryChain | null {
  const commune = communes.items.find((item) => item.code === code) ?? null;
  const municipalityCode = commune?.municipalityCode ?? code;
  const municipality = municipalities.items.find((item) => item.code === municipalityCode) ?? null;
  const provinceCode = municipality?.provinceCode ?? code;
  const province = provinces.items.find((item) => item.code === provinceCode);
  return province ? { province, municipality, commune } : null;
}
