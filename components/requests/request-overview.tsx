import { CalendarClock, ClipboardList, MapPin, Recycle, Truck, UserRound } from "lucide-react"
import { Table, TableBody, TableCell, TableFooter, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Panel } from "@/components/dashboard/stat-card"
import { SafeImage } from "@/components/shared/safe-image"
import { PaymentStatusBadge, RequestStatusBadge } from "@/components/shared/status-badge"
import { StatusTimeline } from "@/components/requests/status-timeline"
import { formatDate, formatDateTime, formatKg, formatMoney } from "@/lib/format"
import type { CollectionRequest } from "@/lib/types"

const sum = (values: (number | null)[]) => Math.round(values.reduce<number>((s, v) => s + (v ?? 0), 0) * 100) / 100

function Info({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div>
      <dt className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">{label}</dt>
      <dd className="mt-0.5 text-sm font-medium">{value || "—"}</dd>
    </div>
  )
}

export function RequestHeader({ request, actions }: { request: CollectionRequest; actions?: React.ReactNode }) {
  return (
    <div className="mb-6 flex flex-col gap-4 rounded-2xl border bg-card p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p className="text-sm text-muted-foreground">Request number</p>
        <h1 className="text-2xl font-extrabold sm:text-3xl">{request.requestNumber}</h1>
        <div className="mt-2 flex flex-wrap items-center gap-2">
          <RequestStatusBadge status={request.status} />
          <PaymentStatusBadge status={request.paymentStatus} />
          <span className="text-xs text-muted-foreground">Created {formatDateTime(request.createdAt)}</span>
        </div>
      </div>
      {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
    </div>
  )
}

export function RequestOverview({
  request,
  showCustomer = true,
  showOperator = true,
}: {
  request: CollectionRequest
  showCustomer?: boolean
  showOperator?: boolean
}) {
  const collected = request.items.some((i) => i.actualWeight !== null)
  const processed = request.items.some((i) => i.processingStatus === "PROCESSED" && i.recyclableWeight !== null)

  return (
    <div className="grid gap-6 xl:grid-cols-3">
      <div className="space-y-6 xl:col-span-2">
        <Panel title="Progress" description="Where this request is right now">
          <StatusTimeline status={request.status} timeline={request.timeline} />
          {request.rejectionReason && (
            <p className="mt-4 rounded-xl border border-destructive/30 p-3 text-sm">
              <span className="font-semibold">Rejection reason:</span> {request.rejectionReason}
            </p>
          )}
          {request.status === "CANCELLED" && request.cancellationReason && (
            <p className="mt-4 rounded-xl border p-3 text-sm">
              <span className="font-semibold">Cancellation note:</span> {request.cancellationReason}
            </p>
          )}
        </Panel>

        <Panel title="Waste categories" description="Unit prices are saved from the time of booking">
          <div className="-mx-5 overflow-x-auto sm:-mx-6">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="pl-5 sm:pl-6">Category</TableHead>
                  <TableHead>Unit price</TableHead>
                  <TableHead>Estimated</TableHead>
                  <TableHead>Actual</TableHead>
                  <TableHead className="pr-5 text-right sm:pr-6">Line total</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {request.items.map((item) => (
                  <TableRow key={item._id}>
                    <TableCell className="pl-5 sm:pl-6">
                      <div className="flex items-center gap-3">
                        <SafeImage src={item.categoryImage} alt="" className="size-10 rounded-lg" />
                        <div>
                          <p className="font-semibold">{item.categoryName}</p>
                          {item.description && <p className="max-w-56 truncate text-xs text-muted-foreground">{item.description}</p>}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>{formatMoney(item.unitPrice)}/kg</TableCell>
                    <TableCell>{formatKg(item.estimatedWeight)}</TableCell>
                    <TableCell className="font-semibold">{formatKg(item.actualWeight)}</TableCell>
                    <TableCell className="pr-5 text-right font-semibold sm:pr-6">{formatMoney(item.lineTotal)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
              <TableFooter>
                <TableRow>
                  <TableCell className="pl-5 sm:pl-6" colSpan={2}>
                    Total
                  </TableCell>
                  <TableCell>{formatKg(sum(request.items.map((i) => i.estimatedWeight)))}</TableCell>
                  <TableCell>{collected ? formatKg(sum(request.items.map((i) => i.actualWeight))) : "—"}</TableCell>
                  <TableCell className="pr-5 text-right sm:pr-6">{formatMoney(request.finalFee)}</TableCell>
                </TableRow>
              </TableFooter>
            </Table>
          </div>
          {request.items.some((i) => i.wasteImage) && (
            <div className="mt-4 flex flex-wrap gap-3">
              {request.items
                .filter((i) => i.wasteImage)
                .map((i) => (
                  <a key={i._id} href={i.wasteImage} target="_blank" rel="noreferrer" className="text-center">
                    <SafeImage src={i.wasteImage} alt={`${i.categoryName} waste photo`} className="size-20 rounded-xl border" />
                    <span className="text-xs text-muted-foreground">{i.categoryName}</span>
                  </a>
                ))}
            </div>
          )}
        </Panel>

        <Panel title="Recycling summary" description="How the collected waste was processed">
          {processed ? (
            <div className="space-y-3">
              {request.items.map((item) => {
                const total = item.actualWeight ?? 0
                const rate = total > 0 ? Math.round(((item.recyclableWeight ?? 0) / total) * 100) : 0
                return (
                  <div key={item._id} className="rounded-xl border p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="font-semibold">{item.categoryName}</p>
                      <span className={item.processingStatus === "PROCESSED" ? "text-xs font-bold text-primary" : "text-xs font-bold text-amber-600"}>
                        {item.processingStatus}
                      </span>
                    </div>
                    {item.processingStatus === "PROCESSED" && (
                      <>
                        <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-muted">
                          <div className="h-full rounded-full bg-primary" style={{ width: `${rate}%` }} />
                        </div>
                        <p className="mt-2 text-sm text-muted-foreground">
                          {formatKg(item.recyclableWeight)} recyclable · {formatKg(item.nonRecyclableWeight)} non-recyclable ({rate}%
                          recycled)
                          {item.recyclingCenterName && ` · ${item.recyclingCenterName}`}
                        </p>
                        {item.processingNotes && <p className="mt-1 text-xs text-muted-foreground">{item.processingNotes}</p>}
                      </>
                    )}
                  </div>
                )
              })}
            </div>
          ) : (
            <p className="flex items-center gap-2 text-sm text-muted-foreground">
              <Recycle className="size-4" /> Recycling details will appear after the waste is collected, paid and processed.
            </p>
          )}
        </Panel>
      </div>

      <div className="space-y-6">
        <Panel title="Fees">
          <dl className="space-y-3">
            <div className="flex justify-between text-sm">
              <dt className="text-muted-foreground">Estimated fee</dt>
              <dd className="font-semibold">{formatMoney(request.estimatedFee)}</dd>
            </div>
            <div className="flex justify-between border-t pt-3">
              <dt className="font-semibold">Final fee</dt>
              <dd className="font-heading text-xl font-extrabold text-primary">{formatMoney(request.finalFee)}</dd>
            </div>
            {request.transactionId && (
              <div className="text-xs text-muted-foreground">
                Transaction: <span className="font-mono break-all">{request.transactionId}</span>
                <br />
                Paid {formatDateTime(request.paidAt)}
              </div>
            )}
          </dl>
        </Panel>

        <Panel title="Pickup">
          <dl className="space-y-4">
            <Info label="Address" value={<span className="flex gap-1.5"><MapPin className="mt-0.5 size-4 shrink-0 text-primary" />{request.pickup.address}</span>} />
            <Info label="Service area" value={`${request.pickup.areaName}, ${request.pickup.city}`} />
            <Info label="Preferred" value={`${formatDate(request.pickup.preferredDate)} · ${request.pickup.preferredTimeSlot}`} />
            <Info
              label="Scheduled pickup"
              value={
                request.schedule?.date ? (
                  <span className="flex gap-1.5"><CalendarClock className="mt-0.5 size-4 text-primary" />{formatDate(request.schedule.date)} · {request.schedule.timeSlot}</span>
                ) : (
                  "Not scheduled yet"
                )
              }
            />
            <Info label="Instructions" value={request.pickup.instructions} />
          </dl>
        </Panel>

        {(request.collectionInfo?.collectedAt || request.collectionInfo?.notes) && (
          <Panel title="Collection notes">
            <dl className="space-y-4">
              <Info label="Collected on" value={formatDateTime(request.collectionInfo.collectedAt)} />
              <Info label="Notes" value={request.collectionInfo.notes} />
              {request.collectionInfo.proofImage && (
                <a href={request.collectionInfo.proofImage} target="_blank" rel="noreferrer">
                  <SafeImage src={request.collectionInfo.proofImage} alt="Collection proof" className="aspect-video w-full rounded-xl border" />
                </a>
              )}
            </dl>
          </Panel>
        )}

        {showCustomer && (
          <Panel title="Customer">
            <dl className="space-y-3">
              <Info label="Name" value={<span className="flex gap-1.5"><UserRound className="size-4 text-primary" />{request.customer.name}</span>} />
              <Info label="Phone" value={request.customer.phone} />
              <Info label="Email" value={request.customer.email} />
            </dl>
          </Panel>
        )}

        {showOperator && (
          <Panel title="Assigned operator">
            {request.operator ? (
              <dl className="space-y-3">
                <Info label="Name" value={<span className="flex gap-1.5"><Truck className="size-4 text-primary" />{request.operator.name}</span>} />
                <Info label="Phone" value={request.operator.phone} />
                <Info label="Email" value={request.operator.email} />
              </dl>
            ) : (
              <p className="flex items-center gap-2 text-sm text-muted-foreground">
                <ClipboardList className="size-4" /> No operator assigned yet
              </p>
            )}
          </Panel>
        )}
      </div>
    </div>
  )
}
