"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Loader2, LogIn } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Field } from "@/components/shared/field"
import { OrDivider } from "@/components/auth/auth-shell"
import { GoogleButton } from "@/components/auth/google-button"
import { PasswordInput } from "@/components/auth/password-input"
import { signIn } from "@/lib/auth-client"
import { roleHome } from "@/lib/constants"
import { redirectForRole } from "@/lib/redirect"

type Errors = Partial<Record<"email" | "password", string>>

const DEMO = [
  { label: "Customer", email: "customer@greenbin.com", password: "Customer@123" },
  { label: "Operator", email: "operator@greenbin.com", password: "Operator@123" },
  { label: "Admin", email: "admin@greenbin.com", password: "Admin@123" },
]

export function LoginForm({ redirect }: { redirect: string | null }) {
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [errors, setErrors] = useState<Errors>({})
  const [loading, setLoading] = useState(false)

  const validate = () => {
    const next: Errors = {}
    if (!/^\S+@\S+\.\S+$/.test(email)) next.email = "Enter a valid email address"
    if (!password) next.password = "Enter your password"
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    setLoading(true)
    const { data, error } = await signIn.email({ email: email.trim(), password })
    if (error) {
      setLoading(false)
      toast.error(error.status === 401 ? "Wrong email or password" : error.message || "Login failed")
      return
    }
    const role = data?.user.role
    toast.success(`Welcome back, ${data?.user.name.split(" ")[0]}!`)
    router.push(redirectForRole(role, redirect, roleHome(role)))
    router.refresh()
  }

  return (
    <>
      <form onSubmit={onSubmit} noValidate className="space-y-5">
        <Field id="email" label="Email address" error={errors.email} required>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={Boolean(errors.email)}
          />
        </Field>
        <Field id="password" label="Password" error={errors.password} required>
          <PasswordInput
            id="password"
            autoComplete="current-password"
            placeholder="Your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            aria-invalid={Boolean(errors.password)}
          />
        </Field>
        <Button type="submit" className="h-11 w-full" disabled={loading}>
          {loading ? <Loader2 className="animate-spin" /> : <LogIn />} Login
        </Button>
      </form>
      <OrDivider />
      <GoogleButton redirect={redirect ?? undefined} />

      <div className="mt-6 rounded-2xl border border-dashed p-4">
        <p className="mb-2 text-xs font-bold tracking-wider text-muted-foreground uppercase">Demo accounts</p>
        <div className="grid grid-cols-3 gap-2">
          {DEMO.map((d) => (
            <Button
              key={d.label}
              type="button"
              size="sm"
              variant="secondary"
              onClick={() => {
                setEmail(d.email)
                setPassword(d.password)
                setErrors({})
              }}
            >
              {d.label}
            </Button>
          ))}
        </div>
      </div>

      <p className="mt-6 text-center text-sm text-muted-foreground">
        New to GreenBin?{" "}
        <Link
          href={`/register${redirect ? `?redirect=${encodeURIComponent(redirect)}` : ""}`}
          className="font-semibold text-primary hover:underline"
        >
          Create an account
        </Link>
      </p>
    </>
  )
}
