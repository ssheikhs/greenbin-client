"use client"

import { SearchInput } from "@/components/shared/search-input"
import { SelectFilter } from "@/components/shared/select-filter"

export function AdminToolbar({
  placeholder,
  statusOptions = [
    { value: "active", label: "Active" },
    { value: "inactive", label: "Inactive" },
  ],
}: {
  placeholder: string
  statusOptions?: { value: string; label: string }[]
}) {
  return (
    <div className="mb-5 grid gap-3 sm:grid-cols-[1fr_180px_170px]">
      <SearchInput placeholder={placeholder} />
      <SelectFilter param="status" allLabel="All statuses" options={statusOptions} className="w-full" />
      <SelectFilter
        param="sort"
        defaultValue="newest"
        options={[
          { value: "newest", label: "Newest first" },
          { value: "oldest", label: "Oldest first" },
          { value: "name", label: "Name (A-Z)" },
        ]}
        className="w-full"
      />
    </div>
  )
}
