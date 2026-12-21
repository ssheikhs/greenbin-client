# 05 · Database Design (MongoDB, database `greenbin`)

## Collections
### `user` (Better Auth)
`_id, name, email (unique), emailVerified, image, role: CUSTOMER|OPERATOR|ADMIN, status: ACTIVE|INACTIVE, phone, address, city, createdAt, updatedAt`
Also Better Auth: `account` (credential/google, password hash), `session`, `verification`, `jwks`.

### `categories`
`name (unique), slug (unique), description, image, pricePerKg (≥1), examples[], isActive, timestamps` — index `{isActive, name}`.

### `areas`
`name, city, description, isActive, timestamps` — unique `{name, city}`.

### `recyclingcenters`
`name (unique), address, city, phone, acceptedCategories[ObjectId→categories], isActive, timestamps`

### `collectionrequests`
```
requestNumber (unique, GB-YYMMDD-XXXX)
customer  { id, name, email, phone }            ← snapshot
operator  { id, name, email, phone } | null     ← snapshot
items[] {
  category, categoryName, categoryImage, unitPrice   ← saved at booking time
  estimatedWeight, description, wasteImage
  actualWeight, lineTotal
  recyclableWeight, nonRecyclableWeight, recyclingCenter, recyclingCenterName,
  processingNotes, processingStatus: PENDING|PROCESSED, processedAt
}
pickup { address, area, areaName, city, preferredDate, preferredTimeSlot, instructions }
schedule { date, timeSlot }
collectionInfo { collectedAt, notes, proofImage }
estimatedFee, finalFee
status: REQUESTED|APPROVED|REJECTED|SCHEDULED|COLLECTED|AWAITING_PAYMENT|PAID|COMPLETED|CANCELLED
paymentStatus: UNPAID|PENDING|PAID|FAILED
paidAt, transactionId, rejectionReason, cancellationReason, approvedAt, completedAt
timeline[] { status, note, by, at }
```
Indexes: `{customer.id, createdAt}`, `{operator.id, status}`, `{status, paymentStatus, createdAt}`.

Snapshots (names, prices) mean editing or deactivating a category never changes an existing request.

### `payments`
`request, requestNumber, customer, customerName, customerEmail, amount, currency, provider (STRIPE), method, sessionId (unique), transactionId, status: PENDING|PAID|FAILED|CANCELLED, paidAt, failureReason`
- unique partial index on `transactionId` (string) → one Stripe payment intent is saved once
- unique partial index `{request}` where `status = PAID` → a request can never have two successful payments

### `notifications`
`user, type, title, message, link, isRead, timestamps` — index `{user, isRead, createdAt}`.

## Relationships
```
user 1─* collectionrequests (customer.id / operator.id)
collectionrequests *─* categories (items.category)
collectionrequests *─1 areas (pickup.area)
collectionrequests 1─* payments
items *─1 recyclingcenters
user 1─* notifications
```
