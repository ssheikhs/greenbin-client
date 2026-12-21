import { Badge } from "@/components/ui/badge"
import type { PaymentStatus, RequestStatus } from "@/lib/constants"
import { titleCase } from "@/lib/format"

type Variant = "default" | "secondary" | "destructive" | "success" | "warning" | "muted" | "info" | "violet"

const REQUEST_VARIANT: Record<RequestStatus, Variant> = {
  REQUESTED: "warning",
  APPROVED: "info",
  REJECTED: "destructive",
  SCHEDULED: "violet",
  COLLECTED: "secondary",
  AWAITING_PAYMENT: "warning",
  PAID: "info",
  COMPLETED: "success",
  CANCELLED: "muted",
}

const PAYMENT_VARIANT: Record<PaymentStatus | "CANCELLED", Variant> = {
  UNPAID: "muted",
  PENDING: "warning",
  PAID: "success",
  FAILED: "destructive",
  CANCELLED: "muted",
}

export function RequestStatusBadge({ status }: { status: RequestStatus }) {
  return <Badge variant={REQUEST_VARIANT[status] ?? "muted"}>{titleCase(status)}</Badge>
}

export function PaymentStatusBadge({ status }: { status: PaymentStatus | "CANCELLED" }) {
  return <Badge variant={PAYMENT_VARIANT[status] ?? "muted"}>{titleCase(status)}</Badge>
}

export function ActiveBadge({ active }: { active: boolean }) {
  return <Badge variant={active ? "success" : "muted"}>{active ? "Active" : "Inactive"}</Badge>
}
