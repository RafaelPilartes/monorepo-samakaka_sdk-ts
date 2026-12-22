import * as data from '@samakaka-sdk/data';
import { describe, expect, it } from 'vitest';

import { contract, schemaMismatches } from '../src/contract';

const datasets: [schema: string, items: unknown[]][] = [
  ['Province', data.provinces.items],
  ['Municipality', data.municipalities.items],
  ['Commune', data.communes.items],
  ['IncomeTaxTable', data.irtGroupA.items],
  ['VatRate', data.vatRates.items],
  ['VatRegime', data.vatRegimes.items],
  ['Bank', data.banks.items],
  ['Language', data.languages.items],
  ['BanknoteOrCoin', data.banknotesAndCoins.items],
  ['PhonePrefix', data.phonePrefixes.items],
  ['DocumentFormat', data.documentFormats.items],
  ['Source', data.sources.items],
];

it.each(datasets)('every %s in the data follows the contract', (schema, items) => {
  expect(items).not.toEqual([]);
  expect(items.flatMap((item) => schemaMismatches(schema, item))).toEqual([]);
});

// The dataset is still empty, so the type is checked with a made-up item.
it('a day off follows the contract', () => {
  const dayOff: data.DayOff = {
    date: '2026-06-09',
    name: 'Synthetic day off',
    scope: 'AOLDA05',
    startsAt: '12:30',
    excludes: null,
    legalBasis: 'synthetic',
  };
  expect(schemaMismatches('DayOff', dayOff)).toEqual([]);
  expect(data.daysOff.items.flatMap((item) => schemaMismatches('DayOff', item))).toEqual([]);
});

it('dataset metadata follows the contract', () => {
  const { updatedOn, sourceIds } = data.provinces;
  expect(schemaMismatches('DatasetMeta', { updatedOn, sourceIds })).toEqual([]);
});

describe('enums have the same values as the data types', () => {
  it.each([
    ['Municipality', 'structureType', data.MUNICIPALITY_STRUCTURE_TYPES],
    ['VatRegime', 'id', data.VAT_REGIME_IDS],
    ['Bank', 'status', data.BANK_STATUSES],
    ['Bank', 'ibanBankCodeStatus', data.IBAN_BANK_CODE_STATUSES],
    ['Language', 'status', data.LANGUAGE_STATUSES],
    ['BanknoteOrCoin', 'kind', data.CASH_KINDS],
    ['BanknoteOrCoin', 'currency', data.CURRENCIES],
    ['BanknoteOrCoin', 'substrate', [...data.BANKNOTE_SUBSTRATES, null]],
    ['PhonePrefix', 'service', data.PHONE_SERVICES],
    ['PhonePrefix', 'status', data.PHONE_PREFIX_STATUSES],
    ['DocumentFormat', 'status', data.DOCUMENT_FORMAT_STATUSES],
    ['DocumentFormat', 'checksum', [...data.DOCUMENT_CHECKSUMS, null]],
    ['Source', 'kind', data.SOURCE_KINDS],
  ])('%s.%s', (schema, field, values) => {
    expect(contract.components.schemas[schema]?.properties?.[field]?.enum).toEqual(values);
  });
});
