"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Loader2, Pencil, Power, PowerOff, Trash2, UserPlus } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { ConfirmAction } from "@/components/shared/confirm-action"
import { Field } from "@/components/shared/field"
import { PasswordInput } from "@/components/auth/password-input"
import { createOperatorAction, deleteOperatorAction, setOperatorStatusAction, updateOperatorAction } from "@/lib/actions/admin"
import { PASSWORD_HINT, PASSWORD_RULE, PHONE_RULE } from "@/lib/constants"
import type { Operator } from "@/lib/types"

export function CreateOperatorDialog() {
  const router = useRouter()
  const blank = { name: "", email: "", phone: "", password: "" }
  const [open, setOpen] = useState(false)
  const [form, setForm] = useState(blank)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [saving, setSaving] = useState(false)

  const save = async () => {
    const next: Record<string, string> = {}
    if (form.name.trim().length < 2) next.name = "Full name is required"
    if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = "Enter a valid email"
    if (!PHONE_RULE.test(form.phone.trim())) next.phone = "Enter a valid phone number"
    if (!PASSWORD_RULE.test(form.password)) next.password = PASSWORD_HINT
    setErrors(next)
    if (Object.keys(next).length) return
    setSaving(true)
    const res = await createOperatorAction({
      name: form.name.trim(),
      email: form.email.trim().toLowerCase(),
      phone: form.phone.trim(),
      password: form.password,
    })
    setSaving(false)
    if (!res.ok) {
      setErrors(res.details ?? (res.message?.includes("email") ? { email: res.message } : {}))
      return toast.error(res.message)
    }
    toast.success("Operator account created. Share the temporary password with them.")
    setOpen(false)
    setForm(blank)
    router.refresh()
  }

  return (
    <Dialog open={open} onOpenChange={(o) => !saving && setOpen(o)}>
      <DialogTrigger asChild>
        <Button>
          <UserPlus /> Create operator
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Create operator account</DialogTitle>
          <DialogDescription>Only admins can create operators. They log in with this email and temporary password.</DialogDescription>
        </DialogHeader>
        <div className="space-y-4">
          <Field id="op-name" label="Full name" error={errors.name} required>
            <Input id="op-name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </Field>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field id="op-email" label="Email" error={errors.email} required>
              <Input id="op-email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            </Field>
            <Field id="op-phone" label="Phone number" error={errors.phone} required>
              <Input id="op-phone" type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
            </Field>
          </div>
          <Field id="op-pass" label="Temporary password" error={errors.password} hint={PASSWORD_HINT} required>
            <PasswordInput id="op-pass" autoComplete="new-password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
          </Field>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => setOpen(false)} disabled={saving}>
            Cancel
          </Button>
          <Button onClick={save} disabled={saving}>
            {saving && <Loader2 className="animate-spin" />} Create account
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

export function EditOperatorDialog({ operator }: { operator: Operator }) {
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const [form, setForm] = useState({ name: operator.name, phone: operator.phone })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [saving, setSaving] = useState(false)

  const save = async () => {
    const next: Record<string, string> = {}
    if (form.name.trim().length < 2) next.name = "Full name is required"
    if (!PHONE_RULE.test(form.phone.trim())) next.phone = "Enter a valid phone number"
    setErrors(next)
    if (Object.keys(next).length) return
    setSaving(true)
    const res = await updateOperatorAction(operator._id, { name: form.name.trim(), phone: form.phone.trim() })
    setSaving(false)
    if (!res.ok) return toast.error(res.message)
    toast.success("Operator updated")
    setOpen(false)
    router.refresh()
  }

  return (
    <Dialog open={open} onOpenChange={(o) => !saving && setOpen(o)}>
      <DialogTrigger asChild>
        <Button variant="outline">
          <Pencil /> Edit
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit operator</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <Field id="eo-name" label="Full name" error={errors.name} required>
            <Input id="eo-name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </Field>
          <Field id="eo-phone" label="Phone number" error={errors.phone} required>
            <Input id="eo-phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
          </Field>
          <Field id="eo-email" label="Email" hint="Email can't be changed">
            <Input id="eo-email" value={operator.email} disabled />
          </Field>
        </div>
        <DialogFooter>
          <Button onClick={save} disabled={saving}>
            {saving && <Loader2 className="animate-spin" />} Save
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

export function OperatorStatusButtons({ operator, redirectOnDelete }: { operator: Operator; redirectOnDelete?: boolean }) {
  const router = useRouter()
  const active = operator.status === "ACTIVE"
  const used = operator.totalAssigned > 0

  return (
    <>
      <ConfirmAction
        title={active ? `Deactivate ${operator.name}?` : `Activate ${operator.name}?`}
        description={
          active
            ? "They will be logged out and can't log in or receive new assignments. Their records stay."
            : "They will be able to log in and receive assignments again."
        }
        confirmLabel={active ? "Deactivate" : "Activate"}
        destructive={active}
        onConfirm={async () => {
          const res = await setOperatorStatusAction(operator._id, active ? "INACTIVE" : "ACTIVE")
          if (!res.ok) return void toast.error(res.message)
          toast.success(active ? "Operator deactivated" : "Operator activated")
          router.refresh()
        }}
        trigger={
          <Button variant="outline" size="sm">
            {active ? <PowerOff className="text-amber-600" /> : <Power className="text-primary" />} {active ? "Deactivate" : "Activate"}
          </Button>
        }
      />
      <ConfirmAction
        title={`Delete ${operator.name}?`}
        description={
          used
            ? "This operator has collection records and can't be deleted. Deactivate the account instead."
            : "This permanently deletes the operator account. This cannot be undone."
        }
        confirmLabel="Delete"
        destructive
        onConfirm={async () => {
          if (used) return void toast.error("Operator has records — deactivate instead")
          const res = await deleteOperatorAction(operator._id)
          if (!res.ok) return void toast.error(res.message)
          toast.success("Operator deleted")
          if (redirectOnDelete) router.push("/admin/operators")
          else router.refresh()
        }}
        trigger={
          <Button variant="ghost" size="icon" aria-label={`Delete ${operator.name}`}>
            <Trash2 className="text-destructive" />
          </Button>
        }
      />
    </>
  )
}
