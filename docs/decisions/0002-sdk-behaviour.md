# 0002: How the offline functions report what they cannot answer

Date: 2026-12-22

## Decisions

- **Lookups give `null` or an empty list** when nothing matches: `getBank`, `getMunicipality`, `getVatRegime`.
- **Validators, `getHolidays` and `calculateIrtGroupA` never throw for invalid text.** They return error codes in the result. A validator only throws if its input is not a string.
- **Functions that return a plain boolean, number or date throw a `RangeError`** for an invalid date or unsupported year. Without it, `isHoliday('2018-12-25')` would answer `false`, which is wrong. The `onDate` argument follows the same rule.
- **A bridge is a day off, not a holiday.** `isHoliday` is `false` and `isBusinessDay` is `false`. The afternoons of 24 and 31 December still count as business days.
- **Only national, whole-day days off stop a business day.** An afternoon off or a day off in one province does not. `getHolidays` does not list them.
- **The MRZ has no century.** Expiry dates are read as 20xx. For births, the latest century before the expiry date is assumed, so someone aged about 95 or more may be read as born 100 years later.
- **`getParentChain` returns `{ province, municipality, commune }`**, with `null` below the level of the code.
- **The data tests keep their own holiday and IRT calculations.** They check the data without depending on the SDK.
- **`samakaka` bundles the private packages.** Their types are inlined too, so nothing published points to `@samakaka-sdk/*`.
