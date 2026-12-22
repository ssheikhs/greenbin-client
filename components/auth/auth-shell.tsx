import { CheckCircle2 } from "lucide-react"
import { LogoMark } from "@/components/shared/logo"

const POINTS = ["Book pickups in minutes", "Pay by actual weight", "See what gets recycled"]

export function AuthShell({ title, subtitle, children }: { title: string; subtitle: string; children: React.ReactNode }) {
  return (
    <section className="relative overflow-hidden py-10 md:py-16">
      <div className="absolute inset-0 bg-dots opacity-50" aria-hidden="true" />
      <div className="relative container-page grid items-center gap-10 lg:grid-cols-2">
        <div className="hidden lg:block">
          <h2 className="text-4xl leading-tight font-extrabold">
            Join the people keeping their <span className="text-primary">neighbourhood clean</span>
          </h2>
          <ul className="mt-8 space-y-4">
            {POINTS.map((p) => (
              <li key={p} className="flex items-center gap-3 text-lg font-semibold">
                <CheckCircle2 className="size-6 text-primary" /> {p}
              </li>
            ))}
          </ul>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/auth.jpg"
            alt=""
            width={1200}
            height={904}
            className="mt-10 aspect-[4/3] w-full max-w-md rounded-3xl object-cover shadow-lg"
          />
        </div>
        <div className="mx-auto w-full max-w-lg rounded-3xl border bg-card p-6 shadow-xl shadow-primary/5 sm:p-10">
          <div className="mb-8 text-center">
            <LogoMark className="mx-auto mb-4 size-12" />
            <h1 className="text-3xl font-extrabold">{title}</h1>
            <p className="mt-2 text-muted-foreground">{subtitle}</p>
          </div>
          {children}
        </div>
      </div>
    </section>
  )
}

export function OrDivider() {
  return (
    <div className="my-6 flex items-center gap-3 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
      <span className="h-px flex-1 bg-border" /> or <span className="h-px flex-1 bg-border" />
    </div>
  )
}
