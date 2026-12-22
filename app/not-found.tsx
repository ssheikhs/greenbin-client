import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ErrorScreen } from "@/components/shared/error-screen"

export default function NotFound() {
  return (
    <ErrorScreen
      code="404"
      title="This page went out with the trash"
      message="We couldn't find the page you were looking for. It may have been moved or the link may be wrong."
    >
      <Button asChild size="lg">
        <Link href="/">Back to home</Link>
      </Button>
      <Button asChild size="lg" variant="outline">
        <Link href="/waste-categories">Browse categories</Link>
      </Button>
    </ErrorScreen>
  )
}
