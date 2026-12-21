"use client"

import Link from "next/link"
import { motion, useReducedMotion } from "motion/react"
import { ArrowRight, Leaf, Recycle, Truck } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Hero() {
  const reduce = useReducedMotion()
  const fade = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const },
        }

  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-dots opacity-60" aria-hidden="true" />
      <div className="absolute -top-32 -right-32 size-[420px] rounded-full bg-lime/30 blur-3xl" aria-hidden="true" />
      <div className="relative container-page grid items-center gap-12 py-14 md:py-20 lg:grid-cols-2">
        <div>
          <motion.p
            {...fade(0)}
            className="mb-5 inline-flex items-center gap-2 rounded-full border bg-card px-4 py-1.5 text-sm font-semibold text-primary shadow-sm"
          >
            <Leaf className="size-4" /> Cleaner neighbourhoods start at your door
          </motion.p>
          <motion.h1 {...fade(0.08)} className="text-4xl leading-[1.1] font-extrabold text-balance sm:text-5xl lg:text-6xl">
            Smart waste pickup that <span className="text-primary">recycles</span> more of what you throw away
          </motion.h1>
          <motion.p {...fade(0.16)} className="mt-6 max-w-xl text-lg text-muted-foreground">
            Book a collection in minutes, track every step from pickup to recycling, and pay a fair price based on the
            actual weight we collect. Built for homes, shops and offices in Dhaka and Narayanganj.
          </motion.p>
          <motion.div {...fade(0.24)} className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg" className="h-12 px-6 text-base">
              <Link href="/dashboard/request-pickup">
                <Truck /> Request Waste Pickup
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="h-12 px-6 text-base">
              <Link href="/services">
                Explore Services <ArrowRight />
              </Link>
            </Button>
          </motion.div>
          <motion.ul {...fade(0.32)} className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm font-semibold">
            {["Pay by actual weight", "Live request tracking", "Recycling report for every pickup"].map((t) => (
              <li key={t} className="flex items-center gap-2">
                <Recycle className="size-4 text-primary" /> {t}
              </li>
            ))}
          </motion.ul>
        </div>

        <motion.div
          initial={reduce ? false : { opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="relative"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/hero.jpg"
            alt="A waste collection rickshaw van on a street in Banani, Dhaka"
            width={1600}
            height={1065}
            fetchPriority="high"
            className="aspect-[4/3] w-full rounded-[2.5rem] object-cover shadow-2xl shadow-primary/15"
          />
          <motion.div
            animate={reduce ? undefined : { y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-5 -left-3 flex items-center gap-3 rounded-2xl border bg-card px-4 py-3 shadow-xl sm:-left-6"
          >
            <span className="grid size-10 place-items-center rounded-xl bg-primary/12 text-primary">
              <Recycle className="size-5" />
            </span>
            <div>
              <p className="text-xs text-muted-foreground">Sorted & recycled</p>
              <p className="font-heading font-bold">Every pickup tracked</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
