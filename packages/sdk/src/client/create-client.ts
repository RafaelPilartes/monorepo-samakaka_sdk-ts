import { createRequest } from './create-request';
import type { ClientOptions, SamakakaClient } from './types';

/** Client of the public API. Not exported by the package until the API is online. */
export function createClient(options: ClientOptions): SamakakaClient {
  const request = createRequest(options);
  return {
    listProvinces: () => request(['provinces']),
    getProvince: (code) => request(['provinces', code]),
    listMunicipalities: (filter) => request(['municipalities'], filter),
    getMunicipality: (code) => request(['municipalities', code]),
    listCommunes: (filter) => request(['communes'], filter),
    getCommune: (code) => request(['communes', code]),
    searchTerritory: (query, search) => request(['territory', 'search'], { ...search, query }),
    getTerritoryChain: (code) => request(['territory', code, 'chain']),
    listHolidays: (year, include) => request(['holidays', year], include),
    listDaysOff: () => request(['days-off']),
    listIrtTables: (filter) => request(['taxes', 'irt-tables'], filter),
    listVatRates: (filter) => request(['taxes', 'vat-rates'], filter),
    listVatRegimes: () => request(['taxes', 'vat-regimes']),
    listBanks: (filter) => request(['banks'], filter),
    getBank: (code) => request(['banks', code]),
    listLanguages: () => request(['languages']),
    listBanknotesAndCoins: (filter) => request(['banknotes-and-coins'], filter),
    listPhonePrefixes: () => request(['phone-prefixes']),
    listDocumentFormats: () => request(['document-formats']),
    listSources: () => request(['sources']),
    getSource: (id) => request(['sources', id]),
  };
}
