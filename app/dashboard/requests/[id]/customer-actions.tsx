"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { CreditCard, Loader2, XCircle } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { ConfirmAction } from "@/components/shared/confirm-action"
import { cancelRequestAction } from "@/lib/actions/requests"
import { startCheckoutAction } from "@/lib/actions/payments"
import { CANCELLABLE } from "@/lib/constants"
import { formatMoney } from "@/lib/format"
import type { CollectionRequest } from "@/lib/types"

export function CustomerActions({ request }: { request: CollectionRequest }) {
  const router = useRouter()
  const [paying, setPaying] = useState(false)

  const canPay = request.status === "AWAITING_PAYMENT" && request.paymentStatus !== "PAID"

  const pay = async () => {
    setPaying(true)
    const res = await startCheckoutAction(request._id)
    if (!res.ok || !res.data) {
      setPaying(false)
      return toast.error(res.message || "Could not start the payment")
    }
    // go to the Stripe hosted checkout page
    window.location.href = res.data.url
  }

  return (
    <>
      {canPay && (
        <Button size="lg" onClick={pay} disabled={paying}>
          {paying ? <Loader2 className="animate-spin" /> : <CreditCard />}
          {paying ? "Redirecting to payment..." : `${request.paymentStatus === "FAILED" ? "Retry payment" : "Pay now"} · ${formatMoney(request.finalFee)}`}
        </Button>
      )}
      {CANCELLABLE.includes(request.status) && (
        <ConfirmAction
          title="Cancel this request?"
          description="The pickup will be cancelled and the operator will be notified. This cannot be undone."
          confirmLabel="Yes, cancel request"
          destructive
          onConfirm={async () => {
            const res = await cancelRequestAction(request._id)
            if (!res.ok) return void toast.error(res.message)
            toast.success("Request cancelled")
            router.refresh()
          }}
          trigger={
            <Button variant="outline" className="text-destructive">
              <XCircle /> Cancel request
            </Button>
          }
        />
      )}
    </>
  )
}
