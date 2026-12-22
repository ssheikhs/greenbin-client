import type { Metadata } from "next"
import Link from "next/link"
import { Eye, HeartHandshake, Target, Users } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Reveal } from "@/components/shared/reveal"
import { SectionHeading } from "@/components/shared/section-heading"
import { PageHero } from "@/components/site/page-hero"
import { PHOTO_CREDITS } from "@/lib/photo-credits"

export const metadata: Metadata = { title: "About Us" }

const VALUES = [
  { icon: Target, title: "Our mission", text: "Make responsible waste disposal as easy as ordering food, so recycling becomes a habit for every home and business." },
  { icon: Eye, title: "Our vision", text: "Cities in Bangladesh where drains stay clear, rivers stay clean and most waste becomes a resource again." },
  { icon: HeartHandshake, title: "Our promise", text: "Fair prices based on real weight, honest reporting of what gets recycled, and operators you can trust." },
  { icon: Users, title: "Our people", text: "Local operators and recycling partners who know their neighbourhoods and are paid fairly for their work." },
]

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About GreenBin"
        title="We started with one simple question: where does our waste go?"
        description="GreenBin is a smart waste collection and recycling platform that links customers, operators and recycling centers in one transparent system."
      />
      <section className="section-y">
        <div className="container-page grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/about.jpg"
              alt="City sanitation workers loading waste into a collection truck in Dhaka"
              width={1200}
              height={888}
              loading="lazy"
              className="aspect-[4/3] w-full rounded-[2rem] object-cover shadow-xl"
            />
          </Reveal>
          <div className="space-y-4 text-muted-foreground">
            <SectionHeading align="left" eyebrow="Our story" title="Cleaner neighbourhoods, one pickup at a time" className="mb-6" />
            <p>
              In many neighbourhoods, waste is still dumped on roadsides, burned or thrown into drains. Not because
              people don&apos;t care, but because there is no simple, trustworthy way to hand it over.
            </p>
            <p>
              GreenBin fixes that. Customers book a pickup online, our admin team assigns a verified operator, the
              waste is weighed at collection, and the customer pays a fair fee. Then the operator records how much of
              it was recycled — so everyone can see the real impact.
            </p>
            <Button asChild className="mt-2">
              <Link href="/register">Join GreenBin</Link>
            </Button>
          </div>
        </div>
      </section>
      <section className="section-y bg-secondary/50">
        <div className="container-page grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map(({ icon: Icon, title, text }, i) => (
            <Reveal key={title} delay={i * 0.06} className="h-full">
              <div className="h-full rounded-2xl border bg-card p-6 shadow-sm">
                <Icon className="mb-4 size-9 text-primary" />
                <h2 className="text-lg font-bold">{title}</h2>
                <p className="mt-2 text-sm text-muted-foreground">{text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="py-10">
        <div className="container-page">
          <h2 className="text-sm font-bold">Photo credits</h2>
          <p className="mt-1 text-xs text-muted-foreground">
            Photos taken in Bangladesh, from Wikimedia Commons. Used under the licences shown.
          </p>
          <ul className="mt-3 grid gap-x-8 gap-y-1 text-xs text-muted-foreground sm:grid-cols-2 lg:grid-cols-3">
            {PHOTO_CREDITS.map((c) => (
              <li key={c.file}>
                <a href={c.source} target="_blank" rel="noreferrer" className="hover:text-primary hover:underline">
                  {c.subject}
                </a>{" "}
                — {c.author}, {c.license}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
