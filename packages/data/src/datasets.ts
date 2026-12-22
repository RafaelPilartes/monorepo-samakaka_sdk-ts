import provincesJson from './administrative-division/provinces.json' with { type: 'json' };
import municipalitiesJson from './administrative-division/municipalities.json' with { type: 'json' };
import communesJson from './administrative-division/communes.json' with { type: 'json' };
import banksJson from './banks/banks.json' with { type: 'json' };
import documentFormatsJson from './documents/document-formats.json' with { type: 'json' };
import phonePrefixesJson from './documents/phone-prefixes.json' with { type: 'json' };
import daysOffJson from './holidays/days-off.json' with { type: 'json' };
import expectedHolidaysByYearJson from './holidays/expected-by-year.json' with { type: 'json' };
import holidayRulesJson from './holidays/holiday-rules.json' with { type: 'json' };
import languagesJson from './languages/languages.json' with { type: 'json' };
import sourcesJson from './meta/sources.json' with { type: 'json' };
import banknotesAndCoinsJson from './money/banknotes-and-coins.json' with { type: 'json' };
import irtGroupATestVectorsJson from './tax/irt-group-a-test-vectors.json' with { type: 'json' };
import irtGroupAJson from './tax/irt-group-a.json' with { type: 'json' };
import vatRatesJson from './tax/vat-rates.json' with { type: 'json' };
import vatRegimesJson from './tax/vat-regimes.json' with { type: 'json' };
import type {
  Bank,
  BanknoteOrCoin,
  Commune,
  Dataset,
  DayOff,
  DocumentFormat,
  ExpectedHolidaysByYear,
  HolidayRule,
  IncomeTaxTable,
  IncomeTaxTestVector,
  Language,
  Municipality,
  PhonePrefix,
  Province,
  Source,
  VatRate,
  VatRegime,
} from './types';

// JSON imports widen literals to `string`; test/literal-values.test.ts checks what these casts assume.
export const provinces = provincesJson as Dataset<Province>;
export const municipalities = municipalitiesJson as Dataset<Municipality>;
export const communes = communesJson as Dataset<Commune>;
export const banks = banksJson as Dataset<Bank>;
export const documentFormats = documentFormatsJson as Dataset<DocumentFormat>;
export const phonePrefixes = phonePrefixesJson as Dataset<PhonePrefix>;
export const daysOff = daysOffJson as Dataset<DayOff>;
export const expectedHolidaysByYear = expectedHolidaysByYearJson as ExpectedHolidaysByYear;
export const holidayRules = holidayRulesJson as Dataset<HolidayRule>;
export const languages = languagesJson as Dataset<Language>;
export const sources = sourcesJson as Dataset<Source>;
export const banknotesAndCoins = banknotesAndCoinsJson as Dataset<BanknoteOrCoin>;
export const irtGroupATestVectors = irtGroupATestVectorsJson as Dataset<IncomeTaxTestVector>;
export const irtGroupA = irtGroupAJson as Dataset<IncomeTaxTable>;
export const vatRates = vatRatesJson as Dataset<VatRate>;
export const vatRegimes = vatRegimesJson as Dataset<VatRegime>;
