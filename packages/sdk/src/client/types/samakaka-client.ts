import type {
  Bank,
  BanknoteOrCoin,
  Commune,
  DayOff,
  DocumentFormat,
  IncomeTaxTable,
  Language,
  Municipality,
  PhonePrefix,
  Province,
  Source,
  VatRate,
  VatRegime,
} from '@samakaka-sdk/data';

import type {
  BanknotesAndCoinsOptions,
  HolidayOccurrence,
  HolidayOptions,
  TerritoryChain,
  TerritorySearchOptions,
  TerritorySearchResult,
} from '../../types';
import type { ApiReceipt, ApiResponse, DatasetMeta } from './api-response';
import type { CorrectionReceipt, CorrectionRequest } from './correction';
import type {
  ExchangeInstitution,
  ExchangeRate,
  ExchangeRatesFilter,
  ExchangeRatesMeta,
} from './exchange-rate';
import type { Indicator, IndicatorsMeta, Observation } from './indicator';

type Reply<Data, Meta = DatasetMeta> = Promise<ApiResponse<Data, Meta>>;

/** One method per stable operation of the API contract. All of them reject with an `ApiError`. */
export interface SamakakaClient {
  listProvinces(): Reply<Province[]>;
  getProvince(code: string): Reply<Province>;
  listMunicipalities(filter?: { provinceCode?: string }): Reply<Municipality[]>;
  getMunicipality(code: string): Reply<Municipality>;
  listCommunes(filter?: { municipalityCode?: string }): Reply<Commune[]>;
  getCommune(code: string): Reply<Commune>;
  searchTerritory(query: string, options?: TerritorySearchOptions): Reply<TerritorySearchResult[]>;
  getTerritoryChain(code: string): Reply<TerritoryChain>;
  listHolidays(year: number, options?: HolidayOptions): Reply<HolidayOccurrence[]>;
  listDaysOff(): Reply<DayOff[]>;
  /** `onDate` is YYYY-MM-DD; today in Angola by default. */
  listIrtTables(filter?: { onDate?: string }): Reply<IncomeTaxTable[]>;
  /** `onDate` is YYYY-MM-DD; today in Angola by default. */
  listVatRates(filter?: { onDate?: string }): Reply<VatRate[]>;
  listVatRegimes(): Reply<VatRegime[]>;
  listBanks(filter?: { ibanBankCode?: string }): Reply<Bank[]>;
  getBank(code: string): Reply<Bank>;
  listLanguages(): Reply<Language[]>;
  listBanknotesAndCoins(filter?: BanknotesAndCoinsOptions): Reply<BanknoteOrCoin[]>;
  listPhonePrefixes(): Reply<PhonePrefix[]>;
  listDocumentFormats(): Reply<DocumentFormat[]>;
  listSources(): Reply<Source[]>;
  getSource(id: string): Reply<Source>;
  listLatestExchangeRates(filter?: {
    institution?: ExchangeInstitution;
    currency?: string;
  }): Reply<ExchangeRate[], ExchangeRatesMeta>;
  listExchangeRates(filter: ExchangeRatesFilter): Reply<ExchangeRate[], ExchangeRatesMeta>;
  listIndicators(): Reply<Indicator[], IndicatorsMeta>;
  /** Oldest first. */
  listObservations(id: string): Reply<Observation[], IndicatorsMeta>;
  /** Sends an error in the data to be reviewed. Do not write personal data in it. */
  createCorrection(correction: CorrectionRequest): Promise<ApiReceipt<CorrectionReceipt>>;
}
