import type { Metadata } from "next"
import { Truck } from "lucide-react"
import { PageHeader } from "@/components/dashboard/page-header"
import { EmptyState } from "@/components/shared/empty-state"
import { ErrorState } from "@/components/shared/error-state"
import { UrlPagination } from "@/components/shared/url-pagination"
import { RequestFilters } from "@/components/requests/request-filters"
import { RequestTable } from "@/components/requests/request-table"
import { getAssignedRequests } from "@/lib/api/requests"
import { listQuery, type SearchParams } from "@/lib/query"

export const metadata: Metadata = { title: "Assigned Requests" }

const OPERATOR_STATUSES = ["APPROVED", "SCHEDULED", "COLLECTED", "AWAITING_PAYMENT", "PAID", "COMPLETED", "CANCELLED", "REJECTED"]

export default async function AssignedRequestsPage({ searchParams }: { searchParams: SearchParams }) {
  const query = await listQuery(searchParams, ["status"])
  const res = await getAssignedRequests(query)

  return (
    <>
      <PageHeader title="My assigned requests" description="Only requests the admin assigned to you are shown here." />
      <RequestFilters searchPlaceholder="Search by request number or customer" statuses={OPERATOR_STATUSES} />
      {!res.ok ? (
        <ErrorState message={res.message} />
      ) : res.data!.length === 0 ? (
        <EmptyState icon={Truck} title="No assigned requests" description="When the admin assigns you a pickup it will appear here." />
      ) : (
        <>
          <RequestTable requests={res.data!} variant="operator" basePath="/operator/requests" />
          <UrlPagination page={res.meta!.page} totalPages={res.meta!.totalPages} />
        </>
      )}
    </>
  )
}
