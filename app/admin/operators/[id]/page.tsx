import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, ClipboardList, Mail, PackageCheck, Phone, Scale, Truck } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Panel, StatCard } from "@/components/dashboard/stat-card"
import { EmptyState } from "@/components/shared/empty-state"
import { ErrorState } from "@/components/shared/error-state"
import { ActiveBadge, PaymentStatusBadge, RequestStatusBadge } from "@/components/shared/status-badge"
import { getOperator } from "@/lib/api/admin"
import { formatDate, formatKg, formatMoney, initials } from "@/lib/format"
import { EditOperatorDialog, OperatorStatusButtons } from "../operator-forms"

export const metadata: Metadata = { title: "Operator details" }

export default async function OperatorDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const res = await getOperator(id)
  if (res.status === 404 || res.status === 400) notFound()
  if (!res.ok || !res.data) return <ErrorState message={res.message} />
  const o = res.data

  return (
    <>
      <Button asChild variant="ghost" size="sm" className="mb-4">
        <Link href="/admin/operators">
          <ArrowLeft /> All operators
        </Link>
      </Button>
      <div className="mb-6 flex flex-col gap-5 rounded-2xl border bg-card p-6 shadow-sm md:flex-row md:items-center">
        <Avatar className="size-20 border-4 border-primary/20">
          <AvatarImage src={o.image || undefined} alt="" />
          <AvatarFallback className="text-xl">{initials(o.name)}</AvatarFallback>
        </Avatar>
        <div className="flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-2xl font-extrabold">{o.name}</h1>
            <ActiveBadge active={o.status === "ACTIVE"} />
          </div>
          <p className="mt-1 flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <Mail className="size-4" /> {o.email}
            </span>
            <span className="flex items-center gap-1.5">
              <Phone className="size-4" /> {o.phone || "—"}
            </span>
            <span>Joined {formatDate(o.createdAt)}</span>
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <EditOperatorDialog operator={o} />
          <OperatorStatusButtons operator={o} redirectOnDelete />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total assigned" value={o.totalAssigned} icon={ClipboardList} />
        <StatCard label="In progress" value={o.activeRequests} icon={Truck} tone="amber" />
        <StatCard label="Completed" value={o.completedRequests} icon={PackageCheck} tone="lime" />
        <StatCard label="Waste collected" value={formatKg(o.totalCollectedKg ?? 0)} icon={Scale} tone="sky" />
      </div>

      <Panel title="Assigned collection requests" description="Latest 10 requests" className="mt-6">
        {!o.recentRequests?.length ? (
          <EmptyState title="No requests assigned yet" />
        ) : (
          <ul className="divide-y">
            {o.recentRequests.map((r) => (
              <li key={r._id}>
                <Link href={`/admin/requests/${r._id}`} className="flex flex-wrap items-center gap-3 py-3 hover:opacity-80">
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold">{r.requestNumber}</p>
                    <p className="text-xs text-muted-foreground">
                      {r.customer.name} · {r.pickup.areaName} · {formatDate(r.createdAt)}
                    </p>
                  </div>
                  <span className="text-sm font-semibold">{formatMoney(r.finalFee ?? r.estimatedFee)}</span>
                  <RequestStatusBadge status={r.status} />
                  <PaymentStatusBadge status={r.paymentStatus} />
                </Link>
              </li>
            ))}
          </ul>
        )}
      </Panel>
    </>
  )
}
