import { type Bank, banks } from '@samakaka-sdk/data';

/** Finds a bank by the four digits that follow the check digits of an IBAN, e.g. `0040`. */
export function getBankByIbanCode(code: string): Bank | null {
  return banks.items.find((bank) => bank.ibanBankCode === code) ?? null;
}
