import type { Metadata } from "next"
import Link from "next/link"
import {
  Banknote,
  CalendarClock,
  ClipboardList,
  Clock,
  PackageCheck,
  Recycle,
  Scale,
  Truck,
  UsersRound,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { ColorBarChart, DonutChart, MultiBarChart, TrendChart } from "@/components/dashboard/charts"
import { PageHeader } from "@/components/dashboard/page-header"
import { ChartCard, Panel, StatCard } from "@/components/dashboard/stat-card"
import { ErrorState } from "@/components/shared/error-state"
import { getAdminStats } from "@/lib/api/stats"
import { formatKg, formatMoney, titleCase } from "@/lib/format"

export const metadata: Metadata = { title: "Admin Dashboard" }

export default async function AdminDashboard() {
  const res = await getAdminStats()
  if (!res.ok || !res.data) return <ErrorState message={res.message} />
  const d = res.data
  const s = d.summary

  return (
    <>
      <PageHeader
        title="Admin dashboard"
        description="Platform-wide collection, recycling and revenue statistics from live data."
        action={
          s.pendingRequests > 0 ? (
            <Button asChild>
              <Link href="/admin/requests?status=REQUESTED">Review {s.pendingRequests} pending</Link>
            </Button>
          ) : undefined
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <StatCard label="Total customers" value={s.totalCustomers} icon={UsersRound} tone="green" />
        <StatCard label="Total operators" value={s.totalOperators} icon={Truck} tone="sky" />
        <StatCard label="Collection requests" value={s.totalRequests} icon={ClipboardList} tone="violet" />
        <StatCard label="Pending requests" value={s.pendingRequests} icon={Clock} tone="amber" hint="Waiting for approval" />
        <StatCard label="Scheduled pickups" value={s.scheduledPickups} icon={CalendarClock} tone="violet" />
        <StatCard label="Completed requests" value={s.completedRequests} icon={PackageCheck} tone="lime" />
        <StatCard label="Total waste collected" value={formatKg(s.totalWasteCollected)} icon={Scale} tone="earth" />
        <StatCard label="Total recycled waste" value={formatKg(s.totalRecycledWaste)} icon={Recycle} tone="green" hint={`${formatKg(s.totalNonRecycledWaste)} non-recycled`} />
        <StatCard label="Total revenue" value={formatMoney(s.totalRevenue)} icon={Banknote} tone="rose" hint={`${s.paidTransactions} paid transactions`} />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <ChartCard title="Monthly collection requests" description="Requests created vs completed (last 12 months)">
          <MultiBarChart
            data={d.monthlyRequests}
            xKey="month"
            series={[
              { key: "requests", label: "Requests" },
              { key: "completed", label: "Completed" },
            ]}
          />
        </ChartCard>
        <ChartCard title="Monthly revenue" description="Verified payments (BDT)">
          <TrendChart data={d.monthlyRevenue} xKey="month" series={[{ key: "revenue", label: "Revenue" }]} />
        </ChartCard>
        <ChartCard title="Waste category distribution" description="Total collected weight per category">
          <ColorBarChart data={d.categoryDistribution} xKey="name" dataKey="weight" unit=" kg" />
        </ChartCard>
        <ChartCard title="Recycled vs non-recycled waste">
          <DonutChart data={d.recycledVsNonRecycled} unit=" kg" />
        </ChartCard>
        <ChartCard title="Request status distribution">
          <DonutChart data={d.statusDistribution.map((x) => ({ name: titleCase(x.status), value: x.count }))} />
        </ChartCard>
        <ChartCard title="Monthly waste collection" description="Collected vs recycled weight">
          <TrendChart
            data={d.monthlyWaste}
            xKey="month"
            unit=" kg"
            series={[
              { key: "collected", label: "Collected" },
              { key: "recycled", label: "Recycled" },
            ]}
          />
        </ChartCard>
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <Panel title="Area-wise collection" description="Top service areas by number of requests">
          <div className="-mx-5 overflow-x-auto sm:-mx-6">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="pl-5 sm:pl-6">Area</TableHead>
                  <TableHead>Requests</TableHead>
                  <TableHead>Completed</TableHead>
                  <TableHead>Weight</TableHead>
                  <TableHead className="pr-5 text-right sm:pr-6">Revenue</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {d.areaStats.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={5} className="py-8 text-center text-muted-foreground">
                      No data yet
                    </TableCell>
                  </TableRow>
                ) : (
                  d.areaStats.map((a) => (
                    <TableRow key={a.areaId}>
                      <TableCell className="pl-5 font-semibold sm:pl-6">
                        {a.name} <span className="text-xs font-normal text-muted-foreground">{a.city}</span>
                      </TableCell>
                      <TableCell>{a.requests}</TableCell>
                      <TableCell>{a.completed}</TableCell>
                      <TableCell>{formatKg(a.weight)}</TableCell>
                      <TableCell className="pr-5 text-right sm:pr-6">{formatMoney(a.revenue)}</TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </Panel>
        <Panel title="Recycling center performance" description="Processed waste by recycling center">
          {d.recyclingCenterStats.length === 0 ? (
            <p className="py-8 text-center text-sm text-muted-foreground">No processed waste yet</p>
          ) : (
            <ul className="space-y-4">
              {d.recyclingCenterStats.map((c) => (
                <li key={c.centerId}>
                  <div className="flex flex-wrap justify-between gap-2 text-sm">
                    <span className="font-semibold">
                      {c.name} <span className="font-normal text-muted-foreground">· {c.city}</span>
                    </span>
                    <span className="text-muted-foreground">
                      {formatKg(c.recycled)} recycled · {c.batches} batches
                    </span>
                  </div>
                  <div className="mt-2 flex items-center gap-3">
                    <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-muted">
                      <div className="h-full rounded-full bg-primary" style={{ width: `${c.recyclingRate}%` }} />
                    </div>
                    <span className="w-12 text-right text-sm font-bold">{c.recyclingRate}%</span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </Panel>
      </div>
    </>
  )
}
