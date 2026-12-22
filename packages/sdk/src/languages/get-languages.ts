import { type Language, languages } from '@samakaka-sdk/data';

export function getLanguages(): readonly Language[] {
  return languages.items;
}
