# 02 · Requirement Analysis — Users, Features, Scope

## Users
| Role | Created by | Home |
|------|-----------|------|
| Customer | Public registration (email/password or Google) — always `CUSTOMER` | `/dashboard` |
| Operator | Admin only (Admin → Operators → Create) | `/operator/dashboard` |
| Admin | Secure setup script `npm run create-admin` (server) | `/admin/dashboard` |

Users can never choose or change their own role. Role and status are `input: false` in Better Auth and are stripped by a database hook.

## Functional requirements
### Public
- FR-P1 Navbar: logo, Home, About Us, Services, Categories, Login/Register or Dashboard + profile dropdown (Profile, Logout).
- FR-P2 Home: hero, dynamic active categories, why choose us, how it works, recycling awareness, impact stats, FAQ/CTA.
- FR-P3 `/services` and `/waste-categories` read categories from MongoDB (no hard-coded data), details modal, Request Pickup.
- FR-P4 Footer with links, categories, contact, socials (X logo), Privacy, Terms, copyright.

### Customer
- FR-C1 Dashboard stats (total, pending, scheduled, completed, kg collected, amount paid) + recent + status chart.
- FR-C2 Multi-step request form: categories → estimated kg (+ optional note/photo) → pickup info → review → submit.
- FR-C3 My requests: search by number, filter by status, sort, pagination, details with timeline.
- FR-C4 Cancel while `REQUESTED | APPROVED | SCHEDULED`.
- FR-C5 Pay final fee with Stripe; retry after failure/cancel; payment history with details.
- FR-C6 Profile view/update (no email change). Notifications.

### Operator
- FR-O1 Dashboard stats + charts (collections per month, category distribution, recycled vs non-recycled).
- FR-O2 See only requests assigned to them.
- FR-O3 Confirm schedule → `SCHEDULED`; record actual weight per category (+ proof, notes) → `COLLECTED`.
- FR-O4 Server calculates final fee; operator confirms → `AWAITING_PAYMENT`. Operator can't edit prices or the amount.
- FR-O5 After payment record recyclable / non-recyclable kg (must equal collected kg) + optional center → `PROCESSED`; complete → `COMPLETED`.

### Admin
- FR-A1 Dashboard stats + charts (monthly requests, revenue, category distribution, recycled vs non-recycled, status distribution, area stats, recycling-center performance).
- FR-A2 Categories CRUD (delete only when unused, otherwise deactivate).
- FR-A3 Operators CRUD (create with temporary password, activate/deactivate, delete only when unused, view stats & requests).
- FR-A4 Service areas CRUD; recycling centers CRUD.
- FR-A5 Requests: search (number/customer), filter (status, payment, area, operator), approve + assign, reassign, reject with reason, cancel, delete only when no collection/payment.

### Cross-cutting
AI assistant (Gemini, streaming), in-app notifications (MongoDB), Cloudinary uploads (type + 2 MB check), validation on client **and** server (zod), loading skeletons, 404/500/401/403 pages, responsive layouts.

## Non-functional
- Security: JWT verified with JWKS on every private API; role & ownership checked from the DB; prices/fees never trusted from the client.
- Reliability: idempotent payment processing, unique indexes, atomic updates.
- Performance: paginated APIs (max 50 per page), aggregation pipelines with `$match` first, indexes on hot fields.
