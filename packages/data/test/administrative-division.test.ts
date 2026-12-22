import { describe, expect, it } from 'vitest';

import { communes, municipalities, provinces } from '../src';

const CODE_SUFFIX_LENGTH = 2;

interface Unit {
  code: string;
  slug: string;
  parentCode: string;
}

const provinceUnits: Unit[] = provinces.items.map((item) => ({ ...item, parentCode: '' }));
const municipalityUnits: Unit[] = municipalities.items.map((item) => ({
  ...item,
  parentCode: item.provinceCode,
}));
const communeUnits: Unit[] = communes.items.map((item) => ({
  ...item,
  parentCode: item.municipalityCode,
}));

const levels = [
  { level: 'provinces', units: provinceUnits, total: 21, format: /^AO[A-Z]{3}\d{2}$/ },
  { level: 'municipalities', units: municipalityUnits, total: 326, format: /^AO[A-Z]{3}\d{4}$/ },
  { level: 'communes', units: communeUnits, total: 378, format: /^AO[A-Z]{3}\d{6}$/ },
];

const childLevels = [
  { level: 'municipalities', units: municipalityUnits, parents: provinceUnits },
  { level: 'communes', units: communeUnits, parents: municipalityUnits },
];

function siblingGroups(units: Unit[]): Unit[][] {
  return [...Map.groupBy(units, ({ parentCode }) => parentCode).values()];
}

describe.each(levels)('$level', ({ units, total, format }) => {
  it('has the expected total', () => {
    expect(units).toHaveLength(total);
  });

  it('has unique, well-formed codes', () => {
    expect(new Set(units.map(({ code }) => code)).size).toBe(total);
    expect(units.filter(({ code }) => !format.test(code))).toEqual([]);
  });

  it('is numbered from 1 without gaps inside each parent', () => {
    for (const siblings of siblingGroups(units)) {
      const numbers = siblings
        .map(({ code }) => Number(code.slice(-CODE_SUFFIX_LENGTH)))
        .sort((left, right) => left - right);
      expect(numbers, siblings[0]?.parentCode).toEqual(siblings.map((_, index) => index + 1));
    }
  });

  it('has unique slugs inside each parent', () => {
    for (const siblings of siblingGroups(units)) {
      const slugs = new Set(siblings.map(({ slug }) => slug));
      expect(slugs.size, siblings[0]?.parentCode).toBe(siblings.length);
    }
  });
});

describe.each(childLevels)('$level parents', ({ units, parents }) => {
  it('exist and prefix the code of each child', () => {
    const parentCodes = new Set(parents.map(({ code }) => code));
    expect(units.filter(({ parentCode }) => !parentCodes.has(parentCode))).toEqual([]);
    expect(
      units.filter(({ code, parentCode }) => code.slice(0, -CODE_SUFFIX_LENGTH) !== parentCode),
    ).toEqual([]);
  });
});

it('every commune points to the province of its municipality', () => {
  const mismatched = communes.items.filter(
    ({ municipalityCode, provinceCode }) =>
      municipalityCode.slice(0, -CODE_SUFFIX_LENGTH) !== provinceCode,
  );
  expect(mismatched).toEqual([]);
});

it('every province seat is one of its municipalities', () => {
  const provinceByMunicipality = new Map(
    municipalities.items.map(({ code, provinceCode }) => [code, provinceCode]),
  );
  const mismatched = provinces.items.filter(
    ({ code, seatMunicipalityCode }) => provinceByMunicipality.get(seatMunicipalityCode) !== code,
  );
  expect(mismatched).toEqual([]);
});

it('a municipality with communes has at least two', () => {
  expect(siblingGroups(communeUnits).filter((siblings) => siblings.length < 2)).toEqual([]);
});
