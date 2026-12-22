# monorepo-samakaka_sdk-ts

Samakaka SDK: open Angola data, offline validators and API client

## Structure

- `packages/data`: Versioned JSON and sources.md, the single source
- `packages/validators`: IBAN, NBA, NIF, BI, mobile phone and passport (MRZ)
- `packages/sdk`: npm package `samakaka`: data, offline validators and API client
- `packages/test-vectors`: Shared test cases for the future Python and PHP packages. `pnpm vectors:generate` rebuilds the ones that come from the data
- `packages/config`: Shared ESLint, TypeScript and Prettier config

First run: `pnpm install`, then `pnpm hooks`. `pnpm check` runs lint, typecheck and tests.
