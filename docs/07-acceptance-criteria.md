# 07 · API Review & Use-Case Acceptance Criteria

| ID | Use case | Acceptance criteria |
|----|----------|---------------------|
| AC-01 | Register | Name ≥2, valid unique email, valid phone, strong password; account role is always CUSTOMER even if `role` is sent; success toast + redirect to `/dashboard`. |
| AC-02 | Login | Email/password or Google; wrong password shows an error; INACTIVE account is blocked; user lands on their role home. |
| AC-03 | Route guard | Logged-out → `/login?redirect=…`; wrong role → `/access-denied`; API returns 401 without token, 403 for wrong role. |
| AC-04 | Create request | Only active categories/areas accepted; date not in past; unique categories; prices taken from DB; status REQUESTED, payment UNPAID; unique request number; admins notified. |
| AC-05 | Ownership | Customer can only read own requests/payments; operator only assigned requests (403 otherwise). |
| AC-06 | Cancel | Allowed only in REQUESTED/APPROVED/SCHEDULED; otherwise 400. |
| AC-07 | Approve/assign | Only ADMIN; only ACTIVE operator; status APPROVED; customer + operator notified; reassign resets schedule. |
| AC-08 | Reject | Reason ≥5 chars stored; status REJECTED; customer notified. |
| AC-09 | Schedule | Only assigned operator; from APPROVED/SCHEDULED; status SCHEDULED; customer notified. |
| AC-10 | Collect | Weight for every item (0–5000 kg), total > 0; final fee = Σ(actual × saved unit price) computed on server; status COLLECTED. |
| AC-11 | Confirm fee | Only from COLLECTED; status AWAITING_PAYMENT; payment status still UNPAID. |
| AC-12 | Pay | Checkout only for own AWAITING_PAYMENT request; old open sessions expired; success page calls verify; only Stripe `paid` + matching amount/currency/request becomes PAID; repeated verify/webhook is a no-op; failure/cancel → FAILED and retry works; never two PAID payments for one request. |
| AC-13 | Recycling | Only from PAID; recyclable + non-recyclable = actual (±0.01 kg); center must be active; item PROCESSED. |
| AC-14 | Complete | Only when every item is PROCESSED; status COMPLETED; customer + admins notified. |
| AC-15 | Category delete | Used category → 400 "deactivate instead"; inactive categories hidden from public + new requests. |
| AC-16 | Operator delete | Operator with requests can't be deleted; deactivation logs them out. |
| AC-17 | Dashboards | All numbers come from aggregation on real records, scoped by role. |
| AC-18 | AI | Key only on server; streaming answer; errors shown in UI; assistant never invents records or prices outside DB list. |
| AC-19 | Uploads | Only jpg/png/webp ≤2 MB (checked in browser, server action and API). |
