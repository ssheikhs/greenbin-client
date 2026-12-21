import "server-only"
import { apiGet } from "@/lib/core/server"
import type { Area, Category, PublicStats, RecyclingCenter } from "@/lib/types"

// public data is cached for a minute and refreshed in the background
export const getActiveCategories = () => apiGet<Category[]>("/categories", { revalidate: 60 })
export const getActiveCategory = (id: string) => apiGet<Category>(`/categories/${id}`, { revalidate: 60 })
export const getActiveAreas = () => apiGet<Area[]>("/areas", { revalidate: 60 })
export const getActiveCenters = () => apiGet<RecyclingCenter[]>("/recycling-centers", { revalidate: 60 })
export const getPublicStats = () => apiGet<PublicStats>("/stats/public", { revalidate: 300 })
