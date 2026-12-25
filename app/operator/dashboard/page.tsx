import type { Metadata } from "next"
import Link from "next/link"
import { CalendarClock, ClipboardList, PackageCheck, Recycle, Scale, Sparkles, Truck } from "lucide-react"
import { Button } from "@/components/ui/button"
import { DonutChart, MultiBarChart, TrendChart } from "@/components/dashboard/charts"
import { PageHeader } from "@/components/dashboard/page-header"
import { ChartCard, Panel, StatCard } from "@/components/dashboard/stat-card"
import { EmptyState } from "@/components/shared/empty-state"
import { ErrorState } from "@/components/shared/error-state"
import { RequestStatusBadge } from "@/components/shared/status-badge"
import { getOperatorStats } from "@/lib/api/stats"
import { formatDate, formatKg, titleCase } from "@/lib/format"

export const metadata: Metadata = { title: "Operator Dashboard" }

export default async function OperatorDashboard() {
  const res = await getOperatorStats()
  if (!res.ok || !res.data) return <ErrorState message={res.message} />
  const { summary, monthlyCollections, categoryDistribution, statusDistribution, upcomingPickups } = res.data

  return (
    <>
      <PageHeader
        title="Operator dashboard"
        description="Your assigned pickups, collections and recycling work."
        action={
          <Button asChild>
            <Link href="/operator/requests">
              <Truck /> Assigned requests
            </Link>
          </Button>
        }
      />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-5">
        <StatCard label="Total assigned" value={summary.totalAssigned} icon={ClipboardList} tone="green" />
        <StatCard label="New assigned" value={summary.newAssigned} icon={Sparkles} tone="amber" hint="Waiting for your schedule" />
        <StatCard label="Scheduled pickups" value={summary.scheduledPickups} icon={CalendarClock} tone="violet" />
        <StatCard label="Collected" value={summary.collectedRequests} icon={Scale} tone="sky" hint="Collected, awaiting payment or paid" />
        <StatCard label="Completed" value={summary.completedRequests} icon={PackageCheck} tone="lime" />
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <StatCard label="Total collected waste" value={formatKg(summary.totalCollectedWeight)} icon={Truck} tone="earth" />
        <StatCard label="Total recycled waste" value={formatKg(summary.totalRecycledWeight)} icon={Recycle} tone="green" />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <ChartCard title="Collection statistics" description="Collections and weight per month (last 6 months)">
          <TrendChart
            data={monthlyCollections}
            xKey="month"
            series={[
              { key: "weight", label: "Weight (kg)" },
              { key: "collections", label: "Collections" },
            ]}
          />
        </ChartCard>
        <ChartCard title="Waste category distribution" description="Collected weight by category">
          <DonutChart unit=" kg" data={categoryDistribution.map((c) => ({ name: c.name, value: c.weight }))} />
        </ChartCard>
        <ChartCard title="Recycled vs non-recycled by category" description="From processed waste">
          <MultiBarChart
            data={categoryDistribution}
            xKey="name"
            unit=" kg"
            stacked
            series={[
              { key: "recyclable", label: "Recyclable" },
              { key: "nonRecyclable", label: "Non-recyclable" },
            ]}
          />
        </ChartCard>
        <ChartCard title="My requests by status">
          <DonutChart data={statusDistribution.map((s) => ({ name: titleCase(s.status), value: s.count }))} />
        </ChartCard>
      </div>

      <Panel title="Upcoming pickups" className="mt-6">
        {upcomingPickups.length === 0 ? (
          <EmptyState icon={CalendarClock} title="No upcoming pickups" description="New assignments from the admin will show up here." />
        ) : (
          <ul className="divide-y">
            {upcomingPickups.map((p) => (
              <li key={p._id}>
                <Link href={`/operator/requests/${p._id}`} className="flex flex-wrap items-center gap-3 py-3 hover:opacity-80">
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold">
                      {p.requestNumber} · {p.customer.name}
                    </p>
                    <p className="truncate text-xs text-muted-foreground">
                      {p.pickup.address}, {p.pickup.areaName}
                    </p>
                  </div>
                  <span className="text-sm">
                    {formatDate(p.schedule?.date ?? p.pickup.preferredDate)} {p.schedule?.timeSlot && `· ${p.schedule.timeSlot}`}
                  </span>
                  <RequestStatusBadge status={p.status} />
                </Link>
              </li>
            ))}
          </ul>
        )}
      </Panel>
    </>
  )
}
