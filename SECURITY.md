# Security

## Report a problem

Do not write the details in a public issue.

- If the [Security tab](https://github.com/RafaelPilartes/monorepo-samakaka_sdk-ts/security) has the "Report a vulnerability" button, use it. Only you and the maintainer can read what you send.
- If the button is not there yet, [open an issue](https://github.com/RafaelPilartes/monorepo-samakaka_sdk-ts/issues/new) that only says you found a security problem and asks for a private contact.

In the private report, write in Portuguese or English, and say:

- which version of the package you use;
- what somebody could do with the problem;
- the shortest code or steps that show it.

Leave out real IBANs, identity cards and tax numbers. The [test vectors](packages/test-vectors/vectors) have invented ones that you can use.

## Which versions get fixes

The latest one. The fix comes out as a new version, and the [changelog](CHANGELOG.md) says which versions have the problem.

## What to report here

- Text that makes a validator hang or run code.
- Something in the published package that is not in this repository.
- A password, key or personal data in the code or in its history.

A wrong tax rate, or a validator that accepts a wrong number, is not a security problem. For those, [open an issue](https://github.com/RafaelPilartes/monorepo-samakaka_sdk-ts/issues/new/choose).
