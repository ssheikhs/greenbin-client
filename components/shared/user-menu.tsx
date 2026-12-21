"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { LayoutDashboard, LogOut, UserRound } from "lucide-react"
import { toast } from "sonner"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Badge } from "@/components/ui/badge"
import { signOut } from "@/lib/auth-client"
import { ROLE_LABEL, roleHome, type Role } from "@/lib/constants"
import { initials } from "@/lib/format"

export type MenuUser = { name: string; email: string; image?: string | null; role?: string | null }

export const profilePath = (role?: string | null) =>
  role === "ADMIN" ? "/admin/profile" : role === "OPERATOR" ? "/operator/profile" : "/dashboard/profile"

export function UserMenu({ user }: { user: MenuUser }) {
  const router = useRouter()
  const role = (user.role as Role) || "CUSTOMER"

  const logout = async () => {
    await signOut({
      fetchOptions: {
        onSuccess: () => {
          toast.success("Logged out. See you soon!")
          router.push("/")
          router.refresh()
        },
        onError: () => {
          toast.error("Could not log out. Please try again.")
        },
      },
    })
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        className="cursor-pointer rounded-full ring-primary/30 transition hover:ring-4 focus-visible:ring-4 focus-visible:outline-none"
        aria-label="Open profile menu"
      >
        <Avatar className="size-10 border-2 border-primary/30">
          <AvatarImage src={user.image || undefined} alt={user.name} />
          <AvatarFallback>{initials(user.name)}</AvatarFallback>
        </Avatar>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-64">
        <DropdownMenuLabel className="flex flex-col gap-1">
          <span className="truncate">{user.name}</span>
          <span className="truncate text-xs font-normal text-muted-foreground">{user.email}</span>
          <Badge variant="secondary" className="mt-1">
            {ROLE_LABEL[role]}
          </Badge>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <Link href={roleHome(role)}>
            <LayoutDashboard /> Dashboard
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <Link href={profilePath(role)}>
            <UserRound /> Profile
          </Link>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive" onSelect={logout}>
          <LogOut /> Logout
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
