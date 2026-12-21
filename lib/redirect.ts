// only allow redirects to our own pages (no "//evil.com" or full URLs)
export const safeRedirect = (value?: string | null) =>
  value && value.startsWith("/") && !value.startsWith("//") ? value : null

// a logged-in user should only be sent to pages their role can open
export const redirectForRole = (role: string | null | undefined, target: string | null, home: string) => {
  if (!target) return home
  if (target.startsWith("/admin") && role !== "ADMIN") return home
  if (target.startsWith("/operator") && role !== "OPERATOR") return home
  if (target.startsWith("/dashboard") && role !== "CUSTOMER") return home
  return target
}
