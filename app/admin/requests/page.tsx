import type { Metadata } from "next"
import { ClipboardList } from "lucide-react"
import { PageHeader } from "@/components/dashboard/page-header"
import { EmptyState } from "@/components/shared/empty-state"
import { ErrorState } from "@/components/shared/error-state"
import { SelectFilter } from "@/components/shared/select-filter"
import { UrlPagination } from "@/components/shared/url-pagination"
import { RequestFilters } from "@/components/requests/request-filters"
import { RequestTable } from "@/components/requests/request-table"
import { getActiveOperators } from "@/lib/api/admin"
import { getActiveAreas } from "@/lib/api/public"
import { getAllRequests } from "@/lib/api/requests"
import { listQuery, type SearchParams } from "@/lib/query"

export const metadata: Metadata = { title: "Collection Requests" }

export default async function AdminRequestsPage({ searchParams }: { searchParams: SearchParams }) {
  const query = await listQuery(searchParams, ["status", "paymentStatus", "area", "operator"])
  const [res, areas, operators] = await Promise.all([getAllRequests(query), getActiveAreas(), getActiveOperators()])

  return (
    <>
      <PageHeader title="Collection requests" description="Review, approve, assign and track every pickup request." />
      <RequestFilters
        searchPlaceholder="Search by request number or customer name"
        showPayment
        extra={
          <>
            <SelectFilter
              param="area"
              allLabel="All areas"
              options={(areas.data ?? []).map((a) => ({ value: a._id, label: a.name }))}
              className="w-full lg:w-40"
            />
            <SelectFilter
              param="operator"
              allLabel="All operators"
              options={(operators.data ?? []).map((o) => ({ value: o._id, label: o.name }))}
              className="w-full lg:w-44"
            />
          </>
        }
      />
      {!res.ok ? (
        <ErrorState message={res.message} />
      ) : res.data!.length === 0 ? (
        <EmptyState icon={ClipboardList} title="No requests found" description="Try changing the search or filters." />
      ) : (
        <>
          <p className="mb-3 text-sm text-muted-foreground">{res.meta!.total} request(s) found</p>
          <RequestTable requests={res.data!} variant="admin" basePath="/admin/requests" />
          <UrlPagination page={res.meta!.page} totalPages={res.meta!.totalPages} />
        </>
      )}
    </>
  )
}
