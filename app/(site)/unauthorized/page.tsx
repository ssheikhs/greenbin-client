import type { Metadata } from "next"
import Link from "next/link"
import { LogIn } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ErrorScreen } from "@/components/shared/error-screen"

export const metadata: Metadata = { title: "Unauthorized" }

export default function UnauthorizedPage() {
  return (
    <ErrorScreen
      code="401"
      title="Please log in to continue"
      message="Your session is missing or has expired. Log in again to open this page."
    >
      <Button asChild size="lg">
        <Link href="/login">
          <LogIn /> Login
        </Link>
      </Button>
      <Button asChild size="lg" variant="outline">
        <Link href="/">Back to home</Link>
      </Button>
    </ErrorScreen>
  )
}
