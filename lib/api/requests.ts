import "server-only"
import { apiGet } from "@/lib/core/server"
import type { CollectionRequest } from "@/lib/types"

type Query = Record<string, string | undefined>

export const getMyRequests = (query: Query) =>
  apiGet<CollectionRequest[]>("/requests/my", { auth: true, query })

export const getAssignedRequests = (query: Query) =>
  apiGet<CollectionRequest[]>("/requests/assigned", { auth: true, query })

export const getAllRequests = (query: Query) =>
  apiGet<CollectionRequest[]>("/requests", { auth: true, query })

export const getRequest = (id: string) => apiGet<CollectionRequest>(`/requests/${id}`, { auth: true })
