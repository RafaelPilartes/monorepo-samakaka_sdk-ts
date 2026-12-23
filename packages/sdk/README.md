# samakaka

[Português](https://github.com/RafaelPilartes/monorepo-samakaka_sdk-ts/blob/main/packages/sdk/README.pt.md)

Angola in your code: its territory, holidays, income tax and banks, and validators for IBAN, NIF, BI and phone numbers.

```ts
import { calculateIrtGroupA, isHoliday, validatePhone } from 'samakaka';

isHoliday('2026-11-11'); // true
validatePhone('923 000 000').e164; // '+244923000000'
calculateIrtGroupA('250000', '2026-12-22').tax; // '40250.00'
```

- **Every dataset cites its source**: the law or the official page it comes from.
- **It works offline.** The data comes inside the package, and the documents and salaries you check never leave your app.
- **No runtime dependencies**, and its own types.

## Installation

```sh
npm i samakaka
```

Works in Node 22 or later and in the browser, with ES modules and CommonJS. Bundlers keep only what you import: `validateIban` adds about 2 kB to a page, and the whole package about 24 kB (minified and gzipped).

## Examples

### Territory

The 21 provinces, 326 municipalities and 378 communes of the 2024 law, with their official codes. The search does not mind accents or capital letters.

```ts
import { getMunicipalities, getParentChain, getProvince, searchTerritory } from 'samakaka';

getProvince('luanda')?.code; // 'AOLDA05'
getMunicipalities('AOLDA05').length; // 16
getParentChain('AOLDA0515')?.province.name; // 'Luanda'
searchTerritory('uige', { kinds: ['province'] })[0]?.name; // 'Uíge'
```

### Holidays and business days

```ts
import { addBusinessDays, countBusinessDays, getHolidays, isHoliday } from 'samakaka';

isHoliday('2026-11-11'); // true
addBusinessDays('2026-12-24', 1); // '2026-12-28'
countBusinessDays('2026-12-01', '2027-01-01'); // 22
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

### Banks

```ts
import { getBankByIbanCode, getBanks } from 'samakaka';

getBanks().length; // 22
getBankByIbanCode('0040')?.name; // 'Banco Angolano de Investimentos, S.A.'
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

## When something is wrong

- **Validators never throw** for a wrong text: they give `isValid: false` and the reasons in `errors`. `errorMessagesPt` has a sentence in Portuguese for each one.
- **`calculateIrtGroupA` and `getHolidays` say it in the answer**, in `error`, such as `invalid_amount` or `unsupported_year`.
- **What looks for one thing gives `null`** when it does not exist, such as `getProvince` or `getBank`.
- **A date that does not exist always throws a `RangeError`.** So does an unsupported year in what answers with a date, a number or yes and no, because a plain `false` would hide the mistake.

## Good to know

- A validator checks the format and the check digits. It cannot tell whether an account, a document or a phone number exists.
- `formatStatus` is `confirmed` when the format comes from an official text and `observed` when it is only known from use.
- Holidays cover 2019 to ten years from now.
- Days with only the afternoon off, such as 24 and 31 December, count as business days.
- The data comes inside the package. When a law changes a value, it comes out as a new minor version (0.1.0 to 0.2.0), never as a patch, so nothing you calculate changes without you choosing it.

## Sources

Every dataset cites the laws and official publications it comes from. Holidays and taxes carry the id of the law in `legalBasis`, and `getSource` gives the details:

```ts
import { getSource } from 'samakaka';

getSource('lei-14-25')?.title; // 'Lei n.º 14/25, de 30 de Dezembro (OGE 2026)'
getSource('lei-14-25')?.gazette; // 'DR Iª Série n.º 244'
```

The full list, in Portuguese, is in [sources.md](https://github.com/RafaelPilartes/monorepo-samakaka_sdk-ts/blob/main/packages/data/sources.md). This package is not an official service and does not replace the published law.

## Corrections

If something is wrong or missing, [fill in the form](https://github.com/RafaelPilartes/monorepo-samakaka_sdk-ts/issues/new?template=wrong-data.yml) with a link to the law or official page that shows it. To correct it yourself, follow the [contribution guide](https://github.com/RafaelPilartes/monorepo-samakaka_sdk-ts/blob/main/CONTRIBUTING.md).

## License

MIT
