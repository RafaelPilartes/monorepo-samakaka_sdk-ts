export const DOCUMENT_FORMAT_STATUSES = ['confirmed', 'observed', 'pending'] as const;
export type DocumentFormatStatus = (typeof DOCUMENT_FORMAT_STATUSES)[number];

export const DOCUMENT_CHECKSUMS = [
  'iso13616+iso7064-mod97-10',
  'iso7064-mod97-10',
  'icao9303',
] as const;
export type DocumentChecksum = (typeof DOCUMENT_CHECKSUMS)[number];

export interface DocumentFormat {
  id: string;
  name: string;
  length: number | null;
  /** Regular expression source, applied after normalization. */
  pattern: string | null;
  normalization: string | null;
  checksum: DocumentChecksum | null;
  example: string | null;
  legalBasis: string[];
  status: DocumentFormatStatus;
}
