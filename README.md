# Samakaka SDK

Open data about Angola and offline validators, for TypeScript and JavaScript: territory, holidays, taxes, banks, documents and phone numbers.

The npm package is `samakaka`. Version 0.2.0 is not published yet.

## Installation

```sh
npm i samakaka
```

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

The [package README](packages/sdk/README.md) lists every function.

## Sources

Every dataset cites the laws and official publications it comes from, listed in [sources.md](packages/data/sources.md) (in Portuguese). Holidays and taxes carry the id of the law in `legalBasis`.

## Repository

- `packages/data`: versioned JSON files and their sources
- `packages/validators`: IBAN, NBA, NIF, BI, mobile phone and passport (MRZ)
- `packages/sdk`: the `samakaka` package, which bundles the data and the validators
- `packages/api-contract`: OpenAPI contract of the future public API
- `packages/test-vectors`: test cases in plain JSON, to be shared with other languages
- `packages/config`: shared ESLint, TypeScript, Prettier and build config

## Development

Needs Node 24 and pnpm. The commit hook needs [gitleaks](https://github.com/gitleaks/gitleaks).

```sh
pnpm install
pnpm hooks
```

- `pnpm check` runs lint, typecheck and tests.
- `pnpm vectors:generate` rebuilds the test cases that come from the data.

Design decisions are in [docs/decisions](docs/decisions), and changes in the [changelog](CHANGELOG.md).

## Contributing

Found a wrong value? [CONTRIBUTING.md](CONTRIBUTING.md) says how to correct it, with its source. Security problems go through [SECURITY.md](SECURITY.md).

## License

[MIT](LICENSE)
