import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { EmptyState } from "@/components/shared/empty-state"
import { ErrorState } from "@/components/shared/error-state"
import { Reveal } from "@/components/shared/reveal"
import { SectionHeading } from "@/components/shared/section-heading"
import { CategoryCard } from "@/components/site/category-card"
import { getActiveCategories, getPublicStats } from "@/lib/api/public"
import { Hero } from "./_components/hero"
import {
  FaqAndCta,
  HowItWorks,
  ImpactStats,
  RecyclingAwareness,
  WhyChooseUs,
} from "./_components/home-sections"

export default async function HomePage() {
  const [categories, stats] = await Promise.all([getActiveCategories(), getPublicStats()])

  return (
    <>
      <Hero />

      <section className="section-y">
        <div className="container-page">
          <SectionHeading
            eyebrow="What we collect"
            title="Waste categories we pick up"
            description="Prices are per kilogram and set by our team. You only pay for the actual weight we collect."
          />
          {!categories.ok ? (
            <ErrorState message={categories.message} />
          ) : categories.data!.length === 0 ? (
            <EmptyState title="No categories yet" description="Waste categories will appear here soon." />
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {categories.data!.slice(0, 6).map((c, i) => (
                <Reveal key={c._id} delay={i * 0.05} className="h-full">
                  <CategoryCard category={c} />
                </Reveal>
              ))}
            </div>
          )}
          <div className="mt-10 text-center">
            <Button asChild variant="outline" size="lg">
              <Link href="/waste-categories">
                View all categories <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <WhyChooseUs />
      <HowItWorks />
      <ImpactStats stats={stats.data ?? null} />
      <RecyclingAwareness />
      <FaqAndCta />
    </>
  )
}
