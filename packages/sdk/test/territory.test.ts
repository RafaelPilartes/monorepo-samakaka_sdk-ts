import { describe, expect, it } from 'vitest';

import {
  getCommunes,
  getMunicipalities,
  getMunicipality,
  getParentChain,
  getProvinces,
  searchTerritory,
} from '../src';

it('lists the whole territory', () => {
  expect(getProvinces()).toHaveLength(21);
  expect(getMunicipalities()).toHaveLength(326);
  expect(getCommunes()).toHaveLength(378);
});

it('finds every municipality by code and by slug', () => {
  for (const municipality of getMunicipalities()) {
    expect(getMunicipality(municipality.code)).toBe(municipality);
    expect(getMunicipality(municipality.slug, municipality.provinceCode)).toBe(municipality);
  }
});

it('resolves the chain of every commune', () => {
  for (const commune of getCommunes()) {
    expect(getParentChain(commune.code)).toMatchObject({
      province: { code: commune.provinceCode },
      municipality: { code: commune.municipalityCode },
      commune: { code: commune.code },
    });
  }
});

describe('searchTerritory', () => {
  it('puts the exact name first, from the largest unit to the smallest', () => {
    const kinds = searchTerritory('huambo').map(({ kind }) => kind);
    expect(kinds.slice(0, 2)).toEqual(['province', 'municipality']);
  });

  it('limits the results', () => {
    expect(searchTerritory('a')).toHaveLength(20);
    expect(searchTerritory('a', { limit: 3 })).toHaveLength(3);
    expect(searchTerritory('a', { limit: -1 })).toEqual([]);
  });
});
