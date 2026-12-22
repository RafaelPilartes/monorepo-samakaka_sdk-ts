import { type Bank, banks } from '@samakaka-sdk/data';

/** Finds a bank by its short code, e.g. `BAI`, ignoring case. */
export function getBank(code: string): Bank | null {
  const bankCode = code.trim().toUpperCase();
  return banks.items.find((bank) => bank.code === bankCode) ?? null;
}
