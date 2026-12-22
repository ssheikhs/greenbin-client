"use server"

import { revalidatePath } from "next/cache"
import { apiSend } from "@/lib/core/server"
import type { CollectionRequest } from "@/lib/types"

const refresh = (id?: string) => {
  revalidatePath("/dashboard", "layout")
  revalidatePath("/operator", "layout")
  revalidatePath("/admin", "layout")
  if (id) revalidatePath(`/dashboard/requests/${id}`)
}

export type CreateRequestPayload = {
  items: { category: string; estimatedWeight: number; description?: string; wasteImage?: string }[]
  pickup: {
    address: string
    area: string
    preferredDate: string
    preferredTimeSlot: string
    instructions?: string
  }
}

export async function createRequestAction(payload: CreateRequestPayload) {
  const res = await apiSend<CollectionRequest>("/requests", "POST", payload)
  if (res.ok) refresh()
  return res
}

export async function cancelRequestAction(id: string, reason?: string) {
  const res = await apiSend(`/requests/${id}/cancel`, "PATCH", { reason })
  if (res.ok) refresh(id)
  return res
}

// ---------- admin ----------

export async function approveRequestAction(id: string, operatorId: string) {
  const res = await apiSend(`/requests/${id}/approve`, "PATCH", { operatorId })
  if (res.ok) refresh(id)
  return res
}

export async function rejectRequestAction(id: string, reason: string) {
  const res = await apiSend(`/requests/${id}/reject`, "PATCH", { reason })
  if (res.ok) refresh(id)
  return res
}

export async function deleteRequestAction(id: string) {
  const res = await apiSend(`/requests/${id}`, "DELETE")
  if (res.ok) refresh()
  return res
}

// ---------- operator ----------

export async function scheduleRequestAction(id: string, date: string, timeSlot: string) {
  const res = await apiSend(`/requests/${id}/schedule`, "PATCH", { date, timeSlot })
  if (res.ok) refresh(id)
  return res
}

export async function collectRequestAction(
  id: string,
  payload: { items: { itemId: string; actualWeight: number }[]; notes?: string; proofImage?: string }
) {
  const res = await apiSend<CollectionRequest>(`/requests/${id}/collect`, "PATCH", payload)
  if (res.ok) refresh(id)
  return res
}

export async function confirmFeeAction(id: string) {
  const res = await apiSend(`/requests/${id}/confirm-fee`, "PATCH")
  if (res.ok) refresh(id)
  return res
}

export async function recordRecyclingAction(
  id: string,
  itemId: string,
  payload: {
    recyclableWeight: number
    nonRecyclableWeight: number
    recyclingCenter?: string
    processingNotes: string
  }
) {
  const res = await apiSend(`/requests/${id}/items/${itemId}/recycling`, "PATCH", payload)
  if (res.ok) refresh(id)
  return res
}

export async function completeRequestAction(id: string) {
  const res = await apiSend(`/requests/${id}/complete`, "PATCH")
  if (res.ok) refresh(id)
  return res
}
