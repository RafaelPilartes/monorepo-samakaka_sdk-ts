# API contract

[openapi.yaml](openapi.yaml) defines the public Samakaka API (`/v1`). It is written by hand and comes before the code: the API implements it and the SDK client follows it.

The API is not online yet. The reasons behind these choices are in [ADR 0003](../../docs/decisions/0003-api-contract.md).

## Responses

A success has `data` and `meta`. `meta` says when the data was last reviewed or read, and which sources back it.

```json
{
  "data": {
    "code": "AOCDA01",
    "name": "Cabinda",
    "slug": "cabinda",
    "seatMunicipalityCode": "AOCDA0101"
  },
  "meta": { "updatedOn": "2026-12-22", "sourceIds": ["lei-14-24", "lei-8-25"] }
}
```

- Money and rates are decimal strings. Dates are days in Angola (UTC+1).
- `null` means that the value does not exist or is not known. `aliases` is the only field that can be absent.
- Lists are complete, without pages. Series over time ask for `from` and `to`, at most 366 days apart.
- Every `GET` has an `ETag`. Send it back in `If-None-Match` to get an empty `304` if nothing changed.

## Errors

```json
{
  "error": {
    "code": "invalid_request",
    "message": null,
    "details": [{ "field": "onDate", "code": "invalid_format" }],
    "requestId": "req_01"
  }
}
```

| Status | `code`                | When                                                                    |
| ------ | --------------------- | ----------------------------------------------------------------------- |
| 400    | `invalid_request`     | A parameter or the body is not valid; `details` has one entry per field |
| 401    | `invalid_api_key`     | The key does not exist or was revoked                                   |
| 404    | `not_found`           | Nothing has that code                                                   |
| 404    | `unsupported_year`    | There is no holiday calendar for that year                              |
| 429    | `rate_limited`        | Too many requests in this minute                                        |
| 500    | `internal_error`      | Something failed on the server                                          |
| 503    | `service_unavailable` | The API is down for a short while                                       |

Decide by `code`. `message` is Portuguese text for the end user, and `null` when only the developer can fix the problem.

## Limits

Requests are counted per minute, by key or, without one, by IP address. A key is optional and only raises the limit: `Authorization: Bearer <key>`.

Responses carry `RateLimit-Limit`, `RateLimit-Remaining` and `RateLimit-Reset`. A `429` also has `Retry-After`, in seconds.

## Versions

The path has the major version. Within `/v1`:

- **Can be added at any time:** routes, optional parameters, response fields, enum values and error codes. Clients must ignore what they do not know.
- **Needs `/v2`:** removing or renaming a field, changing its type or meaning, making a parameter required, or removing an enum value.
- **Before a route is removed**, its responses carry the `Deprecation` and `Sunset` headers, the second with the date it stops working.

Operations marked `x-stability: draft` are outside these rules until the mark is removed.
