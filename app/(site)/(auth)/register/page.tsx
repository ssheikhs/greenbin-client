import type { Metadata } from "next"
import { redirect } from "next/navigation"
import { AuthShell } from "@/components/auth/auth-shell"
import { getSession } from "@/lib/core/server"
import { roleHome } from "@/lib/constants"
import { safeRedirect } from "@/lib/redirect"
import { RegisterForm } from "./register-form"

export const metadata: Metadata = { title: "Register" }

export default async function RegisterPage({ searchParams }: { searchParams: Promise<{ redirect?: string }> }) {
  const session = await getSession()
  if (session) redirect(roleHome(session.user.role))
  const params = await searchParams

  return (
    <AuthShell title="Create your account" subtitle="Free customer account — book your first pickup today">
      <RegisterForm redirect={safeRedirect(params.redirect)} />
    </AuthShell>
  )
}
