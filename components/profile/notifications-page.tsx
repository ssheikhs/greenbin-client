import Link from "next/link"
import { Bell } from "lucide-react"
import { PageHeader } from "@/components/dashboard/page-header"
import { EmptyState } from "@/components/shared/empty-state"
import { ErrorState } from "@/components/shared/error-state"
import { UrlPagination } from "@/components/shared/url-pagination"
import { MarkAllRead } from "@/components/profile/mark-all-read"
import { getNotifications } from "@/lib/api/user"
import { formatDateTime } from "@/lib/format"
import { cn } from "@/lib/utils"

export async function NotificationsPage({ page }: { page?: string }) {
  const res = await getNotifications({ page, limit: "15" })
  const unread = res.meta?.unread ?? 0

  return (
    <>
      <PageHeader
        title="Notifications"
        description={unread ? `You have ${unread} unread notification${unread > 1 ? "s" : ""}.` : "You're all caught up."}
        action={unread > 0 ? <MarkAllRead /> : undefined}
      />
      {!res.ok ? (
        <ErrorState message={res.message} />
      ) : res.data!.length === 0 ? (
        <EmptyState icon={Bell} title="No notifications yet" description="Updates about your requests will show up here." />
      ) : (
        <>
          <ul className="divide-y overflow-hidden rounded-2xl border bg-card shadow-sm">
            {res.data!.map((n) => {
              const body = (
                <div className={cn("flex gap-3 p-4 transition hover:bg-muted/40", !n.isRead && "bg-primary/5")}>
                  <span className={cn("mt-1.5 size-2.5 shrink-0 rounded-full", n.isRead ? "bg-border" : "bg-primary")} />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap justify-between gap-2">
                      <p className="font-semibold">{n.title}</p>
                      <span className="text-xs text-muted-foreground">{formatDateTime(n.createdAt)}</span>
                    </div>
                    <p className="mt-0.5 text-sm text-muted-foreground">{n.message}</p>
                  </div>
                </div>
              )
              return <li key={n._id}>{n.link ? <Link href={n.link}>{body}</Link> : body}</li>
            })}
          </ul>
          <UrlPagination page={res.meta!.page} totalPages={res.meta!.totalPages} />
        </>
      )}
    </>
  )
}
