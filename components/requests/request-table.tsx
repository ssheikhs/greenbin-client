import Link from "next/link"
import { Eye } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { PaymentStatusBadge, RequestStatusBadge } from "@/components/shared/status-badge"
import { formatDate, formatKg, formatMoney } from "@/lib/format"
import type { CollectionRequest } from "@/lib/types"

type Variant = "customer" | "operator" | "admin"

const totalEstimated = (r: CollectionRequest) => r.items.reduce((s, i) => s + i.estimatedWeight, 0)

export function RequestTable({
  requests,
  variant,
  basePath,
}: {
  requests: CollectionRequest[]
  variant: Variant
  basePath: string
}) {
  return (
    <div className="overflow-hidden rounded-2xl border bg-card shadow-sm">
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/50">
              <TableHead>Request</TableHead>
              {variant !== "customer" && <TableHead>Customer</TableHead>}
              <TableHead>Categories</TableHead>
              {variant !== "admin" && <TableHead>Pickup</TableHead>}
              {variant === "admin" && <TableHead>Operator</TableHead>}
              <TableHead>Pickup date</TableHead>
              <TableHead>{variant === "operator" ? "Est. weight" : "Fee"}</TableHead>
              <TableHead>Status</TableHead>
              {variant !== "operator" && <TableHead>Payment</TableHead>}
              <TableHead className="text-right">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {requests.map((r) => (
              <TableRow key={r._id}>
                <TableCell>
                  <p className="font-semibold">{r.requestNumber}</p>
                  <p className="text-xs text-muted-foreground">{formatDate(r.createdAt)}</p>
                </TableCell>
                {variant !== "customer" && (
                  <TableCell>
                    <p className="font-medium">{r.customer.name}</p>
                    <p className="text-xs text-muted-foreground">{r.customer.phone || r.customer.email}</p>
                  </TableCell>
                )}
                <TableCell className="max-w-48">
                  <p className="truncate text-sm">{r.items.map((i) => i.categoryName).join(", ")}</p>
                </TableCell>
                {variant !== "admin" && (
                  <TableCell className="max-w-52">
                    <p className="truncate text-sm">{r.pickup.address}</p>
                    <p className="text-xs text-muted-foreground">
                      {r.pickup.areaName}, {r.pickup.city}
                    </p>
                  </TableCell>
                )}
                {variant === "admin" && (
                  <TableCell className="text-sm">{r.operator?.name ?? <span className="text-muted-foreground">Not assigned</span>}</TableCell>
                )}
                <TableCell className="text-sm whitespace-nowrap">
                  {formatDate(r.schedule?.date ?? r.pickup.preferredDate)}
                  <p className="text-xs text-muted-foreground">{r.schedule?.timeSlot || r.pickup.preferredTimeSlot}</p>
                </TableCell>
                <TableCell className="text-sm font-semibold whitespace-nowrap">
                  {variant === "operator" ? formatKg(totalEstimated(r)) : formatMoney(r.finalFee ?? r.estimatedFee)}
                  {variant !== "operator" && r.finalFee === null && (
                    <p className="text-xs font-normal text-muted-foreground">estimated</p>
                  )}
                </TableCell>
                <TableCell>
                  <RequestStatusBadge status={r.status} />
                </TableCell>
                {variant !== "operator" && (
                  <TableCell>
                    <PaymentStatusBadge status={r.paymentStatus} />
                  </TableCell>
                )}
                <TableCell className="text-right">
                  <Button asChild size="sm" variant="outline">
                    <Link href={`${basePath}/${r._id}`}>
                      <Eye /> View
                    </Link>
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
