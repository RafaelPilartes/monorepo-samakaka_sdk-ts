import { type BanknoteOrCoin, banknotesAndCoins } from '@samakaka-sdk/data';

import type { BanknotesAndCoinsOptions } from '../types';

export function getBanknotesAndCoins({
  inCirculation,
}: BanknotesAndCoinsOptions = {}): readonly BanknoteOrCoin[] {
  if (inCirculation === undefined) return banknotesAndCoins.items;
  return banknotesAndCoins.items.filter((item) => item.inCirculation === inCirculation);
}
