import type { Metadata } from "next"
import { redirect } from "next/navigation"
import { AuthShell } from "@/components/auth/auth-shell"
import { getSession } from "@/lib/core/server"
import { roleHome } from "@/lib/constants"
import { safeRedirect } from "@/lib/redirect"
import { LoginForm } from "./login-form"

export const metadata: Metadata = { title: "Login" }

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ redirect?: string }> }) {
  const session = await getSession()
  if (session) redirect(roleHome(session.user.role))
  const params = await searchParams

  return (
    <AuthShell title="Welcome back" subtitle="Log in to request pickups and track your collections">
      <LoginForm redirect={safeRedirect(params.redirect)} />
    </AuthShell>
  )
}
