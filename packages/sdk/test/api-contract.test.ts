import { schemaMismatches } from '@samakaka-sdk/api-contract';
import { expect, it } from 'vitest';

import { getHolidays, getParentChain, searchTerritory } from '../src';

it('holidays have the shape the API promises', () => {
  const include = ['holiday', 'bridge', 'work-suspension', 'celebration'] as const;
  const { holidays } = getHolidays(2026, { include });
  expect(new Set(holidays.map(({ type }) => type))).toEqual(new Set(include));
  expect(holidays.flatMap((holiday) => schemaMismatches('Holiday', holiday))).toEqual([]);
});

it('search results have the shape the API promises', () => {
  const results = searchTerritory('uige');
  expect(new Set(results.map(({ kind }) => kind)).size).toBe(3);
  expect(results.flatMap((result) => schemaMismatches('TerritorySearchResult', result))).toEqual(
    [],
  );
});

it.each(['AOCDA01', 'AOCDA0102', 'AOCDA010201'])(
  'the chain of %s has the shape the API promises',
  (code) => {
    expect(schemaMismatches('TerritoryChain', getParentChain(code))).toEqual([]);
  },
);
