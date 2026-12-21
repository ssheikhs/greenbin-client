# 03 · User Journeys

## Customer
```
Home → Request Waste Pickup ──(not logged in)──> /login?redirect=/dashboard/request-pickup
     → Register (name, email, phone, password) or Google → /dashboard
     → Request Pickup: [1 categories] → [2 kg + photo] → [3 address, area, date, slot] → [4 review] → Submit
     → Notification "Request submitted" → My Requests → details timeline
     → (Admin approves) "Request approved" → (Operator schedules) "Pickup scheduled"
     → (Operator collects) "Waste collected" → "Payment due"
     → Pay now → Stripe Checkout → /payment/success → server verifies with Stripe → PAID
     → (Operator processes) "Recycling completed" → recycling summary on request page
```

## Operator
```
Login → /operator/dashboard → Assigned requests → open request
     → Confirm schedule (date + slot) → SCHEDULED
     → After pickup: enter actual kg per category (+ proof, notes) → COLLECTED (fee calculated on server)
     → Confirm final fee → AWAITING_PAYMENT
     → When PAID: Sorting & Recycling → recyclable + non-recyclable = collected, pick center → PROCESSED
     → All categories processed → Mark completed → COMPLETED
```

## Admin
```
Login → /admin/dashboard (stats, charts)
     → Categories / Areas / Recycling centers: create, edit, activate/deactivate, delete if unused
     → Operators: create (temporary password), view stats, deactivate
     → Requests: filter REQUESTED → open → Approve & assign operator → APPROVED
                 or Reject with reason → REJECTED; Reassign/Cancel before collection
     → Payments: search & view every transaction
```

## Status machine
```
REQUESTED ─approve─> APPROVED ─schedule─> SCHEDULED ─collect─> COLLECTED ─confirm fee─> AWAITING_PAYMENT ─stripe verified─> PAID ─all processed─> COMPLETED
    │                    │                     │
    └──reject / cancel───┴─────────────────────┘──> REJECTED / CANCELLED
Payment status (separate field): UNPAID → PENDING (checkout open) → PAID | FAILED (retry allowed)
```
