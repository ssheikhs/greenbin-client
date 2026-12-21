export const ROLES = ["CUSTOMER", "OPERATOR", "ADMIN"] as const
export type Role = (typeof ROLES)[number]

// where each role lands after login and where the "Dashboard" link points
export const ROLE_HOME: Record<Role, string> = {
  CUSTOMER: "/dashboard",
  OPERATOR: "/operator/dashboard",
  ADMIN: "/admin/dashboard",
}

export const roleHome = (role?: string | null) =>
  ROLE_HOME[(role as Role) ?? "CUSTOMER"] ?? ROLE_HOME.CUSTOMER

export const ROLE_LABEL: Record<Role, string> = {
  CUSTOMER: "Customer",
  OPERATOR: "Operator",
  ADMIN: "Admin",
}

// min 6 chars with an uppercase letter, a lowercase letter and a number
export const PASSWORD_RULE = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{6,}$/
export const PASSWORD_HINT =
  "At least 6 characters with an uppercase letter, a lowercase letter and a number"
export const PHONE_RULE = /^\+?[0-9\s-]{10,16}$/

export const REQUEST_STATUS = [
  "REQUESTED",
  "APPROVED",
  "REJECTED",
  "SCHEDULED",
  "COLLECTED",
  "AWAITING_PAYMENT",
  "PAID",
  "COMPLETED",
  "CANCELLED",
] as const
export type RequestStatus = (typeof REQUEST_STATUS)[number]

export const PAYMENT_STATUS = ["UNPAID", "PENDING", "PAID", "FAILED"] as const
export type PaymentStatus = (typeof PAYMENT_STATUS)[number]

// the normal path a request moves through (used by the timeline)
export const STATUS_FLOW: RequestStatus[] = [
  "REQUESTED",
  "APPROVED",
  "SCHEDULED",
  "COLLECTED",
  "AWAITING_PAYMENT",
  "PAID",
  "COMPLETED",
]

export const CANCELLABLE: RequestStatus[] = ["REQUESTED", "APPROVED", "SCHEDULED"]

export const TIME_SLOTS = [
  "08:00 AM - 10:00 AM",
  "10:00 AM - 12:00 PM",
  "12:00 PM - 02:00 PM",
  "02:00 PM - 04:00 PM",
  "04:00 PM - 06:00 PM",
] as const

export const CURRENCY = "BDT"

export const MAX_IMAGE_SIZE = 2 * 1024 * 1024
export const IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"]

export const SITE = {
  name: "GreenBin",
  tagline: "Smart waste collection & recycling",
  email: "support@greenbin.com",
  phone: "+880 1700-000000",
  address: "Chashara, Narayanganj, Bangladesh",
}
