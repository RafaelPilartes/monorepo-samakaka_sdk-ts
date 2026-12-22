import { banks, type Bank } from '@samakaka-sdk/data';

const BANK_CODE_LENGTH = 4;

export interface AccountBank {
  bankCode: string;
  bank: Bank | null;
}

/** The first four digits of an account number (NBA) identify the bank. */
export function findBank(nba: string): AccountBank {
  const bankCode = nba.slice(0, BANK_CODE_LENGTH);
  return { bankCode, bank: banks.items.find((bank) => bank.ibanBankCode === bankCode) ?? null };
}
