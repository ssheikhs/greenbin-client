"use client"

import { useTransition } from "react"
import { useRouter } from "next/navigation"
import { Loader2, Power, PowerOff, Trash2 } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { ConfirmAction } from "@/components/shared/confirm-action"

type Result = { ok: boolean; message?: string }

// activate / deactivate + delete buttons shared by the admin tables
export function RowActions({
  name,
  active,
  inUse,
  onToggle,
  onDelete,
}: {
  name: string
  active: boolean
  inUse?: boolean
  onToggle: () => Promise<Result>
  onDelete: () => Promise<Result>
}) {
  const router = useRouter()
  const [pending, start] = useTransition()

  const toggle = () =>
    start(async () => {
      const res = await onToggle()
      if (!res.ok) return void toast.error(res.message)
      toast.success(`${name} ${active ? "deactivated" : "activated"}`)
      router.refresh()
    })

  return (
    <>
      {active ? (
        <ConfirmAction
          title={`Deactivate ${name}?`}
          description="It will be hidden from customers and can't be used for new requests. Existing records stay the same."
          confirmLabel="Deactivate"
          onConfirm={async () => toggle()}
          trigger={
            <Button size="icon" variant="ghost" aria-label={`Deactivate ${name}`} disabled={pending}>
              {pending ? <Loader2 className="animate-spin" /> : <PowerOff className="text-amber-600" />}
            </Button>
          }
        />
      ) : (
        <Button size="icon" variant="ghost" aria-label={`Activate ${name}`} onClick={toggle} disabled={pending}>
          {pending ? <Loader2 className="animate-spin" /> : <Power className="text-primary" />}
        </Button>
      )}
      <ConfirmAction
        title={`Delete ${name}?`}
        description={
          inUse
            ? "This is already used in collection records, so it can't be deleted. Deactivate it instead."
            : "This will permanently delete it. This action cannot be undone."
        }
        confirmLabel="Delete"
        destructive
        onConfirm={async () => {
          if (inUse) return void toast.error("Used in records — deactivate it instead")
          const res = await onDelete()
          if (!res.ok) return void toast.error(res.message)
          toast.success(`${name} deleted`)
          router.refresh()
        }}
        trigger={
          <Button size="icon" variant="ghost" aria-label={`Delete ${name}`}>
            <Trash2 className="text-destructive" />
          </Button>
        }
      />
    </>
  )
}
