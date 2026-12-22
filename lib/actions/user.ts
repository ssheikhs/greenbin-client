"use server"

import { revalidatePath } from "next/cache"
import { apiSend, apiUpload, API_URL } from "@/lib/core/server"
import { IMAGE_TYPES, MAX_IMAGE_SIZE } from "@/lib/constants"
import type { Profile } from "@/lib/types"

export async function updateProfileAction(payload: {
  name?: string
  phone?: string
  image?: string
  address?: string
  city?: string
}) {
  const res = await apiSend<Profile>("/users/me", "PATCH", payload)
  if (res.ok) revalidatePath("/", "layout")
  return res
}

const FOLDERS = ["categories", "profiles", "waste", "proofs"]

export async function uploadImageAction(formData: FormData) {
  const file = formData.get("image")
  const folder = String(formData.get("folder") ?? "")
  if (!(file instanceof File) || file.size === 0) return { ok: false, message: "Choose an image" }
  if (!IMAGE_TYPES.includes(file.type)) return { ok: false, message: "Only JPG, PNG or WEBP images are allowed" }
  if (file.size > MAX_IMAGE_SIZE) return { ok: false, message: "Image must be 2 MB or smaller" }

  const body = new FormData()
  body.append("image", file)
  return apiUpload(body, FOLDERS.includes(folder) ? folder : "profiles")
}

export async function markNotificationReadAction(id: string) {
  const res = await apiSend(`/notifications/${id}/read`, "PATCH")
  if (res.ok) revalidatePath("/", "layout")
  return res
}

export async function markAllNotificationsReadAction() {
  const res = await apiSend("/notifications/read-all", "PATCH")
  if (res.ok) revalidatePath("/", "layout")
  return res
}

export async function suggestCategoriesAction(description: string) {
  try {
    const res = await fetch(`${API_URL}/api/v1/ai/suggest-category`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ description }),
      cache: "no-store",
    })
    const body = await res.json().catch(() => ({}))
    if (!res.ok) return { ok: false as const, message: (body.message as string) || "AI suggestion failed" }
    return {
      ok: true as const,
      data: body.data as { suggestions: { categoryId: string; name: string; reason: string }[]; tip: string },
    }
  } catch {
    return { ok: false as const, message: "Could not reach the AI assistant" }
  }
}
