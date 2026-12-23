import { createRequest } from './create-request';
import type { ClientOptions, SamakakaClient } from './types';

/** Client of the public API. Not exported by the package until the API is online. */
export function createClient(options: ClientOptions): SamakakaClient {
  const { get, post } = createRequest(options);
  return {
    listProvinces: () => get(['provinces']),
    getProvince: (code) => get(['provinces', code]),
    listMunicipalities: (filter) => get(['municipalities'], filter),
    getMunicipality: (code) => get(['municipalities', code]),
    listCommunes: (filter) => get(['communes'], filter),
    getCommune: (code) => get(['communes', code]),
    searchTerritory: (query, search) => get(['territory', 'search'], { ...search, query }),
    getTerritoryChain: (code) => get(['territory', code, 'chain']),
    listHolidays: (year, include) => get(['holidays', year], include),
    listDaysOff: () => get(['days-off']),
    listIrtTables: (filter) => get(['taxes', 'irt-tables'], filter),
    listVatRates: (filter) => get(['taxes', 'vat-rates'], filter),
    listVatRegimes: () => get(['taxes', 'vat-regimes']),
    listBanks: (filter) => get(['banks'], filter),
    getBank: (code) => get(['banks', code]),
    listLanguages: () => get(['languages']),
    listBanknotesAndCoins: (filter) => get(['banknotes-and-coins'], filter),
    listPhonePrefixes: () => get(['phone-prefixes']),
    listDocumentFormats: () => get(['document-formats']),
    listSources: () => get(['sources']),
    getSource: (id) => get(['sources', id]),
    listLatestExchangeRates: (filter) => get(['exchange-rates', 'latest'], filter),
    listExchangeRates: (filter) => get(['exchange-rates'], { ...filter }),
    listIndicators: () => get(['indicators']),
    listObservations: (id) => get(['indicators', id, 'observations']),
    createCorrection: (correction) => post(['corrections'], correction),
  };
}
