import type { Metadata } from "next"
import Link from "next/link"
import { Building2, Cpu, FileBarChart, Home, Sprout, Truck } from "lucide-react"
import { Button } from "@/components/ui/button"
import { EmptyState } from "@/components/shared/empty-state"
import { ErrorState } from "@/components/shared/error-state"
import { Reveal } from "@/components/shared/reveal"
import { SafeImage } from "@/components/shared/safe-image"
import { SectionHeading } from "@/components/shared/section-heading"
import { PageHero } from "@/components/site/page-hero"
import { getActiveAreas, getActiveCategories } from "@/lib/api/public"
import { formatMoney } from "@/lib/format"

export const metadata: Metadata = { title: "Our Services" }

const SERVICES = [
  { icon: Home, title: "Household pickup", text: "Doorstep collection of sorted household waste on the date and time slot you choose." },
  { icon: Building2, title: "Shops & offices", text: "Regular collection for small businesses, with one request covering several waste categories." },
  { icon: Cpu, title: "Safe e-waste disposal", text: "Old phones, chargers and electronics handed to certified recyclers instead of the street bin." },
  { icon: Sprout, title: "Organic composting", text: "Kitchen and garden waste turned into compost at our partner center in Narayanganj." },
  { icon: Truck, title: "Tracked collection", text: "Know who your operator is, when they will arrive, and how much was collected." },
  { icon: FileBarChart, title: "Recycling reports", text: "See recyclable vs non-recyclable weight for every category you hand over." },
]

export default async function ServicesPage() {
  const [categories, areas] = await Promise.all([getActiveCategories(), getActiveAreas()])

  return (
    <>
      <PageHero
        eyebrow="Our services"
        title="Collection services for every kind of waste"
        description="From a bag of bottles to a storeroom of old electronics, book one pickup and we take care of sorting and recycling."
      />

      <section className="section-y">
        <div className="container-page">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map(({ icon: Icon, title, text }, i) => (
              <Reveal key={title} delay={i * 0.05} className="h-full">
                <div className="h-full rounded-2xl border bg-card p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
                  <span className="mb-4 grid size-14 place-items-center rounded-2xl bg-gradient-to-br from-primary to-leaf text-primary-foreground">
                    <Icon className="size-7" />
                  </span>
                  <h3 className="text-xl font-bold">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-y bg-secondary/50">
        <div className="container-page">
          <SectionHeading
            eyebrow="Collection pricing"
            title="Available collection services"
            description="These come straight from our live waste categories. Pick one or more of them in a single pickup request."
          />
          {!categories.ok ? (
            <ErrorState message={categories.message} />
          ) : categories.data!.length === 0 ? (
            <EmptyState title="No services available" description="Please check back soon." />
          ) : (
            <div className="grid gap-5 md:grid-cols-2">
              {categories.data!.map((c) => (
                <div key={c._id} className="flex gap-4 rounded-2xl border bg-card p-4 shadow-sm">
                  <SafeImage src={c.image} alt={c.name} className="size-24 shrink-0 rounded-xl" />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-lg font-bold">{c.name} collection</h3>
                      <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-bold text-primary">
                        {formatMoney(c.pricePerKg)} / kg
                      </span>
                    </div>
                    <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{c.description}</p>
                    <Link
                      href={`/waste-categories?category=${c._id}`}
                      className="mt-2 inline-block text-sm font-semibold text-primary hover:underline"
                    >
                      What we accept →
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="mt-12 flex flex-col items-center gap-4 rounded-3xl border bg-card p-8 text-center shadow-sm">
            <h2 className="text-2xl font-extrabold">We currently serve {areas.data?.length ?? 0} areas</h2>
            <div className="flex max-w-3xl flex-wrap justify-center gap-2">
              {(areas.data ?? []).map((a) => (
                <span key={a._id} className="rounded-full border px-3 py-1 text-sm">
                  {a.name}, {a.city}
                </span>
              ))}
            </div>
            <Button asChild size="lg" className="mt-2">
              <Link href="/dashboard/request-pickup">
                <Truck /> Request Pickup
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
