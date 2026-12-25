import type { Metadata } from "next"
import Link from "next/link"
import { PlusCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { PageHeader } from "@/components/dashboard/page-header"
import { EmptyState } from "@/components/shared/empty-state"
import { ErrorState } from "@/components/shared/error-state"
import { UrlPagination } from "@/components/shared/url-pagination"
import { RequestFilters } from "@/components/requests/request-filters"
import { RequestTable } from "@/components/requests/request-table"
import { getMyRequests } from "@/lib/api/requests"
import { listQuery, type SearchParams } from "@/lib/query"

export const metadata: Metadata = { title: "My Requests" }

export default async function MyRequestsPage({ searchParams }: { searchParams: SearchParams }) {
  const query = await listQuery(searchParams, ["status"])
  const res = await getMyRequests(query)

  return (
    <>
      <PageHeader
        title="My collection requests"
        description="Track, pay for and manage all your pickup requests."
        action={
          <Button asChild>
            <Link href="/dashboard/request-pickup">
              <PlusCircle /> New request
            </Link>
          </Button>
        }
      />
      <RequestFilters />
      {!res.ok ? (
        <ErrorState message={res.message} />
      ) : res.data!.length === 0 ? (
        <EmptyState
          title="No requests found"
          description={query.search || query.status ? "Try a different search or filter." : "You haven't requested a pickup yet."}
        />
      ) : (
        <>
          <RequestTable requests={res.data!} variant="customer" basePath="/dashboard/requests" />
          <UrlPagination page={res.meta!.page} totalPages={res.meta!.totalPages} />
        </>
      )}
    </>
  )
}
