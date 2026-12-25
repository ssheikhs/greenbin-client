import type { Metadata } from "next"
import Link from "next/link"
import { ExternalLink, Recycle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { PageHeader } from "@/components/dashboard/page-header"
import { Panel } from "@/components/dashboard/stat-card"
import { CompleteButton } from "@/components/operator/complete-button"
import { RecyclingItemForm } from "@/components/operator/recycling-item-form"
import { EmptyState } from "@/components/shared/empty-state"
import { ErrorState } from "@/components/shared/error-state"
import { SearchInput } from "@/components/shared/search-input"
import { SelectFilter } from "@/components/shared/select-filter"
import { RequestStatusBadge } from "@/components/shared/status-badge"
import { UrlPagination } from "@/components/shared/url-pagination"
import { getActiveCenters } from "@/lib/api/public"
import { getAssignedRequests } from "@/lib/api/requests"
import { formatDate, formatKg } from "@/lib/format"

export const metadata: Metadata = { title: "Sorting & Recycling" }

export default async function RecyclingPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string; search?: string; status?: string }>
}) {
  const params = await searchParams
  const status = params.status === "COMPLETED" ? "COMPLETED" : "PAID"
  const [res, centers] = await Promise.all([
    getAssignedRequests({ page: params.page, search: params.search, status, limit: "5", sortBy: "createdAt", sortOrder: "asc" }),
    getActiveCenters(),
  ])

  return (
    <>
      <PageHeader title="Waste sorting & recycling" description="Record how the waste from paid requests was processed, then complete them." />
      <div className="mb-5 grid gap-3 sm:grid-cols-[1fr_220px]">
        <SearchInput placeholder="Search by request number or customer" />
        <SelectFilter
          param="status"
          defaultValue="PAID"
          options={[
            { value: "PAID", label: "Waiting for processing" },
            { value: "COMPLETED", label: "Completed" },
          ]}
          className="w-full"
        />
      </div>
      {!res.ok ? (
        <ErrorState message={res.message} />
      ) : res.data!.length === 0 ? (
        <EmptyState icon={Recycle} title="Nothing here" description={status === "PAID" ? "Paid requests waiting for recycling will appear here." : "No completed requests yet."} />
      ) : (
        <div className="space-y-6">
          {res.data!.map((r) => {
            const done = r.items.filter((i) => i.processingStatus === "PROCESSED").length
            return (
              <Panel
                key={r._id}
                title={`${r.requestNumber} · ${r.customer.name}`}
                description={`Paid ${formatDate(r.paidAt)} · ${formatKg(r.items.reduce((s, i) => s + (i.actualWeight ?? 0), 0))} collected · ${done}/${r.items.length} processed`}
                action={
                  <div className="flex flex-wrap items-center gap-2">
                    <RequestStatusBadge status={r.status} />
                    <Button asChild variant="outline" size="sm">
                      <Link href={`/operator/requests/${r._id}`}>
                        <ExternalLink /> Open
                      </Link>
                    </Button>
                    {r.status === "PAID" && <CompleteButton requestId={r._id} ready={done === r.items.length} />}
                  </div>
                }
              >
                <div className="grid gap-4 xl:grid-cols-2">
                  {r.items.map((item) => (
                    <RecyclingItemForm key={item._id} requestId={r._id} item={item} centers={centers.data ?? []} editable={r.status === "PAID"} />
                  ))}
                </div>
              </Panel>
            )
          })}
          <UrlPagination page={res.meta!.page} totalPages={res.meta!.totalPages} />
        </div>
      )}
    </>
  )
}
