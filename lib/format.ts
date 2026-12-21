import { CURRENCY } from "@/lib/constants"

export const formatMoney = (value?: number | null) =>
  value === null || value === undefined
    ? "—"
    : `${CURRENCY} ${value.toLocaleString("en-US", { minimumFractionDigits: 0, maximumFractionDigits: 2 })}`

export const formatKg = (value?: number | null) =>
  value === null || value === undefined
    ? "—"
    : `${value.toLocaleString("en-US", { maximumFractionDigits: 2 })} kg`

export const formatDate = (value?: string | Date | null) =>
  value
    ? new Date(value).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })
    : "—"

export const formatDateTime = (value?: string | Date | null) =>
  value
    ? new Date(value).toLocaleString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
        hour: "numeric",
        minute: "2-digit",
      })
    : "—"

// dates sent to the API as YYYY-MM-DD (local day)
export const toDateInput = (value: Date = new Date()) => {
  const offset = value.getTimezoneOffset() * 60000
  return new Date(value.getTime() - offset).toISOString().slice(0, 10)
}

export const timeAgo = (value: string) => {
  const diff = Date.now() - new Date(value).getTime()
  const minutes = Math.round(diff / 60000)
  if (minutes < 1) return "just now"
  if (minutes < 60) return `${minutes}m ago`
  const hours = Math.round(minutes / 60)
  if (hours < 24) return `${hours}h ago`
  const days = Math.round(hours / 24)
  if (days < 7) return `${days}d ago`
  return formatDate(value)
}

export const titleCase = (value: string) =>
  value
    .toLowerCase()
    .split("_")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ")

export const initials = (name?: string | null) =>
  (name ?? "U")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join("")
