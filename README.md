# monorepo-samakaka_sdk-ts

Samakaka SDK: open Angola data, offline validators and API client

## Structure

- `packages/data`: Versioned JSON and sources.md, the single source
- `packages/validators`: IBAN, NIF, phone, BI, passport (MRZ), driving licence
- `packages/sdk`: npm package `samakaka`: data, offline validators and API client
- `packages/test-vectors`: Shared test cases for the future Python and PHP packages
- `packages/config`: Shared ESLint, TypeScript and Prettier config

First run: `pnpm install`, then `pnpm hooks`. `pnpm check` runs lint, typecheck and tests.
