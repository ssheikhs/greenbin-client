import type { Metadata } from "next"
import { requireRole } from "@/lib/core/server"
import { PaymentResult } from "./payment-result"

export const metadata: Metadata = { title: "Payment result" }

export default async function PaymentSuccessPage({ searchParams }: { searchParams: Promise<{ session_id?: string }> }) {
  const { session_id = "" } = await searchParams
  await requireRole("CUSTOMER", `/payment/success?session_id=${session_id}`)
  return (
    <section className="container-page grid min-h-[60vh] place-items-center py-16">
      <div className="w-full max-w-lg rounded-3xl border bg-card p-8 shadow-sm">
        <PaymentResult sessionId={session_id} mode="success" />
      </div>
    </section>
  )
}
