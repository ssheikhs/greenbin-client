"use client"

import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"
import { CheckCircle2, Truck } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog"
import { SafeImage } from "@/components/shared/safe-image"
import { formatMoney } from "@/lib/format"
import type { Category } from "@/lib/types"

// details modal opened with ?category=<id>, so the link can be shared
export function CategoryDetails({ categories }: { categories: Category[] }) {
  const router = useRouter()
  const params = useSearchParams()
  const selected = categories.find((c) => c._id === params.get("category"))

  return (
    <Dialog open={Boolean(selected)} onOpenChange={(open) => !open && router.replace("/waste-categories", { scroll: false })}>
      {selected && (
        <DialogContent className="max-h-[90vh] overflow-y-auto p-0 sm:max-w-xl">
          <SafeImage src={selected.image} alt={selected.name} className="aspect-[20/9] w-full rounded-t-lg" />
          <div className="space-y-5 p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <DialogTitle className="font-heading text-2xl font-extrabold">{selected.name}</DialogTitle>
              <span className="rounded-full bg-primary/10 px-3 py-1 text-sm font-bold text-primary">
                {formatMoney(selected.pricePerKg)} per kg
              </span>
            </div>
            <DialogDescription className="text-base">{selected.description}</DialogDescription>
            <div>
              <p className="mb-2 font-bold">Examples of accepted waste</p>
              {selected.examples.length ? (
                <ul className="grid gap-2 sm:grid-cols-2">
                  {selected.examples.map((e) => (
                    <li key={e} className="flex items-center gap-2 text-sm">
                      <CheckCircle2 className="size-4 text-primary" /> {e}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-muted-foreground">Ask our assistant if you are not sure about an item.</p>
              )}
            </div>
            <p className="rounded-xl bg-secondary/60 p-3 text-sm text-secondary-foreground">
              Tip: keep this waste clean and dry. You pay only for the actual weight our operator records.
            </p>
            <Button asChild className="w-full" size="lg">
              <Link href="/dashboard/request-pickup">
                <Truck /> Request Pickup
              </Link>
            </Button>
          </div>
        </DialogContent>
      )}
    </Dialog>
  )
}
