"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { CheckCircle2, Loader2, Save } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Field } from "@/components/shared/field"
import { recordRecyclingAction } from "@/lib/actions/requests"
import { formatKg } from "@/lib/format"
import type { RecyclingCenter, RequestItem } from "@/lib/types"

const round = (n: number) => Math.round(n * 100) / 100

export function RecyclingItemForm({
  requestId,
  item,
  centers,
  editable,
}: {
  requestId: string
  item: RequestItem
  centers: RecyclingCenter[]
  editable: boolean
}) {
  const router = useRouter()
  const actual = item.actualWeight ?? 0
  const [recyclable, setRecyclable] = useState(item.recyclableWeight?.toString() ?? "")
  const [nonRecyclable, setNonRecyclable] = useState(item.nonRecyclableWeight?.toString() ?? "")
  const [center, setCenter] = useState(item.recyclingCenter ?? "none")
  const [notes, setNotes] = useState(item.processingNotes ?? "")
  const [error, setError] = useState("")
  const [saving, setSaving] = useState(false)

  // centers that accept this category first
  const matching = centers.filter((c) => c.acceptedCategories.some((a) => a._id === item.category))
  const others = centers.filter((c) => !matching.includes(c))

  const sum = round((Number(recyclable) || 0) + (Number(nonRecyclable) || 0))
  const balanced = Math.abs(sum - actual) <= 0.01

  // typing one value fills the other so the totals always match
  const onRecyclable = (v: string) => {
    setRecyclable(v)
    const n = Number(v)
    if (v !== "" && !Number.isNaN(n) && n >= 0 && n <= actual) setNonRecyclable(String(round(actual - n)))
  }

  const save = async () => {
    const r = Number(recyclable)
    const n = Number(nonRecyclable)
    if (recyclable === "" || nonRecyclable === "" || Number.isNaN(r) || Number.isNaN(n) || r < 0 || n < 0) {
      return setError("Enter both weights (0 or more)")
    }
    if (!balanced) return setError(`Recyclable + non-recyclable must equal ${formatKg(actual)}`)
    if (notes.trim().length < 3) return setError("Add a short processing note")
    setError("")
    setSaving(true)
    const res = await recordRecyclingAction(requestId, item._id, {
      recyclableWeight: r,
      nonRecyclableWeight: n,
      recyclingCenter: center === "none" ? "" : center,
      processingNotes: notes.trim(),
    })
    setSaving(false)
    if (!res.ok) return toast.error(res.message)
    toast.success(`${item.categoryName} marked as processed`)
    router.refresh()
  }

  return (
    <div className="rounded-2xl border p-4">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <p className="font-bold">
          {item.categoryName} <span className="font-normal text-muted-foreground">· collected {formatKg(actual)}</span>
        </p>
        {item.processingStatus === "PROCESSED" ? (
          <span className="flex items-center gap-1 text-xs font-bold text-primary">
            <CheckCircle2 className="size-4" /> PROCESSED
          </span>
        ) : (
          <span className="text-xs font-bold text-amber-600">PENDING</span>
        )}
      </div>
      {actual === 0 ? (
        <p className="text-sm text-muted-foreground">No waste was collected for this category.</p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          <Field id={`r-${item._id}`} label="Recyclable (kg)" required>
            <Input id={`r-${item._id}`} type="number" min={0} max={actual} step={0.01} value={recyclable} disabled={!editable} onChange={(e) => onRecyclable(e.target.value)} />
          </Field>
          <Field id={`n-${item._id}`} label="Non-recyclable (kg)" required>
            <Input id={`n-${item._id}`} type="number" min={0} max={actual} step={0.01} value={nonRecyclable} disabled={!editable} onChange={(e) => setNonRecyclable(e.target.value)} />
          </Field>
          <Field id={`c-${item._id}`} label="Recycling center (optional)">
            <Select value={center} onValueChange={setCenter} disabled={!editable}>
              <SelectTrigger id={`c-${item._id}`} className="w-full">
                <SelectValue placeholder="Select a center" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="none">No center</SelectItem>
                {[...matching, ...others].map((c) => (
                  <SelectItem key={c._id} value={c._id}>
                    {c.name} {matching.includes(c) ? "✓" : ""}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>
          <Field id={`p-${item._id}`} label="Processing notes" required>
            <Input id={`p-${item._id}`} maxLength={500} value={notes} disabled={!editable} onChange={(e) => setNotes(e.target.value)} placeholder="e.g. Sorted and sent for shredding" />
          </Field>
          <p className={`text-xs sm:col-span-2 ${balanced ? "text-muted-foreground" : "font-semibold text-destructive"}`}>
            {formatKg(sum)} of {formatKg(actual)} accounted for
          </p>
          {error && <p className="text-sm font-medium text-destructive sm:col-span-2">{error}</p>}
          {editable && (
            <div className="sm:col-span-2">
              <Button type="button" onClick={save} disabled={saving} size="sm">
                {saving ? <Loader2 className="animate-spin" /> : <Save />}
                {item.processingStatus === "PROCESSED" ? "Update" : "Save & mark processed"}
              </Button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
