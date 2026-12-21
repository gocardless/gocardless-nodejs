<!-- This file is generated, please add to it using `knope document-change` in the client-library-templates repo -->
# Changelog

## 11.13.0 (2026-12-21)

### Features

#### Add `pending_migration` mandate status

Mandates migrated to GoCardless now have the status `pending_migration` while they wait for submission. You can filter for them with `GET /mandates?status=pending_migration`.

## 11.12.0 (2026-12-18)

### Features

- Add `payment_held_for_screening` and `refund_held_for_screening` scenario simulators for testing the payer date of birth request flow in the sandbox

## 11.11.0 (2026-12-16)

### Features

- add mandate_reference to mandate import entries

## 11.10.2 (2026-12-15)

### Fixes

- Clarify which schemes support custom payment references, and that extra `redirect_uri` query parameters on bank authorisations are internal

## 11.10.1 (2026-12-09)

### Fixes

#### Fix the webhook example in the README

The example imported `webhooks` from the package root, which does not export it. It now imports
from `gocardless-nodejs/webhooks`, gives the handler the raw request body, and no longer falls
through to `throw` after responding with 498.

#### Treat a missing or non-ASCII Webhook-Signature header as an invalid signature

Verifying a webhook whose `Webhook-Signature` header was missing (or, in Python, contained
non-ASCII characters) previously raised a `TypeError`, `ArgumentError` or `NullPointerException`
rather than the library's invalid signature error, so handlers that only catch the
invalid signature error returned a 500 instead of 498. These cases are now reported as an
invalid signature.

In Ruby, `signature_header` may now be `nil`: `.signature_valid?` returns `false` and `.parse`
raises `InvalidSignatureError`.

#### Reject an empty webhook secret when verifying webhook signatures

Previously, verifying a webhook with an empty secret (for example because the environment
variable holding it was set but empty) computed the HMAC with an empty key, which anyone
can do, so a forged webhook would be accepted. An empty secret is now rejected with an error.

## 11.10.0 (2026-12-04)

### Features

- Add `POST /customers/{id}/date_of_birth` to submit a customer's date of birth in response to a `request_for_information_required` event

## 11.9.1 (2026-12-04)

### Fixes

- Correct Payer Name Verification wording for Collect bank account details and Bank Details Lookups, and document sandbox behaviour

## 11.9.0 (2026-11-18)

### Features

- Add `Bacs` in the Outbound Payment scheme enum

## 11.8.0 (2026-11-17)

### Features

- Add `mandate_cancelled` scenario simulator for ACH, Autogiro, Bacs, BECS, Betalingsservice, PAD and SEPA mandates

## 11.7.0 (2026-11-11)

### Features

#### Add `resources.mandate` to billing requests

Billing requests now include the created mandate's `id` and `reference` in `resources.mandate` once the mandate request has been fulfilled. Before then, `resources.mandate` is not present.

This means you no longer need a follow-up `GET /mandates/{id}` just to read the mandate reference, for example after calling `POST /billing_requests/create_with_actions` with auto-fulfilment.

This is backward compatible - existing integrations are unaffected.

## 11.6.0 (2026-11-10)

### Features

- Add `mandate_submitted` scenario simulator for Bacs, Autogiro and Betalingsservice mandates, and allow `mandate_activated` to run on `submitted` mandates

## 11.5.0 (2026-11-05)

### Features

#### Add `status` field to institutions

The `status` of an institution (`enabled`, `disabled` or `temporarily_disabled`) is now documented on the institution resource and exposed in the client libraries. The API already returned this field, so integrations calling the API directly are unaffected.

## 11.4.1 (2026-11-03)

### Fixes

- Document that `currency` must be `EUR` to use a GB IBAN for SEPA Core when creating a customer bank account

## 11.4.0 (2026-10-29)

### Features

#### Add account_information_request to billing_request

Add `account_information_request` field on billing requests, in both create and
response, and the `links.account_information_request` ID.

## 11.3.1 (2026-10-29)

### Fixes

- Update documentation links for new docs site

## 11.3.0 (2026-10-28)

### Features

#### Use Billing Requests instead of Redirect Flows and Payer Authorisations

Redirect Flows and Payer Authorisations are legacy APIs and cannot be used by new integrators. If you use `client.redirectFlows` and `client.payerAuthorisations`, migrate to [Billing Requests](https://developer.gocardless.com/api-reference/#billing-requests), which cover the same flows (and more) through a single API. The [integration planner](https://docs.gocardless.com/docs/collect-payments/integration-planner) is a good place to start.

The legacy methods are now marked as deprecated with JSDoc `@deprecated` tags. Behaviour is unchanged. Editors and linters that honour `@deprecated` will flag these methods.

## 11.2.0 (2026-10-27)

### Features

#### Add `include` parameter to payments

Includes linked resources in the response. Use `customer` to embed customer details, or `mandate` to embed mandate details.

### Fixes

#### Correct `day_of_month` documentation for subscriptions and plans

For subscriptions and plans, values `1`-`31` or `-1` are accepted, not just `1`-`28`.

`1`-`28` applies to payout intervals, creditors and mandate caps.

## 11.1.1 (2026-10-26)

### Fixes

#### Percent-encode query parameter values in GET requests

`Api.formatQueryParameters()` serialised GET parameters with `qs.stringify(..., { encode: false })` and the result was then re-parsed by `URLSearchParams`. Because values were not encoded, a literal `&` in a value started a new query parameter (so a caller-supplied filter could append parameters such as `limit` or extra filters), `+` was read as a space and `%XX` sequences were decoded, silently changing the value that was sent.

Keys and values are now percent-encoded before parsing, so every value is sent exactly as given. Arrays and nested parameters are unchanged on the wire.

## 11.1.0 (2026-10-26)

### Features

#### Add a `timeout` client option, with a 60 second default

`GoCardlessClient` now accepts a `timeout` option, in milliseconds, that aborts a request with a `TimeoutError` if no response completes in time. Pass an object such as `{ connect: 1000, response: 5000 }` to set limits for individual phases of the request, or `0` to disable the timeout.

```js
const client = new GoCardlessClient(token, Environments.Live, { timeout: 10000 });
```

Previously requests had no timeout, so a stalled connection could hang forever. Requests now time out after 60 seconds by default. If you rely on requests taking longer than that, set a larger `timeout` or pass `0`.

Note that `GET` requests that time out are retried by the underlying HTTP client, so the total time before an error is raised can exceed `timeout`.

## 11.0.0 (2026-10-13)

### Breaking Changes

#### Drop support for node < 22

Upgrade `got` to v16, which requires at least node 22.

## 10.14.0 (2026-10-13)

### Features

#### Expose `statusCode` and `headers` on `ApiError`

`ApiError` (and its subclasses) now have `statusCode` and `headers` properties, matching `MalformedResponseError`.

### Fixes

#### Improve error readability and grouping in error trackers

Errors now have a `name` matching their class, for example `RateLimitError` or `MalformedResponseError`, where previously every error reported `name` as `"Error"`. Loggers and error trackers typically use `name` to identify the error type, so this should help with error readability and grouping.

Stack traces have also been cleaned up, removing the error constructor lines and starting with the class name too.

## 10.13.0 (2026-10-12)

### Features

#### Add `include` parameter to mandates

Includes linked resources in the response. Use `customer` to embed customer details, or `bank_account` to embed bank account details.

## 10.12.2 (2026-10-07)

### Fixes

- Remove unused definitions from schema

## 10.12.1 (2026-10-06)

### Fixes

#### Fix Institutions include_disabled request param to a string enum

This field is only used in request parameters on GET requests. Parameters on
GET requests are querystrings and can only ever be strings.

Therefore any attempt was rejected with "One of your parameters was incorrectly
typed" - "\"true\" is not a boolean.".

This string enum "true" or "false" is our general pattern for parameters like this.

## 10.12.0 (2026-10-06)

### Features

#### Add previously undocumented fields to billing_request

Add `payment_request.retry_if_possible` - On failure, automatically retry payments using intelligent retries.
Add `actions.available_country_codes` - list of currencies the current mandate supports

## 10.11.0 (2026-10-06)

### Features

- Updates the public institutions API to allow merchants to provide the include_disabled query param and see institution status per feature

## 10.10.1 (2026-10-06)

### Fixes

#### Document `required` fields on several API resource responses

Several resource response schemas were missing `required` field lists,
even though the fields are always present in the actual response.
Added accurate `required` arrays (and fixed a few hardcoded docs
examples that predated them) for: `payment`, `bank_details_lookup`,
`billing_request_template`, `currency_exchange_rate`, `mandate_import`,
`mandate_import_entry`, `negative_balance_limit`, `payer_authorisation`,
`payout`, `payout_item`, `refund`, `scenario_simulator`,
`scheme_identifier`, `tax_rate`, `verification_detail` and `logo`.

This is a documentation-only change; API behaviour is unchanged.

## 10.10.0 (2026-10-06)

### Features

#### Reject URL parameters that could change which endpoint is addressed

A URL parameter is a single path segment — a resource identity — but the escaping
applied to one varied by language, and in Go, Node, PHP and .NET there was none at
all. A value carrying path syntax could move a request to an endpoint the caller
never asked for: `find("../mandates")` reached the mandates collection, and
`find("?limit=500")` injected a query parameter.

Escaping alone cannot fix this, because `.` and `..` are dot segments that a path
resolver strips whether or not they are encoded, and an empty value addresses the
collection rather than one resource. Values that could change which endpoint is
addressed are therefore rejected rather than escaped: `/`, `?`, `#`, control
characters, `.`, `..` and the empty string now raise an error instead of producing a
request that quietly 404s. Everything else is escaped as before.

No valid GoCardless resource identity contains any of these characters, so correct
code is unaffected. Ruby and Java previously encoded `/` as `%2F` and sent the
request; they now raise.

## 10.9.0 (2026-10-05)

### Features

- Fixed postal_code and country_code fields on Scheme Identifiers to correctly allow null values.

## 10.8.0 (2026-10-02)

### Features

- Fixed response_body_truncated, response_headers_content_truncated, and response_headers_count_truncated fields on Webhooks to correctly allow null values.

## 10.7.0 (2026-10-02)

### Features

- Fixed the email field in merchant_contact_details on Billing Request Flows to correctly allow null values.

## 10.6.1 (2026-10-02)

### Fixes

- Fixed the url field on Bank Authorisations to correctly allow null values.

## 10.6.0 (2026-10-01)

### Features

- Made account_number_ending nullable across all resources that reference this shared definition

## 10.5.0 (2026-10-01)

### Features

- Added `language` and `phone_number` properties to prefilled_customer in Billing Request Flows.

## 10.4.0 (2026-10-01)

### Features

#### Fixes to mandate property definitions

* Add missing `consent_parameters` properties: `id`, `scheme`, `currency`, `fixed_amount_per_payment`
* Make `max_amount_per_period`, `max_payments_per_period` and `end_date` nullable
* Add missing `period_alignment` to `period_alignment` enum

### Fixes

#### Fix `GET /institutions` documentation incorrectly listing `status` and `autocompletes_collect_bank_account` fields

These fields are only returned by `GET /billing_requests/{identity}/institutions`, not by the top-level `GET /institutions` endpoint. This is a documentation-only fix; API behaviour is unchanged.

## 10.3.6 (2026-10-01)

### Fixes

#### Correct supported type list for /customer_notifications/{id}/actions/handle

Only `payment_created`, `mandate_created` and `subscription_created` are supported for now, but the enum implied it was more event types.

The enum is unchanged to avoid breaking consumers dependent on the ordering.

## 10.3.5 (2026-09-30)

### Fixes

- Add missing bank_name property to payer_authorisation bank_account schema

## 10.3.4 (2026-09-30)

### Fixes

- Fix nullable metadata reference in billing_request list response schema

## 10.3.3 (2026-09-30)

### Fixes

#### Refine types for billing_request amount fields

The API and client libraries accept string or integer for amount-type fields.
We only emit those same fields as integer.
However, the schema incorrectly specified string or integer for the response as well as the request.

## 10.3.2 (2026-09-30)

### Fixes

- Prune unused definitions from the schema

## 10.3.1 (2026-09-29)

### Fixes

- Add missing institution properties to billing_request schema

## 10.3.0 (2026-09-29)

### Features

#### Add `payer_name_verification_result` to bank details lookups

Bank details lookups now return a `payer_name_verification_result` field when an `account_holder_name` is supplied and a payer name verification check is performed. It can be `full`, `close`, `cannot_perform_verification` or `null`

## 10.2.0 (2026-09-25)

### Features

#### Add `interval` param to `GET /reporting/metrics` for aggregating results by day, week, or month

You can now pass `interval` (`daily`, `weekly`, or `monthly`) when fetching metrics to have values aggregated over that period, instead of only receiving a single value for the full `start_date`/`end_date` range.

## 10.1.3 (2026-09-23)

### Fixes

- Fix a bug where API request signing didn't work when a query parameter was added to the request.

## 10.1.2 (2026-09-22)

### Fixes

- Fix example values for a small number of fields to comply with the schema

## 10.1.1 (2026-09-22)

### Fixes

- Fix schema definition/component names to avoid losing types in openapi schema

## 10.1.0 (2026-09-17)

### Features

- Add "reference" to Create Bank Account Holder Verification

## 10.0.3 (2026-09-16)

### Fixes

- Clean up docs and use a shared definition of event `include` and `resource_type` enums

## 10.0.2 (2026-09-14)

### Fixes

#### Fix nullable field declarations and missing properties across multiple resources

Adds `null` to type declarations for fields that legitimately return nil across redirect_flows, webhooks, scheme_identifiers, customer_bank_accounts, outbound_payments, and billing_request_with_actions. Also adds the missing `period_alignment` property to mandate consent_parameters.

## 10.0.1 (2026-09-14)

### Fixes

#### Add missing enum values to schema definitions

Adds `sepa_credit_transfer` and `sepa_instant_credit_transfer` to the complete scheme enum, adds hosted payment flow sources to the event source/type enum, and makes `creditor_type` nullable for legacy creditors.

## 10.0.0 (2026-09-14)

### Breaking Changes

#### Add typed nullable references for billing request template fields

`mandate_request_verify`, `mandate_currency`, and `payment_currency` on
`billing_request_template` are now generated as typed nullable fields instead
of untyped objects. For example, `mandate_request_verify` is now typed as
`MandateRequestVerify` (or the language equivalent) rather than a generic
object type.

This is a breaking change — code that accesses these fields using untyped
patterns (e.g. casting from `Object` in Java) will need to be updated to
use the new typed accessors.

## 9.1.0 (2026-09-11)

### Features

#### Use specific sub-endpoints URLs for create /instalment_schedules: with_schedule and with_dates

The two variants for creating an instalment_schedule were surfaced as separate functions. However, they both went to the same URL and endpoint on the backend.

This created some bugs in generating our openapi schema and therefore our API reference documentation.

Therefore, we've added specific URLs for each endpoint aliased to the original one: `POST /instalment_schedules/with_dates` or `POST /instalment_schedules/with_schedule`.

The existing POST /instalment_schedules endpoint is unchanged and will remain available for the foreseeable future.

Client libraries will now use the specific endpoint matching the method - if you are stubbing the HTTP call you may need to update those stubs.

## 9.0.2 (2026-09-09)

### Fixes

- Add remember_me to ui_components bootstrap endpoint

## 9.0.1 (2026-09-08)

### Fixes

#### Remove incorrect Pro/Enterprise restriction from mandate and customer bank account endpoints

The "Create a mandate", "Reinstate a mandate", and "Create a customer bank account" endpoints incorrectly stated they were restricted to GoCardless Pro and Enterprise accounts. Custom payment pages are available to any merchant — they are not package-restricted.

## 9.0.0 (2026-09-07)

### Breaking Changes

#### Correct amount field types from `string` to `integer`

Where fields such as `amount`, `deducted_fees` or pagination `limit` are returned by the API, they are as integers.

However, for backwards compatibility and convenience, our API accepts either number or strings in _requests_.

We incorrectly used `string` as the only type for those fields in both requests and responses in this client library.

We now only specify them as `integer` so that they are correct for responses and still work for requests.

We might add support for `string` _or_ `integer` in the request bodies for these fields at a later date.

## 8.7.3 (2026-09-07)

### Fixes

- Update code samples to match change to integer types for amounts etc

## 8.7.2 (2026-09-04)

### Fixes

#### Define common titles for common types

The intention is to make it possible to define common types in generated code.
Instead of ~37 different currency enum types which are all equivalent, we could have one.

## 8.7.1 (2026-09-02)

### Fixes

- Fix typo in Mandate next_possible_standard_ach_charge_date description

## 8.7.0 (2026-09-01)

### Features

#### Add `app_connected_organisations` export type

Exports can now be created with `resource_type: app_connected_organisations`, allowing connected merchant details to be exported.

## 8.6.4 (2026-08-27)

### Fixes

- Fix typo in subscription status description

## 8.6.3 (2026-08-13)

### Fixes

- Fix typo in mandate_import_entry status description

## 8.6.2 (2026-08-13)

### Fixes

- Fix typo in mandate_import_entry status description

## 8.6.1 (2026-08-13)

### Fixes

- Fix typo in mandate_import_entry status description

## 8.6.0 (2026-08-11)

### Features

- Add app_fee to Payment
- Add PaymentAccountTransactions to ExportExportType

## 8.5.0

Start of changelog tracking with Knope. See [GitHub releases](https://github.com/gocardless/gocardless-nodejs/releases) for the history of earlier versions.
