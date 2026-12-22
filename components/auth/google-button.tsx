"use client"

import { useState } from "react"
import { Loader2 } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { GoogleIcon } from "@/components/shared/social-icons"
import { signIn } from "@/lib/auth-client"

export function GoogleButton({ redirect, label = "Continue with Google" }: { redirect?: string; label?: string }) {
  const [loading, setLoading] = useState(false)

  const onClick = async () => {
    setLoading(true)
    // after Google we land on /auth/continue, which sends the user to the right dashboard
    const next = `/auth/continue${redirect ? `?redirect=${encodeURIComponent(redirect)}` : ""}`
    const { error } = await signIn.social({
      provider: "google",
      callbackURL: next,
      errorCallbackURL: "/login?error=google",
    })
    if (error) {
      setLoading(false)
      toast.error(error.message || "Google login failed")
    }
  }

  return (
    <Button type="button" variant="outline" className="h-11 w-full" onClick={onClick} disabled={loading}>
      {loading ? <Loader2 className="animate-spin" /> : <GoogleIcon className="size-5" />}
      {label}
    </Button>
  )
}
