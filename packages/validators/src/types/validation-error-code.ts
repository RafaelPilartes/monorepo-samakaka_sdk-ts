export const VALIDATION_ERROR_CODES = [
  'empty',
  'invalid_characters',
  'invalid_length',
  'invalid_country',
  'invalid_checksum',
  'invalid_prefix',
  'invalid_date',
  'unknown_format',
] as const;
export type ValidationErrorCode = (typeof VALIDATION_ERROR_CODES)[number];
