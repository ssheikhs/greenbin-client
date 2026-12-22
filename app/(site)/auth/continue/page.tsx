import { redirect } from "next/navigation"
import { getSession } from "@/lib/core/server"
import { roleHome } from "@/lib/constants"
import { redirectForRole, safeRedirect } from "@/lib/redirect"

// Google login lands here, then we send the user to the dashboard for their role
export default async function ContinuePage({ searchParams }: { searchParams: Promise<{ redirect?: string }> }) {
  const session = await getSession()
  if (!session) redirect("/login")
  const params = await searchParams
  const role = session.user.role
  redirect(redirectForRole(role, safeRedirect(params.redirect), roleHome(role)))
}
