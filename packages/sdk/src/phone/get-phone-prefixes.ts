import { type PhonePrefix, phonePrefixes } from '@samakaka-sdk/data';

export function getPhonePrefixes(): readonly PhonePrefix[] {
  return phonePrefixes.items;
}
