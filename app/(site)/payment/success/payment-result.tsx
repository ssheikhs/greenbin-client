"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { CheckCircle2, Clock, Loader2, XCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cancelPaymentAction, verifyPaymentAction } from "@/lib/actions/payments"
import { formatMoney } from "@/lib/format"
import type { Payment } from "@/lib/types"

type State = { kind: "loading" } | { kind: "done"; payment: Payment } | { kind: "error"; message: string }

// The page never trusts the URL. It asks our server, which asks Stripe.
export function PaymentResult({ sessionId, mode }: { sessionId: string; mode: "success" | "cancel" }) {
  const [state, setState] = useState<State>({ kind: "loading" })
  const ran = useRef(false)

  useEffect(() => {
    if (ran.current) return
    ran.current = true
    const run = async () => {
      if (!sessionId) return setState({ kind: "error", message: "Payment session is missing." })
      const res = mode === "success" ? await verifyPaymentAction(sessionId) : await cancelPaymentAction(sessionId)
      if (!res.ok || !res.data) return setState({ kind: "error", message: res.message || "Could not check the payment." })
      setState({ kind: "done", payment: res.data })
    }
    run()
  }, [sessionId, mode])

  if (state.kind === "loading") {
    return (
      <div className="text-center">
        <Loader2 className="mx-auto size-14 animate-spin text-primary" />
        <h1 className="mt-4 text-2xl font-extrabold">Checking your payment...</h1>
        <p className="mt-2 text-muted-foreground">Please don&apos;t close this page. We are confirming with Stripe.</p>
      </div>
    )
  }

  if (state.kind === "error") {
    return (
      <div className="text-center">
        <XCircle className="mx-auto size-16 text-destructive" />
        <h1 className="mt-4 text-2xl font-extrabold">We couldn&apos;t confirm this payment</h1>
        <p className="mt-2 text-muted-foreground">{state.message}</p>
        <Button asChild className="mt-6">
          <Link href="/dashboard/payments">Go to payment history</Link>
        </Button>
      </div>
    )
  }

  const p = state.payment
  const paid = p.status === "PAID"
  const pending = p.status === "PENDING"

  return (
    <div className="text-center">
      {paid ? (
        <CheckCircle2 className="mx-auto size-16 text-primary" />
      ) : pending ? (
        <Clock className="mx-auto size-16 text-amber-500" />
      ) : (
        <XCircle className="mx-auto size-16 text-destructive" />
      )}
      <h1 className="mt-4 text-2xl font-extrabold">
        {paid ? "Payment successful!" : pending ? "Payment is still processing" : "Payment was not completed"}
      </h1>
      <p className="mt-2 text-muted-foreground">
        {paid
          ? `We received ${formatMoney(p.amount)} for ${p.requestNumber}. Thank you for recycling with GreenBin!`
          : pending
            ? "Stripe has not confirmed the payment yet. Refresh this page in a moment."
            : `No money was taken for ${p.requestNumber}. You can try again from the request page.`}
      </p>
      {paid && p.transactionId && (
        <p className="mt-3 text-xs text-muted-foreground">
          Transaction ID: <span className="font-mono">{p.transactionId}</span>
        </p>
      )}
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Button asChild>
          <Link href={`/dashboard/requests/${p.request}`}>{paid ? "View request" : "Try again"}</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/dashboard/payments">Payment history</Link>
        </Button>
      </div>
    </div>
  )
}
