import { DashboardShell } from "@/components/dashboard/dashboard-shell"
import { requireRole } from "@/lib/core/server"
import { getNotifications } from "@/lib/api/user"
import type { Role } from "@/lib/constants"

// Guards a whole dashboard area by role and renders the shared shell
export async function RoleLayout({ role, path, children }: { role: Role; path: string; children: React.ReactNode }) {
  const session = await requireRole(role, path)
  const notifications = await getNotifications({ limit: "6" })
  const unread = notifications.meta?.unread ?? 0

  return (
    <DashboardShell
      user={{ name: session.user.name, email: session.user.email, image: session.user.image, role }}
      notifications={notifications.data ?? []}
      unread={unread}
    >
      {children}
    </DashboardShell>
  )
}
