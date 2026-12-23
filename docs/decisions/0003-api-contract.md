# 0003: The contract of the public API

Date: 2026-12-22

## Decisions

- **The contract is an OpenAPI 3.1 file written by hand**, in `packages/api-contract`. The API lives in another repository, so neither side can import the types of the other. The API is expected to compare the document it generates with this one.
- **The API serves data and does not validate documents or calculate taxes.** IBANs, identity cards and salaries stay on the device of whoever has them; the SDK does that work offline. Other languages get the same results from `packages/test-vectors`.
- **Items have the same fields as in the SDK.** Tests check every item of the datasets, and the results of the SDK functions, against the contract.
- **Units are found by code only.** A slug can repeat between parents, so names and slugs go through `/v1/territory/search`.
- **Errors have a stable `code`, and a Portuguese `message` only when the end user can act on it.** A message for developers would end up on somebody's screen.
- **No pages.** The longest list has a few hundred items, and series over time are limited by dates.
- **The contract does not say how many requests are allowed.** The headers do, so the numbers can change without a new version.
- **A stale source does not fail.** Live data keeps the last known values, with `isStale: true` in `meta`.
- **Exchange rates left the draft on 2026-12-23**, after the BNA, the BFA and the BAI were read. The real answers changed the first design:
  - Banks publish two rates, for transfers and for banknotes, so each rate has a `type`.
  - One institution can fail while the others work, so the address, the time of the reading and `isStale` are in each rate and not only in `meta`.
  - The BAI does not say the day of its rates. `date` is the day of the reading, and the contract says so.
  - Institutions are a closed list, because each one needs a reader of its own. New ones can be added within `/v1`.
- **Indicators left the draft on 2026-12-23**, after the BNA rate and the LUIBOR were read. What changed:
  - The LUIBOR has a value for each day, and the BNA rate only changes with a decision, so there are two more frequencies and `period` can be a day.
  - Each value has the address and the time of the reading, like the exchange rates. `sourceIds` is gone, because these are not in the list of legal sources.
  - The list gives the latest value of each one, so that showing them takes one request.
  - The BNA does not say the day of these values. `period` is the day on which it last changed them in its page, and the contract says so.
- **Securities are a draft.** Their shape was designed without reading the real source, and has to be confirmed when the job that reads it exists.
- **Correction reports have no contact field**, so no personal data is collected. Unknown fields are refused, or somebody could send one by mistake. The evidence is a web address, because reviewers open it.
- **The SDK client covers the stable operations only and is not exported yet.** It would point at an API that does not exist. It makes no automatic retries: `retryAfterSeconds` lets the caller decide.
