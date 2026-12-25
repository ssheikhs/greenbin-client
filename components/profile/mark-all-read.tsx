"use client"

import { useTransition } from "react"
import { useRouter } from "next/navigation"
import { CheckCheck, Loader2 } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { markAllNotificationsReadAction } from "@/lib/actions/user"

export function MarkAllRead() {
  const router = useRouter()
  const [pending, start] = useTransition()
  return (
    <Button
      variant="outline"
      disabled={pending}
      onClick={() =>
        start(async () => {
          const res = await markAllNotificationsReadAction()
          if (!res.ok) return void toast.error(res.message)
          toast.success("All notifications marked as read")
          router.refresh()
        })
      }
    >
      {pending ? <Loader2 className="animate-spin" /> : <CheckCheck />} Mark all as read
    </Button>
  )
}
