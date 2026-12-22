export const BANK_STATUSES = ['authorized'] as const;
export type BankStatus = (typeof BANK_STATUSES)[number];

/** `observed`: seen in a real IBAN. `derived`: padded from the BNA registration number. */
export const IBAN_BANK_CODE_STATUSES = ['derived', 'observed'] as const;
export type IbanBankCodeStatus = (typeof IBAN_BANK_CODE_STATUSES)[number];

export interface Bank {
  code: string;
  name: string;
  bnaRegistrationNumber: string;
  ibanBankCode: string;
  ibanBankCodeStatus: IbanBankCodeStatus;
  status: BankStatus;
}
