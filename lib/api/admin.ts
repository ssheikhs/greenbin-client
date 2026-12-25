import "server-only"
import { apiGet } from "@/lib/core/server"
import type { Area, Category, Operator, RecyclingCenter } from "@/lib/types"

type Query = Record<string, string | undefined>

export const getAdminCategories = (query: Query) =>
  apiGet<Category[]>("/categories/admin/all", { auth: true, query })
export const getAdminAreas = (query: Query) => apiGet<Area[]>("/areas/admin/all", { auth: true, query })
export const getAdminCenters = (query: Query) =>
  apiGet<RecyclingCenter[]>("/recycling-centers/admin/all", { auth: true, query })
export const getOperators = (query: Query) => apiGet<Operator[]>("/admin/operators", { auth: true, query })
export const getOperator = (id: string) => apiGet<Operator>(`/admin/operators/${id}`, { auth: true })
export const getActiveOperators = () =>
  apiGet<Operator[]>("/admin/operators", { auth: true, query: { status: "ACTIVE", limit: "50", sortBy: "name", sortOrder: "asc" } })
