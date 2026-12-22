import type { Metadata } from "next"
import { Suspense } from "react"
import Link from "next/link"
import { CheckCircle2, Info, Truck } from "lucide-react"
import { Button } from "@/components/ui/button"
import { EmptyState } from "@/components/shared/empty-state"
import { ErrorState } from "@/components/shared/error-state"
import { Reveal } from "@/components/shared/reveal"
import { SafeImage } from "@/components/shared/safe-image"
import { PageHero } from "@/components/site/page-hero"
import { getActiveCategories } from "@/lib/api/public"
import { formatMoney } from "@/lib/format"
import { CategoryDetails } from "./_category-details"

export const metadata: Metadata = { title: "Waste Categories" }

export default async function WasteCategoriesPage() {
  const res = await getActiveCategories()
  const categories = res.data ?? []

  return (
    <>
      <PageHero
        eyebrow="Waste categories"
        title="What we collect and what it costs"
        description="All categories below are active and available for pickup. Prices are per kilogram of actual collected waste."
      />
      <section className="section-y">
        <div className="container-page">
          {!res.ok ? (
            <ErrorState message={res.message} />
          ) : categories.length === 0 ? (
            <EmptyState title="No active categories" description="Our team is updating the list. Please check back soon." />
          ) : (
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {categories.map((c, i) => (
                <Reveal key={c._id} delay={i * 0.04} className="h-full">
                  <article className="flex h-full flex-col overflow-hidden rounded-2xl border bg-card shadow-sm transition hover:shadow-lg">
                    <SafeImage src={c.image} alt={c.name} className="aspect-[20/11] w-full" />
                    <div className="flex flex-1 flex-col p-5">
                      <div className="flex items-start justify-between gap-3">
                        <h2 className="text-xl font-bold">{c.name}</h2>
                        <span className="shrink-0 rounded-full bg-primary/10 px-3 py-1 text-xs font-bold text-primary">
                          {formatMoney(c.pricePerKg)}/kg
                        </span>
                      </div>
                      <p className="mt-2 line-clamp-3 text-sm text-muted-foreground">{c.description}</p>
                      <p className="mt-4 mb-2 text-xs font-bold tracking-wider text-muted-foreground uppercase">
                        Accepted examples
                      </p>
                      <ul className="flex flex-1 flex-wrap content-start gap-1.5">
                        {c.examples.slice(0, 5).map((e) => (
                          <li key={e} className="flex items-center gap-1 rounded-full bg-secondary px-2.5 py-1 text-xs">
                            <CheckCircle2 className="size-3 text-primary" /> {e}
                          </li>
                        ))}
                      </ul>
                      <div className="mt-5 grid grid-cols-2 gap-2">
                        <Button asChild variant="outline">
                          <Link href={`/waste-categories?category=${c._id}`} scroll={false}>
                            <Info /> Details
                          </Link>
                        </Button>
                        <Button asChild>
                          <Link href="/dashboard/request-pickup">
                            <Truck /> Request
                          </Link>
                        </Button>
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>
      <Suspense>
        <CategoryDetails categories={categories} />
      </Suspense>
    </>
  )
}
