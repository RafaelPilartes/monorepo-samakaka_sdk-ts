import { type Province, provinces } from '@samakaka-sdk/data';

export function getProvinces(): readonly Province[] {
  return provinces.items;
}
