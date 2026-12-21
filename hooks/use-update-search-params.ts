"use client"

import { useCallback, useTransition } from "react"
import { usePathname, useRouter, useSearchParams } from "next/navigation"

// Updates the URL query string. The server page re-renders with the new
// params and fetches fresh data. `isPending` is true while that happens.
export function useUpdateSearchParams() {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const [isPending, startTransition] = useTransition()

  const update = useCallback(
    (values: Record<string, string | null>, resetPage = true) => {
      const params = new URLSearchParams(searchParams.toString())
      Object.entries(values).forEach(([key, value]) => {
        if (value) params.set(key, value)
        else params.delete(key)
      })
      if (resetPage) params.delete("page")
      const query = params.toString()
      startTransition(() => {
        router.replace(query ? `${pathname}?${query}` : pathname, {
          scroll: false,
        })
      })
    },
    [pathname, router, searchParams]
  )

  return { update, isPending, searchParams }
}
