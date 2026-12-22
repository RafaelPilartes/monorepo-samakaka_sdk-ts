import { documentFormats } from '@samakaka-sdk/data';

import type { FormatStatus } from '../types';

export interface DocumentPattern {
  pattern: RegExp;
  length: number;
  status: FormatStatus;
}

/** Reads a format from the data package, the only place where patterns are written. */
export function getDocumentPattern(formatId: string): DocumentPattern {
  const format = documentFormats.items.find(({ id }) => id === formatId);
  if (!format?.pattern || !format.length || format.status === 'pending') {
    throw new Error(`Document format without a pattern: ${formatId}`);
  }
  return { pattern: new RegExp(format.pattern), length: format.length, status: format.status };
}
