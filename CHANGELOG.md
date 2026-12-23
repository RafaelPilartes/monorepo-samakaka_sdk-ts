# Changelog

All notable changes to the `samakaka` package. Versions follow [Semantic Versioning](https://semver.org). New values from a new law come out as a minor version.

## 0.2.0 (unreleased)

### Changed

- Sources: the kind of a source now says what it is. The Constitution is a `constitution` and Resolution 3/87 is a `resolution`, and both used to be a `law`. `bna-notice` is now `notice`.

## 0.1.0 (unreleased)

### Added

- Territory: provinces, municipalities and communes, with search and parent lookup.
- Holidays: national holidays and bridges from 2019, and business day calculations that count national days off once they are added.
- Taxes: income tax (IRT) for group A, VAT rates and VAT regimes.
- Validators for IBAN, NBA, NIF, BI, mobile phone numbers and passport MRZ, with error messages in Portuguese.
- Banks, languages, banknotes and coins, phone prefixes and the legal sources of the data.
