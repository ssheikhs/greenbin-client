"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { CalendarCheck, Calculator, CheckCircle2, Clock, Loader2, Scale } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Panel } from "@/components/dashboard/stat-card"
import { ConfirmAction } from "@/components/shared/confirm-action"
import { Field } from "@/components/shared/field"
import { ImageUpload } from "@/components/shared/image-upload"
import { CompleteButton } from "@/components/operator/complete-button"
import { RecyclingItemForm } from "@/components/operator/recycling-item-form"
import { collectRequestAction, confirmFeeAction, scheduleRequestAction } from "@/lib/actions/requests"
import { TIME_SLOTS } from "@/lib/constants"
import { formatKg, formatMoney, toDateInput } from "@/lib/format"
import type { CollectionRequest, RecyclingCenter } from "@/lib/types"

function ScheduleForm({ request }: { request: CollectionRequest }) {
  const router = useRouter()
  const [date, setDate] = useState(
    request.schedule?.date?.slice(0, 10) ?? (request.pickup.preferredDate.slice(0, 10) >= toDateInput() ? request.pickup.preferredDate.slice(0, 10) : "")
  )
  const [slot, setSlot] = useState(request.schedule?.timeSlot || request.pickup.preferredTimeSlot)
  const [error, setError] = useState("")
  const [saving, setSaving] = useState(false)

  const save = async () => {
    if (!date) return setError("Select a pickup date")
    if (date < toDateInput()) return setError("Date cannot be in the past")
    if (!slot) return setError("Select a time slot")
    setError("")
    setSaving(true)
    const res = await scheduleRequestAction(request._id, date, slot)
    setSaving(false)
    if (!res.ok) return toast.error(res.message)
    toast.success("Pickup schedule saved")
    router.refresh()
  }

  return (
    <div className="grid gap-4 sm:grid-cols-[1fr_1fr_auto] sm:items-end">
      <Field id="date" label="Confirmed pickup date" required>
        <Input id="date" type="date" min={toDateInput()} value={date} onChange={(e) => setDate(e.target.value)} />
      </Field>
      <Field id="slot" label="Time slot" required>
        <Select value={slot} onValueChange={setSlot}>
          <SelectTrigger id="slot" className="w-full">
            <SelectValue placeholder="Select a slot" />
          </SelectTrigger>
          <SelectContent>
            {TIME_SLOTS.map((s) => (
              <SelectItem key={s} value={s}>
                {s}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </Field>
      <Button onClick={save} disabled={saving}>
        {saving ? <Loader2 className="animate-spin" /> : <CalendarCheck />}
        {request.status === "SCHEDULED" ? "Reschedule" : "Save schedule"}
      </Button>
      {error && <p className="text-sm font-medium text-destructive sm:col-span-3">{error}</p>}
    </div>
  )
}

function CollectForm({ request }: { request: CollectionRequest }) {
  const router = useRouter()
  const [weights, setWeights] = useState<Record<string, string>>(
    Object.fromEntries(request.items.map((i) => [i._id, ""]))
  )
  const [notes, setNotes] = useState("")
  const [proof, setProof] = useState("")
  const [uploading, setUploading] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [saving, setSaving] = useState(false)

  const preview = request.items.reduce((sum, i) => sum + (Number(weights[i._id]) || 0) * i.unitPrice, 0)

  const save = async () => {
    const next: Record<string, string> = {}
    for (const item of request.items) {
      const value = weights[item._id]
      const n = Number(value)
      if (value === "" || Number.isNaN(n) || n < 0) next[item._id] = "Enter the actual weight (0 if nothing)"
      else if (n > 5000) next[item._id] = "Maximum is 5000 kg"
    }
    if (!Object.keys(next).length && request.items.every((i) => Number(weights[i._id]) === 0)) {
      next.total = "Total collected weight must be more than 0 kg"
    }
    setErrors(next)
    if (Object.keys(next).length) return

    setSaving(true)
    const res = await collectRequestAction(request._id, {
      items: request.items.map((i) => ({ itemId: i._id, actualWeight: Number(weights[i._id]) })),
      notes: notes.trim() || undefined,
      proofImage: proof || undefined,
    })
    setSaving(false)
    if (!res.ok) return toast.error(res.message)
    toast.success("Collection recorded. Final fee calculated.")
    router.refresh()
  }

  return (
    <div className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2">
        {request.items.map((item) => (
          <Field key={item._id} id={`a-${item._id}`} label={`${item.categoryName} — actual kg`} error={errors[item._id]} hint={`Estimated ${formatKg(item.estimatedWeight)} · ${formatMoney(item.unitPrice)}/kg`} required>
            <Input
              id={`a-${item._id}`}
              type="number"
              min={0}
              max={5000}
              step={0.01}
              value={weights[item._id]}
              onChange={(e) => setWeights((w) => ({ ...w, [item._id]: e.target.value }))}
              aria-invalid={Boolean(errors[item._id])}
            />
          </Field>
        ))}
      </div>
      {errors.total && <p className="text-sm font-medium text-destructive">{errors.total}</p>}
      <Field id="proof" label="Collection proof image (optional)">
        <ImageUpload folder="proofs" value={proof} onChange={setProof} onUploadingChange={setUploading} label="Upload proof" />
      </Field>
      <Field id="notes" label="Collection notes (optional)">
        <Textarea id="notes" maxLength={500} value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="e.g. Collected from the building gate" />
      </Field>
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-secondary/60 p-3">
        <p className="text-sm">
          Fee preview: <span className="font-bold">{formatMoney(Math.round(preview * 100) / 100)}</span>
          <span className="text-xs text-muted-foreground"> (the server calculates the final amount)</span>
        </p>
        <Button onClick={save} disabled={saving || uploading}>
          {saving ? <Loader2 className="animate-spin" /> : <Scale />} Save collection
        </Button>
      </div>
    </div>
  )
}

export function OperatorWorkflow({ request, centers }: { request: CollectionRequest; centers: RecyclingCenter[] }) {
  const router = useRouter()
  const s = request.status

  if (s === "APPROVED" || s === "SCHEDULED") {
    return (
      <div className="space-y-6">
        <Panel title={s === "APPROVED" ? "Step 1 · Confirm pickup schedule" : "Pickup schedule"} description="The customer is notified when you save.">
          <ScheduleForm request={request} />
        </Panel>
        {s === "SCHEDULED" && (
          <Panel title="Step 2 · Record waste collection" description="Weigh each category after collecting and enter the actual weight.">
            <CollectForm request={request} />
          </Panel>
        )}
      </div>
    )
  }

  if (s === "COLLECTED") {
    return (
      <Panel title="Step 3 · Confirm final fee" description="Calculated on the server: sum of (actual weight × saved price per kg).">
        <ul className="space-y-2 text-sm">
          {request.items.map((i) => (
            <li key={i._id} className="flex justify-between gap-3">
              <span>
                {i.categoryName}: {formatKg(i.actualWeight)} × {formatMoney(i.unitPrice)}
              </span>
              <span className="font-semibold">{formatMoney(i.lineTotal)}</span>
            </li>
          ))}
        </ul>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t pt-4">
          <p className="flex items-center gap-2 font-heading text-xl font-extrabold">
            <Calculator className="size-5 text-primary" /> {formatMoney(request.finalFee)}
          </p>
          <ConfirmAction
            title="Confirm the final fee?"
            description={`The customer will be asked to pay ${formatMoney(request.finalFee)}. The amount can't be edited.`}
            confirmLabel="Confirm & request payment"
            onConfirm={async () => {
              const res = await confirmFeeAction(request._id)
              if (!res.ok) return void toast.error(res.message)
              toast.success("Final fee sent to the customer")
              router.refresh()
            }}
            trigger={
              <Button>
                <CheckCircle2 /> Confirm final fee
              </Button>
            }
          />
        </div>
      </Panel>
    )
  }

  if (s === "AWAITING_PAYMENT") {
    return (
      <Panel>
        <p className="flex items-center gap-2 text-sm">
          <Clock className="size-5 text-amber-500" /> Waiting for the customer to pay {formatMoney(request.finalFee)}. You can record recycling once
          the payment is verified.
        </p>
      </Panel>
    )
  }

  if (s === "PAID" || s === "COMPLETED") {
    const ready = request.items.every((i) => i.processingStatus === "PROCESSED")
    return (
      <Panel
        title={s === "PAID" ? "Step 4 · Waste sorting & recycling" : "Recycling records"}
        description="For each category: recyclable + non-recyclable must equal the collected weight."
        action={s === "PAID" ? <CompleteButton requestId={request._id} ready={ready} /> : undefined}
      >
        <div className="space-y-4">
          {request.items.map((item) => (
            <RecyclingItemForm key={item._id} requestId={request._id} item={item} centers={centers} editable={s === "PAID"} />
          ))}
        </div>
      </Panel>
    )
  }

  return null
}
