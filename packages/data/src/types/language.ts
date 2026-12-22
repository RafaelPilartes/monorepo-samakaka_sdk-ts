export const LANGUAGE_STATUSES = ['official', 'national'] as const;
export type LanguageStatus = (typeof LANGUAGE_STATUSES)[number];

export interface Language {
  id: string;
  name: string;
  aliases?: string[];
  iso6393: string | null;
  status: LanguageStatus;
  legalBasis: string;
}
