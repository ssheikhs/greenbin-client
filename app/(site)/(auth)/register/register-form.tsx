"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Loader2, UserPlus } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Field } from "@/components/shared/field"
import { OrDivider } from "@/components/auth/auth-shell"
import { GoogleButton } from "@/components/auth/google-button"
import { PasswordInput } from "@/components/auth/password-input"
import { signUp } from "@/lib/auth-client"
import { PASSWORD_HINT, PASSWORD_RULE, PHONE_RULE } from "@/lib/constants"
import { redirectForRole } from "@/lib/redirect"

type Form = { name: string; email: string; phone: string; password: string; confirm: string }
type Errors = Partial<Record<keyof Form, string>>

const EMPTY: Form = { name: "", email: "", phone: "", password: "", confirm: "" }

export function RegisterForm({ redirect }: { redirect: string | null }) {
  const router = useRouter()
  const [form, setForm] = useState<Form>(EMPTY)
  const [errors, setErrors] = useState<Errors>({})
  const [loading, setLoading] = useState(false)

  const set = (key: keyof Form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }))

  const validate = () => {
    const next: Errors = {}
    if (form.name.trim().length < 2) next.name = "Enter your full name"
    if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = "Enter a valid email address"
    if (!PHONE_RULE.test(form.phone.trim())) next.phone = "Enter a valid phone number, e.g. 01712345678"
    if (!PASSWORD_RULE.test(form.password)) next.password = PASSWORD_HINT
    if (form.confirm !== form.password) next.confirm = "Passwords do not match"
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    setLoading(true)
    // role is never sent - the server always creates a Customer account
    const { error } = await signUp.email({
      name: form.name.trim(),
      email: form.email.trim().toLowerCase(),
      password: form.password,
      phone: form.phone.trim(),
    })
    if (error) {
      setLoading(false)
      const message =
        error.code === "USER_ALREADY_EXISTS" || error.status === 422
          ? "An account with this email already exists"
          : error.message || "Registration failed"
      toast.error(message)
      if (message.includes("email")) setErrors({ email: message })
      return
    }
    toast.success("Account created! Welcome to GreenBin")
    router.push(redirectForRole("CUSTOMER", redirect, "/dashboard"))
    router.refresh()
  }

  return (
    <>
      <form onSubmit={onSubmit} noValidate className="space-y-4">
        <Field id="name" label="Full name" error={errors.name} required>
          <Input id="name" autoComplete="name" placeholder="Your full name" value={form.name} onChange={set("name")} aria-invalid={Boolean(errors.name)} />
        </Field>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field id="email" label="Email address" error={errors.email} required>
            <Input id="email" type="email" autoComplete="email" placeholder="you@example.com" value={form.email} onChange={set("email")} aria-invalid={Boolean(errors.email)} />
          </Field>
          <Field id="phone" label="Phone number" error={errors.phone} required>
            <Input id="phone" type="tel" autoComplete="tel" placeholder="01712345678" value={form.phone} onChange={set("phone")} aria-invalid={Boolean(errors.phone)} />
          </Field>
        </div>
        <Field id="password" label="Password" error={errors.password} hint={PASSWORD_HINT} required>
          <PasswordInput id="password" autoComplete="new-password" placeholder="Create a password" value={form.password} onChange={set("password")} aria-invalid={Boolean(errors.password)} />
        </Field>
        <Field id="confirm" label="Confirm password" error={errors.confirm} required>
          <PasswordInput id="confirm" autoComplete="new-password" placeholder="Repeat your password" value={form.confirm} onChange={set("confirm")} aria-invalid={Boolean(errors.confirm)} />
        </Field>
        <Button type="submit" className="h-11 w-full" disabled={loading}>
          {loading ? <Loader2 className="animate-spin" /> : <UserPlus />} Create account
        </Button>
      </form>
      <OrDivider />
      <GoogleButton redirect={redirect ?? undefined} label="Sign up with Google" />
      <p className="mt-6 text-center text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link href={`/login${redirect ? `?redirect=${encodeURIComponent(redirect)}` : ""}`} className="font-semibold text-primary hover:underline">
          Login
        </Link>
      </p>
    </>
  )
}
