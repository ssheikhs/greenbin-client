import { Check, CircleX } from "lucide-react"
import { STATUS_FLOW, type RequestStatus } from "@/lib/constants"
import { formatDateTime, titleCase } from "@/lib/format"
import type { TimelineEntry } from "@/lib/types"
import { cn } from "@/lib/utils"

const STEP_LABEL: Partial<Record<RequestStatus, string>> = {
  REQUESTED: "Requested",
  APPROVED: "Approved",
  SCHEDULED: "Scheduled",
  COLLECTED: "Collected",
  AWAITING_PAYMENT: "Fee ready",
  PAID: "Paid",
  COMPLETED: "Completed",
}

// a simple progress bar of the normal flow plus the full history below it
export function StatusTimeline({ status, timeline = [] }: { status: RequestStatus; timeline?: TimelineEntry[] }) {
  const stopped = status === "REJECTED" || status === "CANCELLED"
  // for stopped requests, show progress up to the last normal step they reached
  const reached = stopped
    ? Math.max(...timeline.map((t) => STATUS_FLOW.indexOf(t.status)), 0)
    : STATUS_FLOW.indexOf(status)

  return (
    <div className="space-y-6">
      <ol className="grid grid-cols-7 gap-1">
        {STATUS_FLOW.map((step, i) => {
          const done = i <= reached
          const current = !stopped && i === reached
          return (
            <li key={step} className="flex flex-col items-center gap-2 text-center">
              <div className="flex w-full items-center">
                <span className={cn("h-1 flex-1 rounded-full", i === 0 ? "opacity-0" : done ? "bg-primary" : "bg-border")} />
                <span
                  className={cn(
                    "grid size-8 shrink-0 place-items-center rounded-full border-2 text-xs font-bold",
                    done ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-muted-foreground",
                    current && "ring-4 ring-primary/20"
                  )}
                >
                  {done ? <Check className="size-4" /> : i + 1}
                </span>
                <span
                  className={cn(
                    "h-1 flex-1 rounded-full",
                    i === STATUS_FLOW.length - 1 ? "opacity-0" : i < reached ? "bg-primary" : "bg-border"
                  )}
                />
              </div>
              <span className={cn("text-[11px] font-semibold sm:text-xs", done ? "text-foreground" : "text-muted-foreground")}>
                {STEP_LABEL[step]}
              </span>
            </li>
          )
        })}
      </ol>

      {stopped && (
        <p className="flex items-center gap-2 rounded-xl bg-destructive/10 px-4 py-3 text-sm font-semibold text-destructive">
          <CircleX className="size-5" /> This request was {status === "REJECTED" ? "rejected" : "cancelled"}.
        </p>
      )}

      {timeline.length > 0 && (
        <ul className="relative space-y-4 border-l-2 border-primary/20 pl-6">
          {[...timeline].reverse().map((t, i) => (
            <li key={i} className="relative">
              <span className="absolute top-1 -left-[31px] size-3.5 rounded-full border-2 border-background bg-primary" />
              <p className="text-sm font-semibold">
                {titleCase(t.status)} <span className="font-normal text-muted-foreground">· {formatDateTime(t.at)}</span>
              </p>
              {t.note && <p className="text-sm text-muted-foreground">{t.note}</p>}
              {t.by && <p className="text-xs text-muted-foreground">by {t.by}</p>}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
