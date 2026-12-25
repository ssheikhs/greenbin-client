import type { Metadata } from "next"
import { CreditCard } from "lucide-react"
import { PageHeader } from "@/components/dashboard/page-header"
import { EmptyState } from "@/components/shared/empty-state"
import { ErrorState } from "@/components/shared/error-state"
import { SearchInput } from "@/components/shared/search-input"
import { SelectFilter } from "@/components/shared/select-filter"
import { UrlPagination } from "@/components/shared/url-pagination"
import { PaymentTable } from "@/components/payments/payment-table"
import { getMyPayments } from "@/lib/api/payments"
import type { SearchParams } from "@/lib/query"

export const metadata: Metadata = { title: "Payment History" }

const STATUS_OPTIONS = ["PAID", "PENDING", "FAILED", "CANCELLED"].map((s) => ({ value: s, label: s.charAt(0) + s.slice(1).toLowerCase() }))

export default async function PaymentsPage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams
  const res = await getMyPayments({
    page: params.page as string,
    search: params.search as string,
    status: params.status as string,
    limit: "10",
  })

  return (
    <>
      <PageHeader title="Payment history" description="All your collection fee payments and their status." />
      <div className="mb-5 grid gap-3 sm:grid-cols-[1fr_200px]">
        <SearchInput placeholder="Search by request number or transaction ID" />
        <SelectFilter param="status" allLabel="All statuses" options={STATUS_OPTIONS} className="w-full" />
      </div>
      {!res.ok ? (
        <ErrorState message={res.message} />
      ) : res.data!.length === 0 ? (
        <EmptyState icon={CreditCard} title="No payments yet" description="Payments appear here after you pay for a collected request." />
      ) : (
        <>
          <PaymentTable payments={res.data!} requestBase="/dashboard/requests" />
          <UrlPagination page={res.meta!.page} totalPages={res.meta!.totalPages} />
        </>
      )}
    </>
  )
}
