"use client"

import { useEffect, useState } from "react"
import { Search } from "lucide-react"
import { Input } from "@/components/ui/input"
import { useDebounce } from "@/hooks/use-debounce"
import { useUpdateSearchParams } from "@/hooks/use-update-search-params"

// Debounced search box that writes ?search= to the URL
export function SearchInput({
  placeholder,
  param = "search",
}: {
  placeholder: string
  param?: string
}) {
  const { update, searchParams } = useUpdateSearchParams()
  const current = searchParams.get(param) || ""
  const [value, setValue] = useState(current)
  const debounced = useDebounce(value)

  useEffect(() => {
    if (debounced !== current) update({ [param]: debounced || null })
  }, [debounced, current, param, update])

  return (
    <div className="relative">
      <Search className="absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" />
      <Input
        className="pl-10"
        placeholder={placeholder}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        aria-label={placeholder}
      />
    </div>
  )
}
