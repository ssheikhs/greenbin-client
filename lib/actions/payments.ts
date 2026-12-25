"use server"

import { revalidatePath } from "next/cache"
import { apiSend } from "@/lib/core/server"
import type { Payment } from "@/lib/types"

// creates a Stripe Checkout session on the Express server and returns its URL
export async function startCheckoutAction(requestId: string) {
  return apiSend<{ url: string; sessionId: string }>("/payments/checkout", "POST", { requestId })
}

// the success page never trusts the URL - the server asks Stripe directly
export async function verifyPaymentAction(sessionId: string) {
  const res = await apiSend<Payment>("/payments/verify", "POST", { sessionId })
  if (res.ok) revalidatePath("/dashboard", "layout")
  return res
}

export async function cancelPaymentAction(sessionId: string) {
  const res = await apiSend<Payment>("/payments/cancel", "POST", { sessionId })
  if (res.ok) revalidatePath("/dashboard", "layout")
  return res
}
