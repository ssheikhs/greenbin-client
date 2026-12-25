"use server"

import { revalidatePath } from "next/cache"
import { apiSend } from "@/lib/core/server"

const refresh = (path: string) => {
  revalidatePath(path)
  revalidatePath("/admin/dashboard")
  revalidatePath("/", "layout")
}

// ---------- categories ----------

export type CategoryPayload = {
  name: string
  description: string
  image: string
  pricePerKg: number
  examples: string[]
  isActive: boolean
}

export async function saveCategoryAction(payload: CategoryPayload, id?: string) {
  const res = id
    ? await apiSend(`/categories/${id}`, "PATCH", payload)
    : await apiSend("/categories", "POST", payload)
  if (res.ok) refresh("/admin/categories")
  return res
}

export async function toggleCategoryAction(id: string, isActive: boolean) {
  const res = await apiSend(`/categories/${id}`, "PATCH", { isActive })
  if (res.ok) refresh("/admin/categories")
  return res
}

export async function deleteCategoryAction(id: string) {
  const res = await apiSend(`/categories/${id}`, "DELETE")
  if (res.ok) refresh("/admin/categories")
  return res
}

// ---------- service areas ----------

export type AreaPayload = { name: string; city: string; description: string; isActive: boolean }

export async function saveAreaAction(payload: AreaPayload, id?: string) {
  const res = id ? await apiSend(`/areas/${id}`, "PATCH", payload) : await apiSend("/areas", "POST", payload)
  if (res.ok) refresh("/admin/areas")
  return res
}

export async function toggleAreaAction(id: string, isActive: boolean) {
  const res = await apiSend(`/areas/${id}`, "PATCH", { isActive })
  if (res.ok) refresh("/admin/areas")
  return res
}

export async function deleteAreaAction(id: string) {
  const res = await apiSend(`/areas/${id}`, "DELETE")
  if (res.ok) refresh("/admin/areas")
  return res
}

// ---------- recycling centers ----------

export type CenterPayload = {
  name: string
  address: string
  city: string
  phone: string
  acceptedCategories: string[]
  isActive: boolean
}

export async function saveCenterAction(payload: CenterPayload, id?: string) {
  const res = id
    ? await apiSend(`/recycling-centers/${id}`, "PATCH", payload)
    : await apiSend("/recycling-centers", "POST", payload)
  if (res.ok) refresh("/admin/recycling-centers")
  return res
}

export async function toggleCenterAction(id: string, isActive: boolean) {
  const res = await apiSend(`/recycling-centers/${id}`, "PATCH", { isActive })
  if (res.ok) refresh("/admin/recycling-centers")
  return res
}

export async function deleteCenterAction(id: string) {
  const res = await apiSend(`/recycling-centers/${id}`, "DELETE")
  if (res.ok) refresh("/admin/recycling-centers")
  return res
}

// ---------- operators ----------

export async function createOperatorAction(payload: {
  name: string
  email: string
  phone: string
  password: string
}) {
  const res = await apiSend("/admin/operators", "POST", payload)
  if (res.ok) refresh("/admin/operators")
  return res
}

export async function updateOperatorAction(id: string, payload: { name: string; phone: string }) {
  const res = await apiSend(`/admin/operators/${id}`, "PATCH", payload)
  if (res.ok) {
    refresh("/admin/operators")
    revalidatePath(`/admin/operators/${id}`)
  }
  return res
}

export async function setOperatorStatusAction(id: string, status: "ACTIVE" | "INACTIVE") {
  const res = await apiSend(`/admin/operators/${id}/status`, "PATCH", { status })
  if (res.ok) {
    refresh("/admin/operators")
    revalidatePath(`/admin/operators/${id}`)
  }
  return res
}

export async function deleteOperatorAction(id: string) {
  const res = await apiSend(`/admin/operators/${id}`, "DELETE")
  if (res.ok) refresh("/admin/operators")
  return res
}
