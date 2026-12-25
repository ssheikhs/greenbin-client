"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Loader2, Pencil, Plus } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Field } from "@/components/shared/field"
import { saveAreaAction } from "@/lib/actions/admin"
import type { Area } from "@/lib/types"

export function AreaForm({ area }: { area?: Area }) {
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const [form, setForm] = useState({ name: "", city: "", description: "", isActive: true })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [saving, setSaving] = useState(false)

  const onOpen = (o: boolean) => {
    if (saving) return
    setOpen(o)
    if (o) {
      setErrors({})
      setForm(area ? { name: area.name, city: area.city, description: area.description, isActive: area.isActive } : { name: "", city: "", description: "", isActive: true })
    }
  }

  const save = async () => {
    const next: Record<string, string> = {}
    if (form.name.trim().length < 2) next.name = "Area name is required"
    if (form.city.trim().length < 2) next.city = "City or district is required"
    setErrors(next)
    if (Object.keys(next).length) return
    setSaving(true)
    const res = await saveAreaAction(
      { name: form.name.trim(), city: form.city.trim(), description: form.description.trim(), isActive: form.isActive },
      area?._id
    )
    setSaving(false)
    if (!res.ok) {
      setErrors(res.details ?? {})
      return toast.error(res.message)
    }
    toast.success(area ? "Area updated" : "Area created")
    setOpen(false)
    router.refresh()
  }

  return (
    <Dialog open={open} onOpenChange={onOpen}>
      <DialogTrigger asChild>
        {area ? (
          <Button size="icon" variant="ghost" aria-label={`Edit ${area.name}`}>
            <Pencil />
          </Button>
        ) : (
          <Button>
            <Plus /> Add area
          </Button>
        )}
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{area ? "Edit service area" : "New service area"}</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field id="area-name" label="Area name" error={errors.name} required>
              <Input id="area-name" maxLength={60} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            </Field>
            <Field id="area-city" label="City / district" error={errors.city} required>
              <Input id="area-city" maxLength={60} value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} />
            </Field>
          </div>
          <Field id="area-desc" label="Short description">
            <Textarea id="area-desc" maxLength={300} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          </Field>
          <label className="flex cursor-pointer items-center gap-3 rounded-xl border p-3">
            <input type="checkbox" className="size-4 accent-[var(--primary)]" checked={form.isActive} onChange={(e) => setForm({ ...form, isActive: e.target.checked })} />
            <span className="text-sm font-medium">Active (customers can request pickups here)</span>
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
