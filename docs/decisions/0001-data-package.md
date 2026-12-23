# 0001: How the data package stores and exposes its datasets

Date: 2026-12-22

## Decisions

- **The JSON files are the source of truth and are never reformatted.** Prettier ignores them, so a change in a data file is always a change in the data.
- **`@samakaka-sdk/data` has no build step.** It is private and exports its TypeScript source; the published `samakaka` package bundles it.
- **Types are asserted, values are tested.** TypeScript widens the literals of a JSON import to `string`, so `datasets.ts` casts each file to its type and `literal-values.test.ts` checks the values those casts assume.
- **Money and rates stay decimal strings.** Calculations use integers (`BigInt`), so no decimal library is needed.
- **A date can hold two entries.** On 2029-12-24 and 2029-12-31 the expected calendar lists both the bridge and the afternoon suspension. The whole-day entry comes first and is the one that prevails.
- **`days-off.json` holds days off granted by decree** and stays empty until one is added. Its `scope` is `national` or a province code.
- **A source has the kind of document it is**, and a test compares it with its title. `standard` is for what no Angolan authority issues, such as the ICAO document on passports.
