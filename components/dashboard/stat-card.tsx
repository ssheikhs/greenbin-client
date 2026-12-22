import type { LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"

const TONES = {
  green: "bg-primary/12 text-primary",
  lime: "bg-lime/30 text-lime-800 dark:text-lime",
  sky: "bg-sky/15 text-sky",
  amber: "bg-amber-500/15 text-amber-700 dark:text-amber-400",
  rose: "bg-rose-500/12 text-rose-600 dark:text-rose-400",
  violet: "bg-violet-500/12 text-violet-600 dark:text-violet-400",
  earth: "bg-earth/15 text-earth",
}

export type Tone = keyof typeof TONES

export function StatCard({
  label,
  value,
  icon: Icon,
  tone = "green",
  hint,
}: {
  label: string
  value: React.ReactNode
  icon: LucideIcon
  tone?: Tone
  hint?: string
}) {
  return (
    <div className="flex items-center gap-4 rounded-2xl border bg-card p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <span className={cn("grid size-12 shrink-0 place-items-center rounded-xl", TONES[tone])}>
        <Icon className="size-6" />
      </span>
      <div className="min-w-0">
        <p className="truncate text-sm font-medium text-muted-foreground">{label}</p>
        <p className="font-heading text-2xl font-extrabold">{value}</p>
        {hint && <p className="truncate text-xs text-muted-foreground">{hint}</p>}
      </div>
    </div>
  )
}

export function ChartCard({
  title,
  description,
  children,
  className,
  height = "h-72",
}: {
  title: string
  description?: string
  children: React.ReactNode
  className?: string
  height?: string
}) {
  return (
    <div className={cn("min-w-0 rounded-2xl border bg-card p-5 shadow-sm", className)}>
      <h2 className="text-lg font-bold">{title}</h2>
      {description && <p className="text-sm text-muted-foreground">{description}</p>}
      <div className={cn("mt-4", height)}>{children}</div>
    </div>
  )
}

export function Panel({
  title,
  description,
  action,
  children,
  className,
}: {
  title?: string
  description?: string
  action?: React.ReactNode
  children: React.ReactNode
  className?: string
}) {
  return (
    <section className={cn("min-w-0 rounded-2xl border bg-card p-5 shadow-sm sm:p-6", className)}>
      {(title || action) && (
        <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
          <div>
            {title && <h2 className="text-lg font-bold">{title}</h2>}
            {description && <p className="text-sm text-muted-foreground">{description}</p>}
          </div>
          {action}
        </div>
      )}
      {children}
    </section>
  )
}
