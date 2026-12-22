import type { Commune, Municipality, Province } from '@samakaka-sdk/data';

export type TerritoryKind = 'province' | 'municipality' | 'commune';

export interface TerritorySearchOptions {
  /** All kinds by default. */
  kinds?: readonly TerritoryKind[];
  /** 20 by default. */
  limit?: number;
}

export interface TerritorySearchResult {
  kind: TerritoryKind;
  code: string;
  name: string;
  slug: string;
  /** Code of the province or municipality it belongs to; `null` for a province. */
  parentCode: string | null;
  /** The name or alias that matched the query. */
  matchedName: string;
}

/** A unit and everything above it; the levels below the unit are `null`. */
export interface TerritoryChain {
  province: Province;
  municipality: Municipality | null;
  commune: Commune | null;
}
