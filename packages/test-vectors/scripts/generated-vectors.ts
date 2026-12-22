import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import type {
  Dataset,
  ExpectedHolidaysByYear,
  HolidayOccurrence,
  HolidayRule,
  IncomeTaxTable,
  IncomeTaxTestVector,
} from '@samakaka-sdk/data';

const DATA_DIRECTORY = join(import.meta.dirname, '../../data/src');
const SCHEMA_VERSION = 1;
const BRIDGE_SUFFIX = /-bridge$/;

interface TestVector {
  id: string;
  input: Record<string, unknown>;
  expected: unknown;
}

interface VectorSource {
  name: string;
  functionName: string;
  origin: Pick<Dataset<unknown>, 'updatedOn' | 'sourceIds'>;
  items: TestVector[];
}

export interface GeneratedFile {
  fileName: string;
  content: string;
}

function readData(path: string): unknown {
  return JSON.parse(readFileSync(join(DATA_DIRECTORY, path), 'utf8'));
}

function irtVectors(): VectorSource {
  const table = (readData('tax/irt-group-a.json') as Dataset<IncomeTaxTable>).items[0];
  const cases = readData('tax/irt-group-a-test-vectors.json') as Dataset<IncomeTaxTestVector>;
  if (!table) throw new Error('The IRT table is missing');

  const items = cases.items.map(({ taxableIncome, expectedTax }) => ({
    id: `income-${taxableIncome.replace('.', '-')}`,
    input: { taxableIncome, onDate: table.validFrom },
    expected: { error: null, tax: expectedTax, tableId: table.id },
  }));
  const failures = [
    ...['-1', '1.234', '150 000', '150000,00', 'abc', ''].map((taxableIncome, index) => ({
      id: `invalid-amount-${index + 1}`,
      input: { taxableIncome, onDate: table.validFrom },
      expected: { error: 'invalid_amount' },
    })),
    {
      id: 'before-the-first-table',
      input: { taxableIncome: '250000', onDate: '2025-12-31' },
      expected: { error: 'unsupported_date' },
    },
  ];
  return {
    name: 'calculate-irt-group-a',
    functionName: 'calculateIrtGroupA',
    origin: cases,
    items: [...items, ...failures],
  };
}

function toExpectedOccurrence({ date, id, type, startsAt }: HolidayOccurrence) {
  return {
    date,
    ruleId: id.replace(BRIDGE_SUFFIX, ''),
    type,
    startsAt,
    isBridge: type === 'bridge',
  };
}

function holidayVectors(): VectorSource {
  const rules = readData('holidays/holiday-rules.json') as Dataset<HolidayRule>;
  const { years } = readData('holidays/expected-by-year.json') as ExpectedHolidaysByYear;
  const items = Object.entries(years).map(([year, occurrences]) => ({
    id: `year-${year}`,
    input: { year: Number(year) },
    expected: { error: null, holidays: occurrences.map(toExpectedOccurrence) },
  }));
  const onlyBridges = Object.entries(years).map(([year, occurrences]) => ({
    id: `bridges-${year}`,
    input: { year: Number(year), options: { include: ['bridge'] } },
    expected: {
      error: null,
      holidays: occurrences.filter(({ type }) => type === 'bridge').map(toExpectedOccurrence),
    },
  }));
  const unsupported = {
    id: 'unsupported-year',
    input: { year: 2018 },
    expected: { error: 'unsupported_year', holidays: [] },
  };
  return {
    name: 'get-holidays',
    functionName: 'getHolidays',
    origin: rules,
    items: [...items, ...onlyBridges, unsupported],
  };
}

function serialize({ name, functionName, origin, items }: VectorSource): GeneratedFile {
  const file = {
    dataset: name,
    function: functionName,
    schemaVersion: SCHEMA_VERSION,
    updatedOn: origin.updatedOn,
    sourceIds: origin.sourceIds,
    count: items.length,
    items,
  };
  return { fileName: `${name}.json`, content: `${JSON.stringify(file, null, 2)}\n` };
}

/** Vector files that come straight from the data package and must never be edited by hand. */
export function generateVectorFiles(): GeneratedFile[] {
  return [irtVectors(), holidayVectors()].map(serialize);
}
