import type { Metadata } from "next"
import { CreditCard } from "lucide-react"
import { PageHeader } from "@/components/dashboard/page-header"
import { EmptyState } from "@/components/shared/empty-state"
import { ErrorState } from "@/components/shared/error-state"
import { SearchInput } from "@/components/shared/search-input"
import { SelectFilter } from "@/components/shared/select-filter"
import { UrlPagination } from "@/components/shared/url-pagination"
import { PaymentTable } from "@/components/payments/payment-table"
import { getAllPayments } from "@/lib/api/payments"

export const metadata: Metadata = { title: "Payments" }

const STATUS_OPTIONS = ["PAID", "PENDING", "FAILED", "CANCELLED"].map((s) => ({ value: s, label: s.charAt(0) + s.slice(1).toLowerCase() }))

export default async function AdminPaymentsPage({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const params = await searchParams
  const res = await getAllPayments({
    page: params.page,
    search: params.search,
    status: params.status,
    limit: "10",
    sortBy: params.sort === "amount" ? "amount" : "createdAt",
    sortOrder: params.sort === "oldest" ? "asc" : "desc",
  })

  return (
    <>
      <PageHeader title="Payments" description="Every Stripe checkout and its verified status." />
      <div className="mb-5 grid gap-3 sm:grid-cols-[1fr_180px_170px]">
        <SearchInput placeholder="Search by request, transaction ID or customer" />
        <SelectFilter param="status" allLabel="All statuses" options={STATUS_OPTIONS} className="w-full" />
        <SelectFilter
          param="sort"
          defaultValue="newest"
          options={[
            { value: "newest", label: "Newest first" },
            { value: "oldest", label: "Oldest first" },
            { value: "amount", label: "Highest amount" },
          ]}
          className="w-full"
        />
      </div>
      {!res.ok ? (
        <ErrorState message={res.message} />
      ) : res.data!.length === 0 ? (
        <EmptyState icon={CreditCard} title="No payments found" />
      ) : (
        <>
          <PaymentTable payments={res.data!} admin requestBase="/admin/requests" />
          <UrlPagination page={res.meta!.page} totalPages={res.meta!.totalPages} />
        </>
      )}
    </>
  )
}
