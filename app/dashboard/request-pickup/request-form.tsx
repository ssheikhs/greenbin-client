"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { AnimatePresence, motion } from "motion/react"
import { ArrowLeft, ArrowRight, Check, CheckCircle2, Loader2, Send, Sparkles } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Field } from "@/components/shared/field"
import { ImageUpload } from "@/components/shared/image-upload"
import { SafeImage } from "@/components/shared/safe-image"
import { createRequestAction } from "@/lib/actions/requests"
import { suggestCategoriesAction } from "@/lib/actions/user"
import { TIME_SLOTS } from "@/lib/constants"
import { formatDate, formatKg, formatMoney, toDateInput } from "@/lib/format"
import type { Area, Category, CollectionRequest } from "@/lib/types"
import { cn } from "@/lib/utils"

type ItemState = { weight: string; description: string; wasteImage: string }
type Pickup = { address: string; area: string; preferredDate: string; preferredTimeSlot: string; instructions: string }

const STEPS = ["Categories", "Quantity", "Pickup info", "Review"]

export function RequestForm({
  categories,
  areas,
  defaultAddress,
}: {
  categories: Category[]
  areas: Area[]
  defaultAddress: string
}) {
  const router = useRouter()
  const [step, setStep] = useState(0)
  const [selected, setSelected] = useState<string[]>([])
  const [items, setItems] = useState<Record<string, ItemState>>({})
  const [pickup, setPickup] = useState<Pickup>({
    address: defaultAddress,
    area: "",
    preferredDate: "",
    preferredTimeSlot: "",
    instructions: "",
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [uploading, setUploading] = useState(0)
  const [submitting, setSubmitting] = useState(false)
  const [created, setCreated] = useState<CollectionRequest | null>(null)

  // AI helper
  const [aiText, setAiText] = useState("")
  const [aiLoading, setAiLoading] = useState(false)
  const [aiResult, setAiResult] = useState<{ suggestions: { categoryId: string; name: string; reason: string }[]; tip: string } | null>(null)

  const chosen = useMemo(() => categories.filter((c) => selected.includes(c._id)), [categories, selected])
  const today = toDateInput()

  const lines = chosen.map((c) => {
    const weight = Number(items[c._id]?.weight) || 0
    return { category: c, weight, total: Math.round(weight * c.pricePerKg * 100) / 100 }
  })
  const estimatedFee = Math.round(lines.reduce((s, l) => s + l.total, 0) * 100) / 100
  const area = areas.find((a) => a._id === pickup.area)

  const toggle = (id: string) => {
    setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))
    setItems((prev) => (prev[id] ? prev : { ...prev, [id]: { weight: "", description: "", wasteImage: "" } }))
  }

  const setItem = (id: string, patch: Partial<ItemState>) =>
    setItems((prev) => ({ ...prev, [id]: { ...prev[id], ...patch } }))

  const validateStep = (index: number) => {
    const next: Record<string, string> = {}
    if (index === 0 && selected.length === 0) next.categories = "Select at least one waste category"
    if (index === 1) {
      for (const c of chosen) {
        const w = Number(items[c._id]?.weight)
        if (!items[c._id]?.weight || Number.isNaN(w) || w < 0.1) next[`w-${c._id}`] = "Enter at least 0.1 kg"
        else if (w > 5000) next[`w-${c._id}`] = "Maximum is 5000 kg"
      }
    }
    if (index === 2) {
      if (pickup.address.trim().length < 5) next.address = "Enter the full pickup address"
      if (!pickup.area) next.area = "Select your service area"
      if (!pickup.preferredDate) next.preferredDate = "Choose a pickup date"
      else if (pickup.preferredDate < today) next.preferredDate = "Date cannot be in the past"
      if (!pickup.preferredTimeSlot) next.preferredTimeSlot = "Choose a time slot"
    }
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const next = () => {
    if (step === 1 && uploading > 0) return toast.info("Please wait for the image upload to finish")
    if (validateStep(step)) setStep((s) => s + 1)
  }

  const askAi = async () => {
    if (aiText.trim().length < 3) return toast.error("Describe your waste in a few words")
    setAiLoading(true)
    const res = await suggestCategoriesAction(aiText.trim())
    setAiLoading(false)
    if (!res.ok) return toast.error(res.message)
    setAiResult(res.data)
    if (!res.data.suggestions.length) toast.info("No matching category found")
  }

  const submit = async () => {
    if (![0, 1, 2].every(validateStep)) return toast.error("Please check the form")
    setSubmitting(true)
    const res = await createRequestAction({
      items: chosen.map((c) => ({
        category: c._id,
        estimatedWeight: Number(items[c._id].weight),
        description: items[c._id].description.trim() || undefined,
        wasteImage: items[c._id].wasteImage || undefined,
      })),
      pickup: {
        address: pickup.address.trim(),
        area: pickup.area,
        preferredDate: pickup.preferredDate,
        preferredTimeSlot: pickup.preferredTimeSlot,
        instructions: pickup.instructions.trim() || undefined,
      },
    })
    setSubmitting(false)
    if (!res.ok || !res.data) {
      toast.error(res.message || "Could not submit the request")
      if (res.details) setErrors(res.details)
      return
    }
    toast.success("Pickup request submitted!")
    setCreated(res.data)
  }

  if (created) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="mx-auto max-w-xl rounded-3xl border bg-card p-8 text-center shadow-sm"
      >
        <CheckCircle2 className="mx-auto size-16 text-primary" />
        <h2 className="mt-4 text-2xl font-extrabold">Request submitted!</h2>
        <p className="mt-2 text-muted-foreground">
          Your request number is <span className="font-bold text-foreground">{created.requestNumber}</span>. Our admin
          team will review it and assign an operator soon. You&apos;ll get a notification at every step.
        </p>
        <p className="mt-4 text-sm">
          Estimated fee: <span className="font-bold">{formatMoney(created.estimatedFee)}</span>
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Button asChild>
            <Link href={`/dashboard/requests/${created._id}`}>Track this request</Link>
          </Button>
          <Button
            variant="outline"
            onClick={() => {
              setCreated(null)
              setSelected([])
              setItems({})
              setStep(0)
              setAiResult(null)
              router.refresh()
            }}
          >
            New request
          </Button>
        </div>
      </motion.div>
    )
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
      <div className="min-w-0 rounded-2xl border bg-card p-5 shadow-sm sm:p-7">
        {/* stepper */}
        <ol className="mb-8 flex items-center gap-2">
          {STEPS.map((label, i) => (
            <li key={label} className="flex flex-1 items-center gap-2">
              <span
                className={cn(
                  "grid size-8 shrink-0 place-items-center rounded-full text-sm font-bold",
                  i < step ? "bg-primary text-primary-foreground" : i === step ? "bg-primary/15 text-primary ring-2 ring-primary" : "bg-muted text-muted-foreground"
                )}
              >
                {i < step ? <Check className="size-4" /> : i + 1}
              </span>
              <span className={cn("hidden text-sm font-semibold md:block", i === step ? "text-foreground" : "text-muted-foreground")}>{label}</span>
              {i < STEPS.length - 1 && <span className={cn("h-0.5 flex-1 rounded-full", i < step ? "bg-primary" : "bg-border")} />}
            </li>
          ))}
        </ol>

        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.2 }}
          >
            {step === 0 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-bold">1. Select waste categories</h2>
                  <p className="text-sm text-muted-foreground">You can choose more than one category in a single request.</p>
                </div>

                <div className="rounded-2xl border border-dashed bg-secondary/40 p-4">
                  <p className="mb-2 flex items-center gap-2 text-sm font-semibold">
                    <Sparkles className="size-4 text-primary" /> Not sure? Describe your waste and AI will suggest categories
                  </p>
                  <div className="flex flex-col gap-2 sm:flex-row">
                    <Input value={aiText} onChange={(e) => setAiText(e.target.value)} placeholder="e.g. old newspapers, soda cans and a broken phone charger" maxLength={500} />
                    <Button type="button" variant="secondary" onClick={askAi} disabled={aiLoading}>
                      {aiLoading ? <Loader2 className="animate-spin" /> : <Sparkles />} Suggest
                    </Button>
                  </div>
                  {aiResult && (
                    <div className="mt-3 space-y-2">
                      {aiResult.suggestions.map((s) => (
                        <div key={s.categoryId} className="flex flex-wrap items-center gap-2 text-sm">
                          <Button
                            type="button"
                            size="sm"
                            variant={selected.includes(s.categoryId) ? "default" : "outline"}
                            onClick={() => !selected.includes(s.categoryId) && toggle(s.categoryId)}
                          >
                            {selected.includes(s.categoryId) ? <Check /> : "+"} {s.name}
                          </Button>
                          <span className="text-muted-foreground">{s.reason}</span>
                        </div>
                      ))}
                      {aiResult.tip && <p className="text-xs text-muted-foreground">💡 {aiResult.tip}</p>}
                    </div>
                  )}
                </div>

                <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                  {categories.map((c) => {
                    const active = selected.includes(c._id)
                    return (
                      <button
                        key={c._id}
                        type="button"
                        onClick={() => toggle(c._id)}
                        aria-pressed={active}
                        className={cn(
                          "relative flex cursor-pointer items-center gap-3 rounded-2xl border-2 p-3 text-left transition",
                          active ? "border-primary bg-primary/5" : "hover:border-primary/40"
                        )}
                      >
                        <SafeImage src={c.image} alt="" className="size-14 shrink-0 rounded-xl" />
                        <div className="min-w-0">
                          <p className="font-bold">{c.name}</p>
                          <p className="text-xs text-muted-foreground">{formatMoney(c.pricePerKg)} per kg</p>
                        </div>
                        {active && (
                          <span className="absolute top-2 right-2 grid size-6 place-items-center rounded-full bg-primary text-primary-foreground">
                            <Check className="size-4" />
                          </span>
                        )}
                      </button>
                    )
                  })}
                </div>
                {errors.categories && <p className="text-sm font-medium text-destructive">{errors.categories}</p>}
              </div>
            )}

            {step === 1 && (
              <div className="space-y-5">
                <div>
                  <h2 className="text-xl font-bold">2. Estimated waste quantity</h2>
                  <p className="text-sm text-muted-foreground">
                    This is only for the estimate. The operator will weigh the waste and record the actual weight.
                  </p>
                </div>
                {chosen.map((c) => (
                  <div key={c._id} className="space-y-4 rounded-2xl border p-4">
                    <div className="flex items-center gap-3">
                      <SafeImage src={c.image} alt="" className="size-10 rounded-lg" />
                      <p className="font-bold">{c.name}</p>
                      <span className="ml-auto text-sm text-muted-foreground">{formatMoney(c.pricePerKg)}/kg</span>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-[180px_1fr]">
                      <Field id={`w-${c._id}`} label="Estimated weight (kg)" error={errors[`w-${c._id}`]} required>
                        <Input
                          id={`w-${c._id}`}
                          type="number"
                          inputMode="decimal"
                          min={0.1}
                          max={5000}
                          step={0.1}
                          placeholder="e.g. 5"
                          value={items[c._id]?.weight ?? ""}
                          onChange={(e) => setItem(c._id, { weight: e.target.value })}
                          aria-invalid={Boolean(errors[`w-${c._id}`])}
                        />
                      </Field>
                      <Field id={`d-${c._id}`} label="Description (optional)">
                        <Input
                          id={`d-${c._id}`}
                          maxLength={300}
                          placeholder="e.g. 2 bags of bottles"
                          value={items[c._id]?.description ?? ""}
                          onChange={(e) => setItem(c._id, { description: e.target.value })}
                        />
                      </Field>
                    </div>
                    <Field id={`i-${c._id}`} label="Waste photo (optional)">
                      <ImageUpload
                        folder="waste"
                        value={items[c._id]?.wasteImage}
                        onChange={(url) => setItem(c._id, { wasteImage: url })}
                        onUploadingChange={(u) => setUploading((n) => n + (u ? 1 : -1))}
                        label="Add photo"
                      />
                    </Field>
                  </div>
                ))}
              </div>
            )}

            {step === 2 && (
              <div className="space-y-5">
                <div>
                  <h2 className="text-xl font-bold">3. Pickup information</h2>
                  <p className="text-sm text-muted-foreground">We only collect from active service areas.</p>
                </div>
                <Field id="address" label="Pickup address" error={errors.address} required>
                  <Input
                    id="address"
                    maxLength={200}
                    placeholder="House, road, building, landmark"
                    value={pickup.address}
                    onChange={(e) => setPickup({ ...pickup, address: e.target.value })}
                    aria-invalid={Boolean(errors.address)}
                  />
                </Field>
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field id="area" label="City / area" error={errors.area} required>
                    <Select value={pickup.area} onValueChange={(v) => setPickup({ ...pickup, area: v })}>
                      <SelectTrigger id="area" className="w-full" aria-invalid={Boolean(errors.area)}>
                        <SelectValue placeholder="Select service area" />
                      </SelectTrigger>
                      <SelectContent>
                        {areas.map((a) => (
                          <SelectItem key={a._id} value={a._id}>
                            {a.name}, {a.city}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </Field>
                  <Field id="date" label="Preferred pickup date" error={errors.preferredDate} required>
                    <Input
                      id="date"
                      type="date"
                      min={today}
                      value={pickup.preferredDate}
                      onChange={(e) => setPickup({ ...pickup, preferredDate: e.target.value })}
                      aria-invalid={Boolean(errors.preferredDate)}
                    />
                  </Field>
                </div>
                <Field id="slot" label="Preferred time slot" error={errors.preferredTimeSlot} required>
                  <div className="grid gap-2 sm:grid-cols-3">
                    {TIME_SLOTS.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setPickup({ ...pickup, preferredTimeSlot: slot })}
                        className={cn(
                          "cursor-pointer rounded-xl border-2 px-3 py-2 text-sm font-semibold transition",
                          pickup.preferredTimeSlot === slot ? "border-primary bg-primary/5 text-primary" : "hover:border-primary/40"
                        )}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </Field>
                <Field id="instructions" label="Additional instructions (optional)">
                  <Textarea
                    id="instructions"
                    maxLength={300}
                    placeholder="e.g. Call when you reach the gate"
                    value={pickup.instructions}
                    onChange={(e) => setPickup({ ...pickup, instructions: e.target.value })}
                  />
                </Field>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-5">
                <div>
                  <h2 className="text-xl font-bold">4. Review your request</h2>
                  <p className="text-sm text-muted-foreground">Check everything before you submit.</p>
                </div>
                <div className="overflow-x-auto rounded-2xl border">
                  <table className="w-full text-sm">
                    <thead className="bg-muted/50 text-left">
                      <tr>
                        <th className="p-3">Category</th>
                        <th className="p-3">Estimated</th>
                        <th className="p-3">Unit price</th>
                        <th className="p-3 text-right">Estimate</th>
                      </tr>
                    </thead>
                    <tbody>
                      {lines.map((l) => (
                        <tr key={l.category._id} className="border-t">
                          <td className="p-3 font-semibold">{l.category.name}</td>
                          <td className="p-3">{formatKg(l.weight)}</td>
                          <td className="p-3">{formatMoney(l.category.pricePerKg)}/kg</td>
                          <td className="p-3 text-right">{formatMoney(l.total)}</td>
                        </tr>
                      ))}
                    </tbody>
                    <tfoot>
                      <tr className="border-t bg-primary/5 font-bold">
                        <td className="p-3" colSpan={3}>
                          Estimated collection fee
                        </td>
                        <td className="p-3 text-right text-primary">{formatMoney(estimatedFee)}</td>
                      </tr>
                    </tfoot>
                  </table>
                </div>
                <dl className="grid gap-4 rounded-2xl border p-4 text-sm sm:grid-cols-2">
                  <div>
                    <dt className="text-muted-foreground">Pickup address</dt>
                    <dd className="font-semibold">{pickup.address}</dd>
                  </div>
                  <div>
                    <dt className="text-muted-foreground">Area</dt>
                    <dd className="font-semibold">{area ? `${area.name}, ${area.city}` : "—"}</dd>
                  </div>
                  <div>
                    <dt className="text-muted-foreground">Preferred date & time</dt>
                    <dd className="font-semibold">
                      {formatDate(pickup.preferredDate)} · {pickup.preferredTimeSlot}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-muted-foreground">Instructions</dt>
                    <dd className="font-semibold">{pickup.instructions || "—"}</dd>
                  </div>
                </dl>
                <p className="rounded-xl bg-secondary/60 p-3 text-xs text-secondary-foreground">
                  The final fee is calculated after collection: actual weight × the prices shown above.
                </p>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        <div className="mt-8 flex justify-between gap-3 border-t pt-5">
          <Button type="button" variant="outline" onClick={() => setStep((s) => s - 1)} disabled={step === 0 || submitting}>
            <ArrowLeft /> Back
          </Button>
          {step < STEPS.length - 1 ? (
            <Button type="button" onClick={next}>
              Next <ArrowRight />
            </Button>
          ) : (
            <Button type="button" onClick={submit} disabled={submitting}>
              {submitting ? <Loader2 className="animate-spin" /> : <Send />} Submit request
            </Button>
          )}
        </div>
      </div>

      {/* live summary */}
      <aside className="h-fit rounded-2xl border bg-card p-5 shadow-sm lg:sticky lg:top-24">
        <h3 className="font-bold">Request summary</h3>
        {chosen.length === 0 ? (
          <p className="mt-3 text-sm text-muted-foreground">No categories selected yet.</p>
        ) : (
          <ul className="mt-3 space-y-2 text-sm">
            {lines.map((l) => (
              <li key={l.category._id} className="flex justify-between gap-2">
                <span>
                  {l.category.name} {l.weight > 0 && <span className="text-muted-foreground">({formatKg(l.weight)})</span>}
                </span>
                <span className="font-semibold">{formatMoney(l.total)}</span>
              </li>
            ))}
          </ul>
        )}
        <div className="mt-4 flex justify-between border-t pt-4">
          <span className="font-semibold">Estimated fee</span>
          <span className="font-heading text-xl font-extrabold text-primary">{formatMoney(estimatedFee)}</span>
        </div>
      </aside>
    </div>
  )
}
