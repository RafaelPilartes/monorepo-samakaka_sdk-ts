# Contributing

The most useful help is correcting the data. You do not need to know how to program: [report it in the form](https://github.com/RafaelPilartes/monorepo-samakaka_sdk-ts/issues/new?template=wrong-data.yml) with the law or official page that shows the right value. Podes escrever em português.

For a security problem, follow [SECURITY.md](SECURITY.md) instead.

## What counts as a source

A law, a decree, a notice or another text published in the Diário da República, or a page of the authority itself, such as the BNA. News, blogs and Wikipedia help to find the source, but do not replace it. Without a source, a value does not change.

lex.ao and AngoLEX are fine to read a law and to link to it. What the data cites is the law.

## Setup

You need Node 24, pnpm and [gitleaks](https://github.com/gitleaks/gitleaks), which looks for secrets in each commit.

```sh
pnpm install
pnpm hooks
pnpm check
```

`pnpm check` runs lint, types and tests, the same as CI.

## Correct the data

The data is in JSON files, in `packages/data/src`:

| Folder                    | What it has                                   |
| ------------------------- | --------------------------------------------- |
| `administrative-division` | Provinces, municipalities and communes        |
| `banks`                   | Banks and their IBAN codes                    |
| `documents`               | Formats of the documents, and mobile prefixes |
| `holidays`                | Holidays, days off and the calendar by year   |
| `languages`               | Languages                                     |
| `money`                   | Banknotes and coins                           |
| `tax`                     | Income tax (IRT) table, VAT rates and regimes |
| `meta`                    | The sources that all the others cite, by `id` |

1. If the source is new, add it to `meta/sources.json` and to the table in [sources.md](packages/data/sources.md). A date or link that you could not find is `null`, never a guess.
2. Correct the value in its file, one item per line, as the others are. When a law changes a value from a certain day, keep the old item, close it in `validTo` and add a new one, because dates in the past still need the old value.
3. Put the `id` of the source in `sourceIds` at the top of the file, and in `legalBasis` where the item has it.
4. Update `updatedOn`, and `count` if the number of items changed.
5. Run `pnpm vectors:generate`, which rebuilds the test cases of the income tax and of the holidays.
6. Run `pnpm check`. The other expected values are written by hand, in the tests and in `packages/test-vectors/vectors`, so that nothing changes by accident. If a test fails because of your correction, update it in the same commit. A new source, for example, also goes into `get-sources.json`.
7. Add a line to the [changelog](CHANGELOG.md), under the version that is not released yet.

## Change the code

- Add a test that fails without your change.
- The package has no runtime dependencies, and should stay that way.
- Run `pnpm format` before the commit.
- The reasons behind the design are in [docs/decisions](docs/decisions). Open an issue before you change one of them.

To run the tests of one package, or one file:

```sh
pnpm --filter @samakaka-sdk/data test
pnpm --filter @samakaka-sdk/data test banks
```

Never use a real IBAN, identity card, tax number or passport in a test, an example or an issue. [The test vectors](packages/test-vectors/vectors) have invented ones.

## Commits

Messages are in English and follow [Conventional Commits](https://www.conventionalcommits.org), with what changed and not how:

```text
fix(data): use an allocated prefix in the mobile phone example
feat(sdk): add offline territory, holidays and tax helpers
```

- The types in use are `feat`, `fix`, `docs`, `test`, `perf`, `refactor`, `build`, `ci` and `chore`.
- The scope is the package: `data`, `validators`, `sdk`, `api` (the contract) or `vectors`.
- One subject per commit. A correction of the data and a change in the code are two.
- Add `!` before the colon when code that uses the package has to change.

Then open a pull request to `main`. CI has to be green.
