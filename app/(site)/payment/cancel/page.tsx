import type { Metadata } from "next"
import { requireRole } from "@/lib/core/server"
import { PaymentResult } from "../success/payment-result"

export const metadata: Metadata = { title: "Payment cancelled" }

export default async function PaymentCancelPage({ searchParams }: { searchParams: Promise<{ session_id?: string }> }) {
  const { session_id = "" } = await searchParams
  await requireRole("CUSTOMER", `/payment/cancel?session_id=${session_id}`)
  return (
    <section className="container-page grid min-h-[60vh] place-items-center py-16">
      <div className="w-full max-w-lg rounded-3xl border bg-card p-8 shadow-sm">
        <PaymentResult sessionId={session_id} mode="cancel" />
      </div>
    </section>
  )
}
