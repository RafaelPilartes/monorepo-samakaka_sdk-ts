import { communes, municipalities, provinces } from '@samakaka-sdk/data';

import type { TerritoryKind, TerritorySearchOptions, TerritorySearchResult } from '../types';

const DEFAULT_LIMIT = 20;

interface SearchableUnit extends Omit<TerritorySearchResult, 'matchedName'> {
  names: string[];
}

/** Ordered from the largest unit to the smallest, which also breaks ties in the ranking. */
function listSearchableUnits(): SearchableUnit[] {
  return [
    ...provinces.items.map(({ code, name, slug }) => ({
      kind: 'province' as const,
      code,
      name,
      slug,
      parentCode: null,
      names: [name],
    })),
    ...municipalities.items.map(({ code, name, slug, provinceCode, aliases = [] }) => ({
      kind: 'municipality' as const,
      code,
      name,
      slug,
      parentCode: provinceCode,
      names: [name, ...aliases],
    })),
    ...communes.items.map(({ code, name, slug, municipalityCode, aliases = [] }) => ({
      kind: 'commune' as const,
      code,
      name,
      slug,
      parentCode: municipalityCode,
      names: [name, ...aliases],
    })),
  ];
}

let searchableUnits: SearchableUnit[] | undefined;

/** Drops accents, case and punctuation: `Cuanza-Norte` becomes `cuanza norte`. */
function normalizeName(name: string): string {
  return name
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

/** 0 for the same name, 1 for its beginning, 2 for the beginning of a word, 3 for any other part. */
function rankMatch(name: string, normalizedQuery: string): number | null {
  const normalizedName = normalizeName(name);
  if (normalizedName === normalizedQuery) return 0;
  if (normalizedName.startsWith(normalizedQuery)) return 1;
  if (normalizedName.includes(` ${normalizedQuery}`)) return 2;
  return normalizedName.includes(normalizedQuery) ? 3 : null;
}

function findBestMatch({ names, ...unit }: SearchableUnit, normalizedQuery: string) {
  const [best] = names
    .flatMap((matchedName) => {
      const rank = rankMatch(matchedName, normalizedQuery);
      return rank === null ? [] : [{ rank, result: { ...unit, matchedName } }];
    })
    .sort((left, right) => left.rank - right.rank);
  return best ? [best] : [];
}

/** Searches names and aliases, best matches first. An empty query finds nothing. */
export function searchTerritory(
  query: string,
  { kinds, limit = DEFAULT_LIMIT }: TerritorySearchOptions = {},
): TerritorySearchResult[] {
  const normalizedQuery = normalizeName(query);
  if (normalizedQuery === '') return [];

  const isIncluded = (kind: TerritoryKind) => kinds === undefined || kinds.includes(kind);
  // Built on the first search, so that apps that never search do not carry the territory.
  searchableUnits ??= listSearchableUnits();
  return searchableUnits
    .filter(({ kind }) => isIncluded(kind))
    .flatMap((unit) => findBestMatch(unit, normalizedQuery))
    .sort((left, right) => left.rank - right.rank)
    .slice(0, Math.max(0, limit))
    .map(({ result }) => result);
}
