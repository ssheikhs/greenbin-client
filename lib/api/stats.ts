import "server-only"
import { apiGet } from "@/lib/core/server"
import type { AdminStats, CustomerStats, OperatorStats } from "@/lib/types"

export const getCustomerStats = () => apiGet<CustomerStats>("/stats/customer", { auth: true })
export const getOperatorStats = () => apiGet<OperatorStats>("/stats/operator", { auth: true })
export const getAdminStats = () => apiGet<AdminStats>("/stats/admin", { auth: true })
