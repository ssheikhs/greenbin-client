"use client"

import { useRouter } from "next/navigation"
import { PackageCheck } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { ConfirmAction } from "@/components/shared/confirm-action"
import { completeRequestAction } from "@/lib/actions/requests"

export function CompleteButton({ requestId, ready }: { requestId: string; ready: boolean }) {
  const router = useRouter()
  return (
    <ConfirmAction
      title="Mark this request as completed?"
      description="All waste categories are processed. The customer will be notified and the recycling summary will be shared."
      confirmLabel="Complete request"
      onConfirm={async () => {
        const res = await completeRequestAction(requestId)
        if (!res.ok) return void toast.error(res.message)
        toast.success("Request completed")
        router.refresh()
      }}
      trigger={
        <Button disabled={!ready}>
          <PackageCheck /> Mark as completed
        </Button>
      }
    />
  )
}
