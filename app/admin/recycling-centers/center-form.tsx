"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Loader2, Pencil, Plus } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Field } from "@/components/shared/field"
import { saveCenterAction } from "@/lib/actions/admin"
import type { Category, RecyclingCenter } from "@/lib/types"
import { cn } from "@/lib/utils"

export function CenterForm({ center, categories }: { center?: RecyclingCenter; categories: Category[] }) {
  const router = useRouter()
  const blank = { name: "", address: "", city: "", phone: "", acceptedCategories: [] as string[], isActive: true }
  const [open, setOpen] = useState(false)
  const [form, setForm] = useState(blank)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [saving, setSaving] = useState(false)

  const onOpen = (o: boolean) => {
    if (saving) return
    setOpen(o)
    if (o) {
      setErrors({})
      setForm(
        center
          ? {
              name: center.name,
              address: center.address,
              city: center.city,
              phone: center.phone,
              acceptedCategories: center.acceptedCategories.map((c) => c._id),
              isActive: center.isActive,
            }
          : blank
      )
    }
  }

  const toggle = (id: string) =>
    setForm((f) => ({
      ...f,
      acceptedCategories: f.acceptedCategories.includes(id) ? f.acceptedCategories.filter((x) => x !== id) : [...f.acceptedCategories, id],
    }))

  const save = async () => {
    const next: Record<string, string> = {}
    if (form.name.trim().length < 2) next.name = "Center name is required"
    if (form.address.trim().length < 3) next.address = "Address is required"
    if (form.city.trim().length < 2) next.city = "City is required"
    setErrors(next)
    if (Object.keys(next).length) return
    setSaving(true)
    const res = await saveCenterAction(
      { ...form, name: form.name.trim(), address: form.address.trim(), city: form.city.trim(), phone: form.phone.trim() },
      center?._id
    )
    setSaving(false)
    if (!res.ok) return toast.error(res.message)
    toast.success(center ? "Recycling center updated" : "Recycling center created")
    setOpen(false)
    router.refresh()
  }

  return (
    <Dialog open={open} onOpenChange={onOpen}>
      <DialogTrigger asChild>
        {center ? (
          <Button size="icon" variant="ghost" aria-label={`Edit ${center.name}`}>
            <Pencil />
          </Button>
        ) : (
          <Button>
            <Plus /> Add center
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="max-h-[92vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{center ? "Edit recycling center" : "New recycling center"}</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <Field id="c-name" label="Center name" error={errors.name} required>
            <Input id="c-name" maxLength={80} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </Field>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field id="c-address" label="Address" error={errors.address} required>
              <Input id="c-address" maxLength={200} value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />
            </Field>
            <Field id="c-city" label="City" error={errors.city} required>
              <Input id="c-city" maxLength={60} value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} />
            </Field>
          </div>
          <Field id="c-phone" label="Phone">
            <Input id="c-phone" maxLength={20} value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
          </Field>
          <Field id="c-cats" label="Accepted categories">
            <div className="flex flex-wrap gap-2">
              {categories.map((c) => (
                <button
                  type="button"
                  key={c._id}
                  onClick={() => toggle(c._id)}
                  className={cn(
                    "cursor-pointer rounded-full border px-3 py-1 text-sm transition",
                    form.acceptedCategories.includes(c._id) ? "border-primary bg-primary text-primary-foreground" : "hover:border-primary"
                  )}
                >
                  {c.name}
                </button>
              ))}
            </div>
          </Field>
          <label className="flex cursor-pointer items-center gap-3 rounded-xl border p-3">
            <input type="checkbox" className="size-4 accent-[var(--primary)]" checked={form.isActive} onChange={(e) => setForm({ ...form, isActive: e.target.checked })} />
            <span className="text-sm font-medium">Active (operators can select it)</span>
          </label>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => setOpen(false)} disabled={saving}>
            Cancel
          </Button>
          <Button onClick={save} disabled={saving}>
            {saving && <Loader2 className="animate-spin" />} Save
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
