import "server-only"
import { cache } from "react"
import { headers } from "next/headers"
import { redirect } from "next/navigation"
import { auth, ensureDb } from "@/lib/auth"
import { roleHome, type Role } from "@/lib/constants"
import type { Meta } from "@/lib/types"

export const API_URL = (process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000").replace(/\/$/, "")
const api = (path: string) => `${API_URL}/api/v1${path}`

export type ApiResult<T> = {
  ok: boolean
  data?: T
  meta?: Meta
  message?: string
  status?: number
}

export type ActionResult<T = unknown> = {
  ok: boolean
  message?: string
  details?: Record<string, string>
  data?: T
}

export const getSession = cache(async () => {
  // read headers first so pages using the session are always rendered per request
  const requestHeaders = await headers()
  await ensureDb()
  return auth.api.getSession({ headers: requestHeaders })
})

// Short-lived JWT signed by Better Auth. One token per request is enough.
export const getToken = cache(async () => {
  const session = await getSession()
  if (!session) redirect("/login")
  const { token } = await auth.api.getToken({ headers: await headers() })
  return token
})

// ---------- reads (server components) ----------

type FetchOptions = { auth?: boolean; revalidate?: number; query?: Record<string, string | undefined> }

const withQuery = (path: string, query?: FetchOptions["query"]) => {
  if (!query) return path
  const params = new URLSearchParams()
  Object.entries(query).forEach(([key, value]) => {
    if (value) params.set(key, value)
  })
  const qs = params.toString()
  return qs ? `${path}?${qs}` : path
}

export const apiGet = async <T>(path: string, options: FetchOptions = {}): Promise<ApiResult<T>> => {
  const init: RequestInit & { next?: { revalidate: number } } = {}
  if (options.auth) {
    init.headers = { authorization: `Bearer ${await getToken()}` }
    init.cache = "no-store"
  } else if (options.revalidate !== undefined) {
    init.next = { revalidate: options.revalidate }
  } else {
    init.cache = "no-store"
  }

  let res: Response
  try {
    res = await fetch(api(withQuery(path, options.query)), init)
  } catch {
    return { ok: false, status: 503, message: "Could not reach the GreenBin server. Please try again." }
  }

  if (options.auth && res.status === 401) redirect("/unauthorized")
  if (options.auth && res.status === 403) redirect("/access-denied")

  const body = await res.json().catch(() => ({}))
  if (!res.ok) return { ok: false, status: res.status, message: body.message || "Something went wrong" }
  return { ok: true, status: res.status, data: body.data as T, meta: body.meta }
}

// ---------- writes (server actions) ----------

export const apiSend = async <T>(
  path: string,
  method: "POST" | "PATCH" | "PUT" | "DELETE",
  data?: unknown
): Promise<ActionResult<T>> => {
  const token = await getToken()
  let res: Response
  try {
    res = await fetch(api(path), {
      method,
      headers: { "content-type": "application/json", authorization: `Bearer ${token}` },
      body: data === undefined ? undefined : JSON.stringify(data),
      cache: "no-store",
    })
  } catch {
    return { ok: false, message: "Could not reach the GreenBin server. Please try again." }
  }
  if (res.status === 401) redirect("/login")

  const body = await res.json().catch(() => ({}))
  if (!res.ok) return { ok: false, message: body.message || "Something went wrong", details: body.details }
  return { ok: true, message: body.message, data: body.data as T }
}

export const apiUpload = async (formData: FormData, folder: string): Promise<ActionResult<{ url: string }>> => {
  const token = await getToken()
  try {
    const res = await fetch(api(`/uploads/image?folder=${folder}`), {
      method: "POST",
      headers: { authorization: `Bearer ${token}` },
      body: formData,
    })
    const body = await res.json().catch(() => ({}))
    if (!res.ok) return { ok: false, message: body.message || "Image upload failed" }
    return { ok: true, data: body.data }
  } catch {
    return { ok: false, message: "Could not reach the GreenBin server. Please try again." }
  }
}

// ---------- guards ----------

export const requireUser = async (callbackPath = "/") => {
  const session = await getSession()
  if (!session) redirect(`/login?redirect=${encodeURIComponent(callbackPath)}`)
  if ((session.user as { status?: string }).status === "INACTIVE") redirect("/access-denied?reason=inactive")
  return session
}

// Pages for one role. Logged-out users go to login, other roles see "Access denied".
export const requireRole = async (role: Role, callbackPath: string) => {
  const session = await requireUser(callbackPath)
  if (session.user.role !== role) redirect(`/access-denied?home=${encodeURIComponent(roleHome(session.user.role))}`)
  return session
}
