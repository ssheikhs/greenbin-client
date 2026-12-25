"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Loader2, Mail, Save, ShieldCheck } from "lucide-react"
import { toast } from "sonner"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Field } from "@/components/shared/field"
import { ImageUpload } from "@/components/shared/image-upload"
import { updateProfileAction } from "@/lib/actions/user"
import { PHONE_RULE, ROLE_LABEL } from "@/lib/constants"
import { formatDate, initials } from "@/lib/format"
import type { Profile } from "@/lib/types"

export function ProfileForm({ profile }: { profile: Profile }) {
  const router = useRouter()
  const [form, setForm] = useState({
    name: profile.name,
    phone: profile.phone ?? "",
    address: profile.address ?? "",
    city: profile.city ?? "",
    image: profile.image ?? "",
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [saving, setSaving] = useState(false)
  const [uploading, setUploading] = useState(false)

  const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }))

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const next: Record<string, string> = {}
    if (form.name.trim().length < 2) next.name = "Name must have at least 2 characters"
    if (form.phone && !PHONE_RULE.test(form.phone.trim())) next.phone = "Enter a valid phone number"
    setErrors(next)
    if (Object.keys(next).length) return

    setSaving(true)
    const res = await updateProfileAction({
      name: form.name.trim(),
      phone: form.phone.trim(),
      address: form.address.trim(),
      city: form.city.trim(),
      image: form.image,
    })
    setSaving(false)
    if (!res.ok) {
      setErrors(res.details ?? {})
      return toast.error(res.message)
    }
    toast.success("Profile updated")
    router.refresh()
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
      <div className="h-fit rounded-2xl border bg-card p-6 text-center shadow-sm">
        <Avatar className="mx-auto size-24 border-4 border-primary/20">
          <AvatarImage src={form.image || undefined} alt={profile.name} />
          <AvatarFallback className="text-2xl">{initials(profile.name)}</AvatarFallback>
        </Avatar>
        <h2 className="mt-4 text-xl font-bold">{profile.name}</h2>
        <p className="flex items-center justify-center gap-1.5 text-sm text-muted-foreground">
          <Mail className="size-4" /> {profile.email}
        </p>
        <div className="mt-3 flex justify-center gap-2">
          <Badge variant="secondary">
            <ShieldCheck /> {ROLE_LABEL[profile.role]}
          </Badge>
          <Badge variant={profile.status === "ACTIVE" ? "success" : "muted"}>{profile.status}</Badge>
        </div>
        <p className="mt-4 text-xs text-muted-foreground">Member since {formatDate(profile.createdAt)}</p>
      </div>

      <form onSubmit={onSubmit} noValidate className="space-y-5 rounded-2xl border bg-card p-6 shadow-sm">
        <h2 className="text-lg font-bold">Edit profile</h2>
        <Field id="image" label="Profile picture">
          <ImageUpload folder="profiles" value={form.image} onChange={(url) => setForm((f) => ({ ...f, image: url }))} onUploadingChange={setUploading} />
        </Field>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field id="name" label="Full name" error={errors.name} required>
            <Input id="name" value={form.name} onChange={set("name")} maxLength={60} aria-invalid={Boolean(errors.name)} />
          </Field>
          <Field id="email" label="Email address" hint="Email can't be changed">
            <Input id="email" value={profile.email} disabled />
          </Field>
          <Field id="phone" label="Phone number" error={errors.phone}>
            <Input id="phone" type="tel" value={form.phone} onChange={set("phone")} placeholder="01712345678" aria-invalid={Boolean(errors.phone)} />
          </Field>
          <Field id="city" label="City">
            <Input id="city" value={form.city} onChange={set("city")} maxLength={60} placeholder="e.g. Dhaka" />
          </Field>
        </div>
        <Field id="address" label="Default address" hint="Used to pre-fill your pickup requests">
          <Input id="address" value={form.address} onChange={set("address")} maxLength={200} placeholder="House, road, area" />
        </Field>
        <Button type="submit" disabled={saving || uploading}>
          {saving ? <Loader2 className="animate-spin" /> : <Save />} Save changes
        </Button>
      </form>
    </div>
  )
}
