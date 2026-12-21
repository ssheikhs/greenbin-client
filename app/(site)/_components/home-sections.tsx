import Link from "next/link"
import {
  BadgeCheck,
  BarChart3,
  Bike,
  CalendarCheck,
  ClipboardCheck,
  CreditCard,
  Droplets,
  Factory,
  Leaf,
  MapPinned,
  Recycle,
  Scale,
  ShieldCheck,
  Sprout,
  Truck,
  Wind,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Reveal } from "@/components/shared/reveal"
import { SectionHeading } from "@/components/shared/section-heading"
import { formatKg } from "@/lib/format"
import type { PublicStats } from "@/lib/types"

const BENEFITS = [
  { icon: Scale, title: "Fair, weight-based pricing", text: "You see an estimate first and pay only for the actual weight we collect, at the price you saw when booking." },
  { icon: CalendarCheck, title: "Pickups on your schedule", text: "Choose a date and time slot that suits you. Your operator confirms the schedule and keeps you updated." },
  { icon: BarChart3, title: "Track every step", text: "A clear timeline shows when your request is approved, scheduled, collected, paid and recycled." },
  { icon: Recycle, title: "Real recycling, not dumping", text: "Every collection is sorted, and you get a report of how much was recycled and where it went." },
  { icon: ShieldCheck, title: "Secure online payment", text: "Pay safely by card through Stripe. Payments are verified on our server before anything is marked paid." },
  { icon: BadgeCheck, title: "Trained, verified operators", text: "Our operators are added by the GreenBin team, not random sign-ups, so you know who is at your door." },
]

const STEPS = [
  { icon: ClipboardCheck, title: "Submit a request", text: "Pick waste categories, estimate the weight and choose a pickup date." },
  { icon: BadgeCheck, title: "Admin approves", text: "Our team reviews it and assigns an operator in your area." },
  { icon: Truck, title: "Operator collects", text: "The operator confirms the schedule, collects and weighs your waste." },
  { icon: CreditCard, title: "You pay the fee", text: "Pay the final fee online based on the actual weight collected." },
  { icon: Factory, title: "Sorted & recycled", text: "Waste is sorted at a recycling center and you get the recycling summary." },
]

const AWARENESS = [
  { icon: Droplets, title: "Clear drains, fewer floods", text: "Plastic bags and bottles block drains and canals, making waterlogging worse after every heavy rain." },
  { icon: Wind, title: "Cleaner air", text: "Burning waste in the open releases toxic smoke. Collected waste is processed safely instead." },
  { icon: Sprout, title: "Compost feeds the soil", text: "Kitchen waste turns into natural fertilizer instead of producing methane in a landfill." },
  { icon: Leaf, title: "Save raw materials", text: "Recycling one tonne of paper saves many trees, and aluminium can be recycled again and again." },
]

const FAQS = [
  { q: "How is the final fee calculated?", a: "Final fee = sum of (actual collected weight × the price per kg saved when you booked). The operator records the weight, and our server calculates the fee — nobody types in a random amount." },
  { q: "Can I cancel a request?", a: "Yes, while the request is Requested, Approved or Scheduled. Once collection has started you can't cancel it yourself, but our support team can help." },
  { q: "Which areas do you cover?", a: "We currently serve selected areas of Dhaka and Narayanganj. You'll see all active service areas in the pickup form." },
  { q: "What happens to my waste?", a: "Operators take it to partner recycling centers, record how much was recyclable, and you can see that recycling summary on your request page." },
]

export function WhyChooseUs() {
  return (
    <section className="section-y">
      <div className="container-page">
        <SectionHeading
          eyebrow="Why choose us"
          title="Waste collection you can actually trust"
          description="GreenBin keeps the process simple for you and transparent from your door to the recycling center."
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {BENEFITS.map(({ icon: Icon, title, text }, i) => (
            <Reveal key={title} delay={i * 0.06} className="h-full">
              <div className="h-full rounded-2xl border bg-card p-6 shadow-sm transition hover:border-primary/40 hover:shadow-md">
                <span className="mb-4 grid size-12 place-items-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="size-6" />
                </span>
                <h3 className="text-lg font-bold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export function HowItWorks() {
  return (
    <section className="section-y bg-secondary/50">
      <div className="container-page">
        <SectionHeading
          eyebrow="How it works"
          title="From your door to the recycling center in 5 steps"
          description="Every request follows the same clear path, and you can follow it live from your dashboard."
        />
        <ol className="relative grid gap-6 md:grid-cols-5">
          <span className="absolute top-10 right-[10%] left-[10%] hidden h-0.5 bg-primary/25 md:block" aria-hidden="true" />
          {STEPS.map(({ icon: Icon, title, text }, i) => (
            <Reveal key={title} delay={i * 0.08}>
              <li className="relative flex flex-col items-center text-center">
                <span className="relative grid size-20 place-items-center rounded-full border-4 border-background bg-primary text-primary-foreground shadow-lg shadow-primary/25">
                  <Icon className="size-8" />
                  <span className="absolute -top-1 -right-1 grid size-7 place-items-center rounded-full bg-lime text-xs font-extrabold text-forest">
                    {i + 1}
                  </span>
                </span>
                <h3 className="mt-4 text-lg font-bold">{title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{text}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}

export function RecyclingAwareness() {
  return (
    <section className="section-y">
      <div className="container-page grid items-center gap-12 lg:grid-cols-2">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] bg-forest p-8 text-white sm:p-10">
            <div className="absolute -right-16 -bottom-16 size-64 rounded-full bg-lime/20" aria-hidden="true" />
            <Recycle className="mb-6 size-12 text-lime" />
            <p className="font-heading text-3xl leading-tight font-bold sm:text-4xl">
              “The greenest waste is the waste we never create.”
            </p>
            <p className="mt-6 text-white/75">
              Reduce first, reuse what you can, and recycle the rest. Separating dry waste (plastic, paper, glass,
              metal) from wet kitchen waste at home makes recycling far easier and keeps more material out of
              landfills.
            </p>
            <div className="mt-8 grid grid-cols-3 gap-3 text-center">
              {["Reduce", "Reuse", "Recycle"].map((r) => (
                <span key={r} className="rounded-xl bg-white/10 py-3 font-heading font-bold text-lime">
                  {r}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
        <div>
          <SectionHeading
            align="left"
            eyebrow="Recycling awareness"
            title="Why proper waste disposal matters"
            description="Small changes at home add up to cleaner streets, rivers and air for everyone."
            className="mb-8"
          />
          <div className="grid gap-5 sm:grid-cols-2">
            {AWARENESS.map(({ icon: Icon, title, text }, i) => (
              <Reveal key={title} delay={i * 0.06}>
                <div className="flex gap-4">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-lime/30 text-primary">
                    <Icon className="size-5" />
                  </span>
                  <div>
                    <h3 className="font-bold">{title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

// extra section 1: live impact numbers from the database
export function ImpactStats({ stats }: { stats: PublicStats | null }) {
  const items = [
    { icon: Truck, label: "Waste collected", value: formatKg(stats?.wasteCollected ?? 0) },
    { icon: Recycle, label: "Waste recycled", value: formatKg(stats?.wasteRecycled ?? 0) },
    { icon: Bike, label: "Completed pickups", value: (stats?.completedPickups ?? 0).toLocaleString() },
    { icon: MapPinned, label: "Service areas", value: (stats?.serviceAreas ?? 0).toLocaleString() },
  ]
  return (
    <section className="bg-primary py-14 text-primary-foreground">
      <div className="container-page">
        <p className="mb-8 text-center font-heading text-xl font-bold opacity-90">Our impact so far</p>
        <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
          {items.map(({ icon: Icon, label, value }, i) => (
            <Reveal key={label} delay={i * 0.06}>
              <div className="flex flex-col items-center text-center">
                <Icon className="mb-3 size-8 text-lime" />
                <p className="font-heading text-3xl font-extrabold sm:text-4xl">{value}</p>
                <p className="mt-1 text-sm opacity-80">{label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

// extra section 2: FAQ + call to action
export function FaqAndCta() {
  return (
    <section className="section-y">
      <div className="container-page grid gap-12 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <SectionHeading align="left" eyebrow="FAQ" title="Questions people often ask" className="mb-8" />
          <div className="space-y-3">
            {FAQS.map((f) => (
              <details key={f.q} className="group rounded-2xl border bg-card p-5 shadow-sm open:border-primary/40">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold">
                  {f.q}
                  <span className="grid size-7 shrink-0 place-items-center rounded-full bg-primary/10 text-primary transition group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
        <Reveal className="h-full">
          <div className="flex h-full flex-col justify-center rounded-[2rem] bg-gradient-to-br from-lime/50 via-secondary to-primary/20 p-8 sm:p-10">
            <h2 className="text-3xl font-extrabold">Ready for a cleaner home?</h2>
            <p className="mt-3 text-muted-foreground">
              Create a free account and book your first pickup today. Not sure which category your waste belongs to?
              Ask our AI assistant using the chat button below.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link href="/register">Create free account</Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/waste-categories">See categories</Link>
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
