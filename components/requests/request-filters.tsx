"use client"

import { SearchInput } from "@/components/shared/search-input"
import { SelectFilter } from "@/components/shared/select-filter"
import { PAYMENT_STATUS, REQUEST_STATUS } from "@/lib/constants"
import { titleCase } from "@/lib/format"

const SORTS = [
  { value: "newest", label: "Newest first" },
  { value: "oldest", label: "Oldest first" },
  { value: "pickup", label: "Pickup date" },
  { value: "fee", label: "Highest fee" },
]

export function RequestFilters({
  searchPlaceholder = "Search by request number",
  showPayment,
  statuses = [...REQUEST_STATUS],
  extra,
}: {
  searchPlaceholder?: string
  showPayment?: boolean
  statuses?: string[]
  extra?: React.ReactNode
}) {
  return (
    <div className="mb-5 grid gap-3 sm:grid-cols-2 lg:flex lg:flex-wrap">
      <div className="sm:col-span-2 lg:min-w-72 lg:flex-1">
        <SearchInput placeholder={searchPlaceholder} />
      </div>
      <SelectFilter
        param="status"
        allLabel="All statuses"
        options={statuses.map((s) => ({ value: s, label: titleCase(s) }))}
        className="w-full lg:w-48"
      />
      {showPayment && (
        <SelectFilter
          param="paymentStatus"
          allLabel="All payments"
          options={PAYMENT_STATUS.map((s) => ({ value: s, label: titleCase(s) }))}
          className="w-full lg:w-44"
        />
      )}
      {extra}
      <SelectFilter param="sort" defaultValue="newest" options={SORTS} className="w-full lg:w-40" />
    </div>
  )
}

