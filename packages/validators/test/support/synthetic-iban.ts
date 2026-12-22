const INVENTED_BRANCH_AND_ACCOUNT = '000012345678901';
/** `AO` as digits (A = 10, O = 24). */
const COUNTRY_AS_DIGITS = '1024';

function checkDigits(digits: string): string {
  return String(98n - (BigInt(`${digits}00`) % 97n)).padStart(2, '0');
}

/** Builds a valid IBAN for a bank with an invented account. */
export function syntheticIban(bankCode: string): string {
  const account = bankCode + INVENTED_BRANCH_AND_ACCOUNT;
  const nba = account + checkDigits(account);
  return `AO${checkDigits(nba + COUNTRY_AS_DIGITS)}${nba}`;
}
