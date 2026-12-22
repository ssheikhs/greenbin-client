"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  Bell,
  ClipboardList,
  CreditCard,
  Factory,
  LayoutDashboard,
  MapPinned,
  PlusCircle,
  Recycle,
  Shapes,
  Truck,
  UserRound,
  UsersRound,
  type LucideIcon,
} from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Logo } from "@/components/shared/logo"
import { ROLE_LABEL, type Role } from "@/lib/constants"
import { initials } from "@/lib/format"
import { cn } from "@/lib/utils"

type NavItem = { href: string; label: string; icon: LucideIcon }

export const NAV: Record<Role, NavItem[]> = {
  CUSTOMER: [
    { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
    { href: "/dashboard/request-pickup", label: "Request Pickup", icon: PlusCircle },
    { href: "/dashboard/requests", label: "My Requests", icon: ClipboardList },
    { href: "/dashboard/payments", label: "Payment History", icon: CreditCard },
    { href: "/dashboard/notifications", label: "Notifications", icon: Bell },
    { href: "/dashboard/profile", label: "Profile", icon: UserRound },
  ],
  OPERATOR: [
    { href: "/operator/dashboard", label: "Overview", icon: LayoutDashboard },
    { href: "/operator/requests", label: "Assigned Requests", icon: Truck },
    { href: "/operator/recycling", label: "Sorting & Recycling", icon: Recycle },
    { href: "/operator/notifications", label: "Notifications", icon: Bell },
    { href: "/operator/profile", label: "Profile", icon: UserRound },
  ],
  ADMIN: [
    { href: "/admin/dashboard", label: "Overview", icon: LayoutDashboard },
    { href: "/admin/requests", label: "Collection Requests", icon: ClipboardList },
    { href: "/admin/categories", label: "Waste Categories", icon: Shapes },
    { href: "/admin/operators", label: "Operators", icon: UsersRound },
    { href: "/admin/areas", label: "Service Areas", icon: MapPinned },
    { href: "/admin/recycling-centers", label: "Recycling Centers", icon: Factory },
    { href: "/admin/payments", label: "Payments", icon: CreditCard },
    { href: "/admin/notifications", label: "Notifications", icon: Bell },
    { href: "/admin/profile", label: "Profile", icon: UserRound },
  ],
}

export type ShellUser = { name: string; email: string; image?: string | null; role: Role }

export function SidebarNav({ user, onNavigate }: { user: ShellUser; onNavigate?: () => void }) {
  const pathname = usePathname()
  const items = NAV[user.role]
  // the longest matching link wins, so nested pages highlight the right item
  const activeHref = items
    .filter((i) => pathname === i.href || pathname.startsWith(`${i.href}/`))
    .sort((a, b) => b.href.length - a.href.length)[0]?.href

  return (
    <div className="flex h-full flex-col">
      <div className="flex h-[72px] items-center border-b px-5">
        <Logo />
      </div>
      <p className="px-5 pt-6 pb-2 text-xs font-bold tracking-widest text-muted-foreground uppercase">
        {ROLE_LABEL[user.role]} panel
      </p>
      <nav className="flex-1 space-y-1 overflow-y-auto px-3">
        {items.map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            onClick={onNavigate}
            className={cn(
              "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition-colors",
              activeHref === href
                ? "bg-primary text-primary-foreground shadow-md shadow-primary/25"
                : "text-foreground/75 hover:bg-muted hover:text-foreground"
            )}
          >
            <Icon className="size-5" /> {label}
          </Link>
        ))}
      </nav>
      <div className="m-3 flex items-center gap-3 rounded-2xl border bg-muted/40 p-3">
        <Avatar className="size-11">
          <AvatarImage src={user.image || undefined} alt="" />
          <AvatarFallback>{initials(user.name)}</AvatarFallback>
        </Avatar>
        <div className="min-w-0">
          <p className="truncate text-sm font-bold">{user.name}</p>
          <p className="truncate text-xs text-muted-foreground">{user.email}</p>
        </div>
      </div>
    </div>
  )
}
