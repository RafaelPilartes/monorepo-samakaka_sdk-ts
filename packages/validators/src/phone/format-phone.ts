import { groupCharacters } from '../internal/group-characters';
import type { PhoneFormatStyle } from '../types';
import { COUNTRY_CALLING_CODE } from './country-calling-code';
import { validatePhone } from './validate-phone';

const GROUP_SIZE = 3;

/** Formats a valid mobile number; anything else comes back only normalized. */
export function formatPhone(input: string, style: PhoneFormatStyle): string {
  const { normalized, e164 } = validatePhone(input);
  if (e164 === null) return normalized;
  if (style === 'e164') return e164;

  const national = groupCharacters(normalized, GROUP_SIZE);
  return style === 'national' ? national : `+${COUNTRY_CALLING_CODE} ${national}`;
}
