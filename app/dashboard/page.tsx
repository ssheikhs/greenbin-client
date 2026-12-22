import type { Metadata } from "next"
import Link from "next/link"
import { CalendarClock, ClipboardList, Clock, CreditCard, PackageCheck, PlusCircle, Scale } from "lucide-react"
import { Button } from "@/components/ui/button"
import { DonutChart } from "@/components/dashboard/charts"
import { PageHeader } from "@/components/dashboard/page-header"
import { ChartCard, Panel, StatCard } from "@/components/dashboard/stat-card"
import { EmptyState } from "@/components/shared/empty-state"
import { ErrorState } from "@/components/shared/error-state"
import { PaymentStatusBadge, RequestStatusBadge } from "@/components/shared/status-badge"
import { getCustomerStats } from "@/lib/api/stats"
import { formatDate, formatKg, formatMoney, titleCase } from "@/lib/format"

export const metadata: Metadata = { title: "Customer Dashboard" }

export default async function CustomerDashboard() {
  const res = await getCustomerStats()
  if (!res.ok || !res.data) return <ErrorState message={res.message} />
  const { summary, statusDistribution, recentRequests } = res.data

  return (
    <>
      <PageHeader
        title="My dashboard"
        description="Your pickups, payments and recycling impact at a glance."
        action={
          <Button asChild size="lg">
            <Link href="/dashboard/request-pickup">
              <PlusCircle /> Request pickup
            </Link>
          </Button>
        }
      />

      {summary.awaitingPayment > 0 && (
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-amber-500/40 bg-amber-500/10 p-4">
          <p className="text-sm font-semibold">
            You have {summary.awaitingPayment} request{summary.awaitingPayment > 1 ? "s" : ""} waiting for payment.
          </p>
          <Button asChild size="sm">
            <Link href="/dashboard/requests?status=AWAITING_PAYMENT">Pay now</Link>
          </Button>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <StatCard label="Total requests" value={summary.totalRequests} icon={ClipboardList} tone="green" />
        <StatCard label="Pending requests" value={summary.pendingRequests} icon={Clock} tone="amber" hint="Waiting for admin approval" />
        <StatCard label="Scheduled pickups" value={summary.scheduledPickups} icon={CalendarClock} tone="violet" hint="Approved or scheduled" />
        <StatCard label="Completed collections" value={summary.completedCollections} icon={PackageCheck} tone="sky" />
        <StatCard label="Total waste collected" value={formatKg(summary.totalWasteCollected)} icon={Scale} tone="lime" hint={`${formatKg(summary.totalRecycled)} recycled`} />
        <StatCard label="Total amount paid" value={formatMoney(summary.totalAmountPaid)} icon={CreditCard} tone="earth" />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-5">
        <Panel
          title="Recent requests"
          className="lg:col-span-3"
          action={
            <Button asChild variant="ghost" size="sm">
              <Link href="/dashboard/requests">View all</Link>
            </Button>
          }
        >
          {recentRequests.length === 0 ? (
            <EmptyState
              title="No requests yet"
              description="Book your first pickup and it will show up here."
              action={
                <Button asChild>
                  <Link href="/dashboard/request-pickup">Request pickup</Link>
                </Button>
              }
            />
          ) : (
            <ul className="divide-y">
              {recentRequests.map((r) => (
                <li key={r._id}>
                  <Link href={`/dashboard/requests/${r._id}`} className="flex flex-wrap items-center gap-3 py-3 hover:opacity-80">
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold">{r.requestNumber}</p>
                      <p className="truncate text-xs text-muted-foreground">
                        {r.categories.join(", ")} · {r.pickup.areaName} · {formatDate(r.pickup.preferredDate)}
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
        <ChartCard title="Request status overview" description="All your requests by status" className="lg:col-span-2">
          <DonutChart data={statusDistribution.map((s) => ({ name: titleCase(s.status), value: s.count }))} />
        </ChartCard>
      </div>
    </>
  )
}
