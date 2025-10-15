# [Nock Bug 2919](https://github.com/nock/nock/issues/2919)

Reproduce nock@^14.0.10 bug #2919.

## Prerequisites

Run `npm install`.

## Test Native Node.js APIs without Nock

Test that requests time out successfully using the native APIs without Nock. There is a test for `http.request` with the timeout option and another for `ClientRequest.setTimeout`.

Run `node native-timeout.test.js`.

## Test Native Node.js APIs with Nock

Test whether requests time out successfully using the native APIs with Nock. There is a test for `http.request` with the timeout option and another for `ClientRequest.setTimeout`.

Run `node nock-native-timeout.test.js`.

## Test Axios with Nock

Test whether a request times out successfully using Axios with Nock.

Run `node axios-timeout.test.js`.

## Stackblitz

nock@^14 does not function properly on StackBlitz.

[Edit on StackBlitz ⚡️](https://stackblitz.com/edit/stackblitz-starters-tmkbo7hh?file=index.js)