import { expect, it } from 'vitest';

import * as data from '../src';

const columns: [name: string, allowed: readonly string[], values: (string | null)[]][] = [
  ['source kind', data.SOURCE_KINDS, data.sources.items.map(({ kind }) => kind)],
  [
    'municipality structure type',
    data.MUNICIPALITY_STRUCTURE_TYPES,
    data.municipalities.items.map(({ structureType }) => structureType),
  ],
  ['bank status', data.BANK_STATUSES, data.banks.items.map(({ status }) => status)],
  [
    'IBAN bank code status',
    data.IBAN_BANK_CODE_STATUSES,
    data.banks.items.map(({ ibanBankCodeStatus }) => ibanBankCodeStatus),
  ],
  ['holiday rule type', data.HOLIDAY_RULE_TYPES, data.holidayRules.items.map(({ type }) => type)],
  [
    'holiday occurrence type',
    data.HOLIDAY_OCCURRENCE_TYPES,
    Object.values(data.expectedHolidaysByYear.years).flatMap((year) =>
      year.map(({ type }) => type),
    ),
  ],
  [
    'document status',
    data.DOCUMENT_FORMAT_STATUSES,
    data.documentFormats.items.map(({ status }) => status),
  ],
  [
    'document checksum',
    data.DOCUMENT_CHECKSUMS,
    data.documentFormats.items.map(({ checksum }) => checksum),
  ],
  ['phone service', data.PHONE_SERVICES, data.phonePrefixes.items.map(({ service }) => service)],
  [
    'phone prefix status',
    data.PHONE_PREFIX_STATUSES,
    data.phonePrefixes.items.map(({ status }) => status),
  ],
  ['language status', data.LANGUAGE_STATUSES, data.languages.items.map(({ status }) => status)],
  ['cash kind', data.CASH_KINDS, data.banknotesAndCoins.items.map(({ kind }) => kind)],
  [
    'banknote substrate',
    data.BANKNOTE_SUBSTRATES,
    data.banknotesAndCoins.items.map(({ substrate }) => substrate),
  ],
  [
    'currency',
    data.CURRENCIES,
    [...data.banknotesAndCoins.items, ...data.irtGroupA.items].map(({ currency }) => currency),
  ],
  ['VAT regime', data.VAT_REGIME_IDS, data.vatRegimes.items.map(({ id }) => id)],
  ['income tax period', ['monthly'], data.irtGroupA.items.map(({ period }) => period)],
  ['income tax rounding', ['half-up-2'], data.irtGroupA.items.map(({ rounding }) => rounding)],
];

it.each(columns)('%s only has the values its type allows', (_name, allowed, values) => {
  expect(values.filter((value) => value !== null && !allowed.includes(value))).toEqual([]);
});

it('holiday rules have the fields their kind requires', () => {
  const mismatched = data.holidayRules.items.filter((rule) => {
    const fields = [rule.month, rule.day, rule.easterOffset].map((field) => typeof field);
    const expected =
      rule.kind === 'fixed' ? ['number', 'number', 'object'] : ['object', 'object', 'number'];
    return fields.join() !== expected.join();
  });
  expect(mismatched).toEqual([]);
});

it('money and rates are plain decimal strings', () => {
  const amounts = [
    ...data.banknotesAndCoins.items.map(({ faceValue }) => faceValue),
    ...data.vatRates.items.map(({ rate }) => rate),
    ...data.vatRegimes.items.flatMap(({ turnoverFrom, turnoverBelow }) => [
      turnoverFrom,
      turnoverBelow,
    ]),
    ...data.irtGroupATestVectors.items.flatMap(({ taxableIncome, expectedTax }) => [
      taxableIncome,
      expectedTax,
    ]),
    ...data.irtGroupA.items.flatMap(({ exemptUpTo, brackets }) => [
      exemptUpTo,
      ...brackets.flatMap((bracket) => [
        bracket.lowerBoundExclusive,
        bracket.upperBoundInclusive,
        bracket.fixedAmount,
        bracket.rate,
        bracket.excessOver,
      ]),
    ]),
  ];
  const invalid = amounts.filter(
    (amount: unknown) =>
      amount !== null && !(typeof amount === 'string' && /^\d+(\.\d+)?$/.test(amount)),
  );
  expect(invalid).toEqual([]);
});
