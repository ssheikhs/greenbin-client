"use client"

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useUpdateSearchParams } from "@/hooks/use-update-search-params"
import { cn } from "@/lib/utils"

// Dropdown filter stored in the URL. "all" removes the param.
export function SelectFilter({
  param,
  options,
  allLabel,
  defaultValue = "all",
  className,
}: {
  param: string
  options: { value: string; label: string }[]
  allLabel?: string
  defaultValue?: string
  className?: string
}) {
  const { update, searchParams } = useUpdateSearchParams()
  const value = searchParams.get(param) || defaultValue

  return (
    <Select
      value={value}
      onValueChange={(v) =>
        update({ [param]: v === "all" && defaultValue === "all" ? null : v })
      }
    >
      <SelectTrigger className={cn(className)} aria-label={allLabel || param}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {allLabel && <SelectItem value="all">{allLabel}</SelectItem>}
        {options.map((o) => (
          <SelectItem key={o.value} value={o.value}>
            {o.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
