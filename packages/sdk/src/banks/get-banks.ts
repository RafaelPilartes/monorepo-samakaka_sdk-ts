import { type Bank, banks } from '@samakaka-sdk/data';

export function getBanks(): readonly Bank[] {
  return banks.items;
}
