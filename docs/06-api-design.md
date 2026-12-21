# 06 · API Endpoint Design (`/api/v1`)

Auth: `Authorization: Bearer <Better Auth JWT>`. Response: `{ success, message, data, meta? }`, errors `{ success:false, message, details? }`.
List endpoints accept `page, limit (≤50), search, sortBy, sortOrder` and filters.

| Method | Path | Role | Notes |
|---|---|---|---|
| GET | /health | public | |
| GET | /categories | public | active only |
| GET | /categories/:id | public | active only |
| GET | /categories/admin/all | ADMIN | search, status, paging, usageCount |
| POST / PATCH / DELETE | /categories(/:id) | ADMIN | delete blocked if used |
| GET | /areas | public | active |
| GET | /areas/admin/all · POST · PATCH · DELETE | ADMIN | |
| GET | /recycling-centers | public | active |
| GET | /recycling-centers/admin/all · POST · PATCH · DELETE | ADMIN | |
| GET / PATCH | /users/me | any | profile (no role/email) |
| POST | /requests | CUSTOMER | prices read from DB |
| GET | /requests/my | CUSTOMER | search, status, sort |
| GET | /requests/assigned | OPERATOR | own assignments only |
| GET | /requests | ADMIN | search number/customer, status, paymentStatus, area, operator |
| GET | /requests/:id | owner / assigned operator / ADMIN | |
| PATCH | /requests/:id/cancel | CUSTOMER(own) / ADMIN | REQUESTED/APPROVED/SCHEDULED |
| PATCH | /requests/:id/approve | ADMIN | `{operatorId}` — also reassign |
| PATCH | /requests/:id/reject | ADMIN | `{reason}` |
| DELETE | /requests/:id | ADMIN | only without collection/payment |
| PATCH | /requests/:id/schedule | OPERATOR | `{date, timeSlot}` → SCHEDULED |
| PATCH | /requests/:id/collect | OPERATOR | `{items[{itemId, actualWeight}], notes, proofImage}` → COLLECTED, fee calculated |
| PATCH | /requests/:id/confirm-fee | OPERATOR | → AWAITING_PAYMENT |
| PATCH | /requests/:id/items/:itemId/recycling | OPERATOR | recyclable + non = actual |
| PATCH | /requests/:id/complete | OPERATOR | all PROCESSED → COMPLETED |
| POST | /payments/checkout | CUSTOMER | Stripe Checkout session |
| POST | /payments/verify | CUSTOMER | `{sessionId}` → server retrieves session from Stripe |
| POST | /payments/cancel | CUSTOMER | marks FAILED, allows retry |
| POST | /payments/webhook | Stripe | raw body + signature |
| GET | /payments/my · /payments · /payments/:id | CUSTOMER / ADMIN | |
| GET | /notifications | any | `meta.unread` |
| PATCH | /notifications/:id/read · /read-all | any | |
| GET | /admin/operators(/:id) · POST · PATCH · PATCH /:id/status · DELETE | ADMIN | |
| GET | /stats/public · /customer · /operator · /admin | role | aggregation |
| POST | /ai/chat | public (rate limited) | streams text |
| POST | /ai/suggest-category | public (rate limited) | JSON suggestions |
| POST | /uploads/image?folder= | any logged in | multipart `image`, jpg/png/webp ≤2 MB |
