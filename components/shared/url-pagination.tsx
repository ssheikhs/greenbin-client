"use client"

import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useUpdateSearchParams } from "@/hooks/use-update-search-params"

export function UrlPagination({
  page,
  totalPages,
}: {
  page: number
  totalPages: number
}) {
  const { update, isPending } = useUpdateSearchParams()
  if (totalPages <= 1) return null

  const go = (next: number) => {
    update({ page: String(next) }, false)
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <div className="flex items-center justify-center gap-3 pt-6">
      <Button
        variant="outline"
        size="sm"
        disabled={page <= 1 || isPending}
        onClick={() => go(page - 1)}
      >
        <ChevronLeft /> Prev
      </Button>
      <span className="text-sm font-semibold text-muted-foreground">
        Page {page} of {totalPages}
      </span>
      <Button
        variant="outline"
        size="sm"
        disabled={page >= totalPages || isPending}
        onClick={() => go(page + 1)}
      >
        Next <ChevronRight />
      </Button>
    </div>
  )
}
