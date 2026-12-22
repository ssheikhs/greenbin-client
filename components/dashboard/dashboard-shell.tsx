"use client"

import { useState } from "react"
import Link from "next/link"
import { Home, Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { ThemeToggle } from "@/components/shared/theme-toggle"
import { UserMenu } from "@/components/shared/user-menu"
import { NotificationBell } from "@/components/dashboard/notification-bell"
import { SidebarNav, type ShellUser } from "@/components/dashboard/sidebar"
import { ChatWidget } from "@/components/site/chat-widget"
import type { Notification } from "@/lib/types"

const NOTIFICATION_PAGE = {
  CUSTOMER: "/dashboard/notifications",
  OPERATOR: "/operator/notifications",
  ADMIN: "/admin/notifications",
}

export function DashboardShell({
  user,
  notifications,
  unread,
  children,
}: {
  user: ShellUser
  notifications: Notification[]
  unread: number
  children: React.ReactNode
}) {
  const [open, setOpen] = useState(false)
  return (
    <div className="flex min-h-screen w-full bg-muted/30">
      <aside className="sticky top-0 hidden h-screen w-72 shrink-0 border-r bg-card lg:block">
        <SidebarNav user={user} />
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-[72px] items-center gap-3 border-b bg-background/85 px-4 backdrop-blur-md sm:px-6">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="lg:hidden" aria-label="Open dashboard menu">
                <Menu className="size-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-72 p-0">
              <SheetTitle className="sr-only">Dashboard navigation</SheetTitle>
              <SidebarNav user={user} onNavigate={() => setOpen(false)} />
            </SheetContent>
          </Sheet>
          <p className="hidden font-heading text-lg font-bold sm:block">Hello, {user.name.split(" ")[0]} 👋</p>
          <div className="ml-auto flex items-center gap-1.5">
            <Button variant="ghost" size="sm" asChild>
              <Link href="/">
                <Home /> <span className="hidden md:inline">Back to site</span>
              </Link>
            </Button>
            <ThemeToggle />
            <NotificationBell items={notifications} unread={unread} allHref={NOTIFICATION_PAGE[user.role]} />
            <UserMenu user={user} />
          </div>
        </header>
        <main className="w-full flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
      {user.role === "CUSTOMER" && <ChatWidget />}
    </div>
  )
}
