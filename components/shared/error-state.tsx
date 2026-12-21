import { AlertTriangle } from "lucide-react"

export function ErrorState({
  title = "Could not load this section",
  message,
  action,
}: {
  title?: string
  message?: string
  action?: React.ReactNode
}) {
  return (
    <div className="flex flex-col items-center gap-2 rounded-2xl border border-destructive/30 bg-destructive/5 p-10 text-center">
      <AlertTriangle className="size-10 text-destructive" />
      <p className="font-heading text-lg font-bold">{title}</p>
      {message && <p className="max-w-md text-sm text-muted-foreground">{message}</p>}
      {action && <div className="mt-3">{action}</div>}
    </div>
  )
}
