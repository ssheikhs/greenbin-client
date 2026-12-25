import "server-only"
import { apiGet } from "@/lib/core/server"
import type { Payment } from "@/lib/types"

type Query = Record<string, string | undefined>

export const getMyPayments = (query: Query) => apiGet<Payment[]>("/payments/my", { auth: true, query })
export const getAllPayments = (query: Query) => apiGet<Payment[]>("/payments", { auth: true, query })
export const getPayment = (id: string) => apiGet<Payment>(`/payments/${id}`, { auth: true })
