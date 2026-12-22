import { groupCharacters } from '../internal/group-characters';
import { validateIban } from './validate-iban';

const GROUP_SIZE = 4;

/** Groups a valid IBAN in blocks of four; anything else comes back only normalized. */
export function formatIban(input: string): string {
  const { isValid, normalized } = validateIban(input);
  return isValid ? groupCharacters(normalized, GROUP_SIZE) : normalized;
}
