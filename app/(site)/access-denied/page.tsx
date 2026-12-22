import type { Metadata } from "next"
import Link from "next/link"
import { LayoutDashboard } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ErrorScreen } from "@/components/shared/error-screen"
import { safeRedirect } from "@/lib/redirect"

export const metadata: Metadata = { title: "Access denied" }

export default async function AccessDeniedPage({
  searchParams,
}: {
  searchParams: Promise<{ home?: string; reason?: string }>
}) {
  const params = await searchParams
  const home = safeRedirect(params.home)
  const inactive = params.reason === "inactive"

  return (
    <ErrorScreen
      code="403"
      title={inactive ? "Your account is deactivated" : "Access denied"}
      message={
        inactive
          ? "This account has been deactivated by the GreenBin admin. Please contact support@greenbin.com."
          : "You don't have permission to open this page. It belongs to a different type of account."
      }
    >
      {home && (
        <Button asChild size="lg">
          <Link href={home}>
            <LayoutDashboard /> Go to my dashboard
          </Link>
        </Button>
      )}
      <Button asChild size="lg" variant="outline">
        <Link href="/">Back to home</Link>
      </Button>
    </ErrorScreen>
  )
}
