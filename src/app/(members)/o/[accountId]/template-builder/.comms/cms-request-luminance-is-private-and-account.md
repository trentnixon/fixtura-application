# CMS request: luminance catalog — `isPrivate` and owning account

**From:** Fixtura App (template builder)  
**To:** CMS / Strapi (template catalog)  
**Date:** 2026-10-20  
**Status:** Requested  
**Related:** `GET /api/template-categories/all-template-options` (app BFF `GET /api/accounts/:accountId/all-template-options`)

---

## Summary

Template builder (`/o/[accountId]/template-builder`) loads luminance plates from `data.luminances[]`. Each item today is only `id`, `name`, and `image`.

We need each luminance item to also say whether it is private, and which client account owns it, so the picker can show public plates to everyone and private plates only to the owning account.

---

## Endpoint

| Property        | Value                                                 |
| --------------- | ----------------------------------------------------- |
| **Method**      | `GET`                                                 |
| **Strapi path** | `/api/template-categories/all-template-options`       |
| **Query**       | `accountId` (required), `templateOptionId` (optional) |
| **Auth**        | `Authorization: Bearer <jwt>`                         |

No new route. Add fields on the existing luminance DTO. The app BFF forwards the JSON as-is.

Apply the same fields in both places that return a luminance:

- `data.luminances[]`
- `data.currentSelection.templateLuminance` (when present)

---

## Current item

```json
{
  "id": 7,
  "name": "Shared plate",
  "image": {
    "id": 90,
    "url": "https://assets.example/plate.png",
    "width": 1920,
    "height": 1080,
    "mime": "image/png",
    "alternativeText": null
  }
}
```

## Requested item

Add `isPrivate` and the related client account’s `documentId`.

```json
{
  "id": 7,
  "name": "Club plate",
  "isPrivate": true,
  "acc_client_account": {
    "documentId": "abc123documentid"
  },
  "image": {
    "id": 90,
    "url": "https://assets.example/plate.png",
    "width": 1920,
    "height": 1080,
    "mime": "image/png",
    "alternativeText": null
  }
}
```

| Field                | Type                             | When                                                                                                        |
| -------------------- | -------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| `isPrivate`          | `boolean`                        | Always. `false` for shared plates. `true` for an account-owned plate.                                       |
| `acc_client_account` | `{ documentId: string } \| null` | `null` when `isPrivate` is `false`. When `isPrivate` is `true`, the owning `acc_client_account.documentId`. |

Keep the existing `id`, `name`, and `image` fields unchanged.

---

## Filtering

Do not return another account’s private plates in this payload.

- Include every published plate with `isPrivate: false`.
- Include a published plate with `isPrivate: true` only when `acc_client_account` is the account in the `accountId` query.
- Omit private plates owned by any other account.

`documentId` is still required on the private rows that are returned, so the app can confirm the match.

---

## Please confirm

1. Field names are exactly `isPrivate` and `acc_client_account.documentId`.
2. Public plates send `isPrivate: false` and `acc_client_account: null`.
3. Private plates for the requested account send `isPrivate: true` and a string `documentId`.
4. Other accounts’ private plates are omitted, not returned with a flag.
5. `currentSelection.templateLuminance` uses the same shape.
