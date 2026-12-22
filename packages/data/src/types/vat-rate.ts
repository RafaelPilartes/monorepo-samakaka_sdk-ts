import type { DecimalString } from './decimal-string';

export interface VatRate {
  id: string;
  rate: DecimalString;
  appliesTo: string;
  conditions: string | null;
  validFrom: string;
  validTo: string | null;
  legalBasis: string;
}
