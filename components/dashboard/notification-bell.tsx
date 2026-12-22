"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useTransition } from "react"
import { Bell, CheckCheck } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { markAllNotificationsReadAction, markNotificationReadAction } from "@/lib/actions/user"
import { timeAgo } from "@/lib/format"
import type { Notification } from "@/lib/types"
import { cn } from "@/lib/utils"

export function NotificationBell({
  items,
  unread,
  allHref,
}: {
  items: Notification[]
  unread: number
  allHref: string
}) {
  const router = useRouter()
  const [pending, startTransition] = useTransition()

  const open = (n: Notification) => {
    startTransition(async () => {
      if (!n.isRead) await markNotificationReadAction(n._id)
      if (n.link) router.push(n.link)
      router.refresh()
    })
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" className="relative" aria-label={`Notifications, ${unread} unread`}>
          <Bell className="size-5" />
          {unread > 0 && (
            <span className="absolute -top-0.5 -right-0.5 grid min-w-5 place-items-center rounded-full bg-destructive px-1 text-[10px] font-bold text-white">
              {unread > 9 ? "9+" : unread}
            </span>
          )}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-80">
        <DropdownMenuLabel className="flex items-center justify-between">
          Notifications
          {unread > 0 && (
            <button
              type="button"
              disabled={pending}
              onClick={() =>
                startTransition(async () => {
                  await markAllNotificationsReadAction()
                  router.refresh()
                })
              }
              className="flex cursor-pointer items-center gap-1 text-xs font-semibold text-primary hover:underline"
            >
              <CheckCheck className="size-3.5" /> Mark all read
            </button>
          )}
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        {items.length === 0 ? (
          <p className="px-3 py-6 text-center text-sm text-muted-foreground">You are all caught up</p>
        ) : (
          items.map((n) => (
            <DropdownMenuItem
              key={n._id}
              onSelect={() => open(n)}
              className={cn("flex flex-col items-start gap-0.5 py-2.5", !n.isRead && "bg-primary/5")}
            >
              <span className="flex w-full items-center gap-2 text-sm font-semibold">
                {!n.isRead && <span className="size-2 shrink-0 rounded-full bg-primary" />}
                <span className="truncate">{n.title}</span>
                <span className="ml-auto shrink-0 text-[11px] font-normal text-muted-foreground">
                  {timeAgo(n.createdAt)}
                </span>
              </span>
              <span className="line-clamp-2 text-xs text-muted-foreground">{n.message}</span>
            </DropdownMenuItem>
          ))
        )}
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild className="justify-center font-semibold text-primary">
          <Link href={allHref}>View all notifications</Link>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
