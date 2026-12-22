import "server-only"
import { apiGet } from "@/lib/core/server"
import type { Notification, Profile } from "@/lib/types"

export const getMyProfile = () => apiGet<Profile>("/users/me", { auth: true })

export const getNotifications = (query: Record<string, string | undefined> = {}) =>
  apiGet<Notification[]>("/notifications", { auth: true, query })
