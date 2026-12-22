# samakaka

Open data about Angola and offline validators for TypeScript and JavaScript. No network calls and no runtime dependencies.

## Installation

```sh
npm i samakaka
```

Works with ES modules and CommonJS, and includes its own types.

## Examples

### Territory

```ts
import { getMunicipalities, getProvince, searchTerritory } from 'samakaka';

getProvince('luanda')?.code; // 'AOLDA05'
getMunicipalities('AOLDA05').length; // 16
searchTerritory('uige', { kinds: ['province'] })[0]?.name; // 'Uíge'
```

### Holidays and business days

```ts
import { addBusinessDays, getHolidays, isHoliday } from 'samakaka';

isHoliday('2026-11-11'); // true
addBusinessDays('2026-12-24', 1); // '2026-12-28'
getHolidays(2026).holidays[1];
// { date: '2026-01-02', name: 'Ponte (Dia do Ano Novo)', type: 'bridge', legalBasis: 'lei-11-18', ... }
```

### Income tax (IRT, group A)

Takes the monthly taxable income, not the gross salary. Amounts are decimal strings, so no cents are lost.

```ts
import { calculateIrtGroupA } from 'samakaka';

calculateIrtGroupA('250000', '2026-12-22');
// { error: null, tax: '40250.00', rate: '0.18', fixedAmount: '31250', legalBasis: 'lei-14-25', ... }
```

### Validators

```ts
import { errorMessagesPt, validateIban, validatePhone } from 'samakaka';

validateIban('AO06 9999 0000 0000 0000 0018 2').isValid; // true

const { errors } = validatePhone('953 000 000'); // ['invalid_prefix']
errors.map((code) => errorMessagesPt[code]);
// ['O número não começa por um prefixo móvel de Angola.']
```

## What is included

| Area       | Functions                                                                                                                         |
| ---------- | --------------------------------------------------------------------------------------------------------------------------------- |
| Territory  | `getProvinces`, `getProvince`, `getMunicipalities`, `getMunicipality`, `getCommunes`, `searchTerritory`, `getParentChain`         |
| Holidays   | `getHolidays`, `isHoliday`, `isBusinessDay`, `addBusinessDays`, `countBusinessDays`, `getEasterSunday`                            |
| Taxes      | `calculateIrtGroupA`, `getIrtTable`, `getVatRates`, `getVatRegime`                                                                |
| Validators | `validateIban`, `validateNba`, `validateNif`, `validateBi`, `validatePhone`, `validatePassportMrz`                                |
| Formatting | `formatIban`, `formatPhone`, `computeMrzCheckDigit`                                                                               |
| Other data | `getBanks`, `getBank`, `getBankByIbanCode`, `getLanguages`, `getBanknotesAndCoins`, `getPhonePrefixes`, `getSources`, `getSource` |

## Good to know

- A validator checks the format and the check digits. It cannot tell whether an account, a document or a phone number exists.
- `formatStatus` is `confirmed` when the format comes from an official text and `observed` when it is only known from use.
- Holidays cover 2019 to ten years from now. Functions that return a plain value throw a `RangeError` for an invalid date or an unsupported year.
- Days with only the afternoon off, such as 24 and 31 December, count as business days.

## Sources

Every dataset cites the laws and official publications it comes from. Holidays and taxes carry the id of the law in `legalBasis`, and `getSource` gives the details:

```ts
import { getSource } from 'samakaka';

getSource('lei-14-25')?.title; // 'Lei n.º 14/25, de 30 de Dezembro (OGE 2026)'
```

The full list, in Portuguese, is in [sources.md](https://github.com/RafaelPilartes/monorepo-samakaka_sdk-ts/blob/main/packages/data/sources.md). This package is not an official service and does not replace the published law.

## License

MIT
