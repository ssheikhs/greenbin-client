"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Loader2, Pencil, Plus } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Field } from "@/components/shared/field"
import { ImageUpload } from "@/components/shared/image-upload"
import { saveCategoryAction } from "@/lib/actions/admin"
import type { Category } from "@/lib/types"

const empty = { name: "", description: "", image: "", pricePerKg: "", examples: "", isActive: true }

export function CategoryForm({ category }: { category?: Category }) {
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const [form, setForm] = useState(empty)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [saving, setSaving] = useState(false)
  const [uploading, setUploading] = useState(false)

  const onOpen = (o: boolean) => {
    if (saving) return
    setOpen(o)
    if (o) {
      setErrors({})
      setForm(
        category
          ? {
              name: category.name,
              description: category.description,
              image: category.image,
              pricePerKg: String(category.pricePerKg),
              examples: category.examples.join(", "),
              isActive: category.isActive,
            }
          : empty
      )
    }
  }

  const save = async () => {
    const next: Record<string, string> = {}
    const price = Number(form.pricePerKg)
    if (form.name.trim().length < 2) next.name = "Category name is required"
    if (form.description.trim().length < 10) next.description = "Description must have at least 10 characters"
    if (!form.image) next.image = "Category image is required"
    if (!form.pricePerKg || Number.isNaN(price) || price < 1) next.pricePerKg = "Price must be at least 1 BDT per kg"
    else if (price > 10000) next.pricePerKg = "Price is too high"
    setErrors(next)
    if (Object.keys(next).length) return

    setSaving(true)
    const res = await saveCategoryAction(
      {
        name: form.name.trim(),
        description: form.description.trim(),
        image: form.image,
        pricePerKg: price,
        examples: form.examples
          .split(",")
          .map((e) => e.trim())
          .filter(Boolean)
          .slice(0, 12),
        isActive: form.isActive,
      },
      category?._id
    )
    setSaving(false)
    if (!res.ok) {
      setErrors(res.details ?? {})
      return toast.error(res.message)
    }
    toast.success(category ? "Category updated" : "Category created")
    setOpen(false)
    router.refresh()
  }

  return (
    <Dialog open={open} onOpenChange={onOpen}>
      <DialogTrigger asChild>
        {category ? (
          <Button size="icon" variant="ghost" aria-label={`Edit ${category.name}`}>
            <Pencil />
          </Button>
        ) : (
          <Button>
            <Plus /> Add category
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="max-h-[92vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>{category ? "Edit category" : "New waste category"}</DialogTitle>
          <DialogDescription>
            {category ? "Existing requests keep the price they were booked with." : "Active categories appear on the website and in the pickup form."}
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4">
          <Field id="cat-image" label="Category image" error={errors.image} required>
            <ImageUpload folder="categories" value={form.image} onChange={(url) => setForm({ ...form, image: url })} invalid={Boolean(errors.image)} onUploadingChange={setUploading} />
          </Field>
          <div className="grid gap-4 sm:grid-cols-[1fr_140px]">
            <Field id="cat-name" label="Category name" error={errors.name} required>
              <Input id="cat-name" maxLength={40} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            </Field>
            <Field id="cat-price" label="Price per kg" error={errors.pricePerKg} required>
              <Input id="cat-price" type="number" min={1} step={0.5} value={form.pricePerKg} onChange={(e) => setForm({ ...form, pricePerKg: e.target.value })} />
            </Field>
          </div>
          <Field id="cat-desc" label="Description" error={errors.description} required>
            <Textarea id="cat-desc" maxLength={400} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          </Field>
          <Field id="cat-examples" label="Accepted examples" hint="Separate with commas, e.g. PET bottles, food containers">
            <Input id="cat-examples" value={form.examples} onChange={(e) => setForm({ ...form, examples: e.target.value })} />
          </Field>
          <label className="flex cursor-pointer items-center gap-3 rounded-xl border p-3">
            <input type="checkbox" className="size-4 accent-[var(--primary)]" checked={form.isActive} onChange={(e) => setForm({ ...form, isActive: e.target.checked })} />
            <span className="text-sm font-medium">Active (visible to customers)</span>
          </label>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => setOpen(false)} disabled={saving}>
            Cancel
          </Button>
          <Button onClick={save} disabled={saving || uploading}>
            {saving && <Loader2 className="animate-spin" />} {category ? "Save changes" : "Create category"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
