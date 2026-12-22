import type { ValidationErrorCode } from '../types';

export const errorMessagesPt: Record<ValidationErrorCode, string> = {
  empty: 'Preenche este campo.',
  invalid_characters: 'Há caracteres que não são permitidos ou estão na posição errada.',
  invalid_length: 'O número de caracteres não está certo.',
  invalid_country: 'O código do país não é o de Angola.',
  invalid_checksum: 'Os dígitos de controlo não batem certo. Confirma se há algum erro de escrita.',
  invalid_prefix: 'O número não começa por um prefixo móvel de Angola.',
  invalid_date: 'Há uma data que não existe.',
  unknown_format: 'Este formato não é reconhecido.',
};
