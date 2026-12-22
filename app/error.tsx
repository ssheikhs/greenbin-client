"use client"

import { useEffect } from "react"
import Link from "next/link"
import { RotateCcw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ErrorScreen } from "@/components/shared/error-screen"

// custom 500 page for unexpected errors
export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <ErrorScreen
      code="500"
      title="Something went wrong"
      message="An unexpected error happened on our side. Please try again — if it keeps happening, contact support@greenbin.com."
    >
      <Button size="lg" onClick={reset}>
        <RotateCcw /> Try again
      </Button>
      <Button asChild size="lg" variant="outline">
        <Link href="/">Back to home</Link>
      </Button>
    </ErrorScreen>
  )
}
