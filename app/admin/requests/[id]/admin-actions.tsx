"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Ban, CheckCircle2, Loader2, Trash2, UserCog, XCircle } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { ConfirmAction } from "@/components/shared/confirm-action"
import { Field } from "@/components/shared/field"
import { approveRequestAction, cancelRequestAction, deleteRequestAction, rejectRequestAction } from "@/lib/actions/requests"
import { CANCELLABLE } from "@/lib/constants"
import type { CollectionRequest, Operator } from "@/lib/types"

function AssignDialog({ request, operators }: { request: CollectionRequest; operators: Operator[] }) {
  const router = useRouter()
  const reassign = request.status !== "REQUESTED"
  const [open, setOpen] = useState(false)
  const [operatorId, setOperatorId] = useState("")
  const [error, setError] = useState("")
  const [saving, setSaving] = useState(false)

  const save = async () => {
    if (!operatorId) return setError("Select an operator")
    setSaving(true)
    const res = await approveRequestAction(request._id, operatorId)
    setSaving(false)
    if (!res.ok) return setError(res.message || "Could not assign")
    toast.success(reassign ? "Operator reassigned" : "Request approved and operator assigned")
    setOpen(false)
    router.refresh()
  }

  return (
    <Dialog open={open} onOpenChange={(o) => !saving && setOpen(o)}>
      <DialogTrigger asChild>
        {reassign ? (
          <Button variant="outline">
            <UserCog /> Reassign operator
          </Button>
        ) : (
          <Button>
            <CheckCircle2 /> Approve & assign
          </Button>
        )}
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{reassign ? "Reassign operator" : "Approve request"}</DialogTitle>
          <DialogDescription>
            {reassign
              ? "The new operator will confirm a new pickup schedule. Both operators and the customer are notified."
              : "Choose an active operator for this pickup. The customer and operator will be notified."}
          </DialogDescription>
        </DialogHeader>
        <Field id="operator" label="Operator" error={error} required>
          <Select
            value={operatorId}
            onValueChange={(v) => {
              setOperatorId(v)
              setError("")
            }}
          >
            <SelectTrigger id="operator" className="w-full">
              <SelectValue placeholder={operators.length ? "Select an operator" : "No active operators"} />
            </SelectTrigger>
            <SelectContent>
              {operators
                .filter((o) => o._id !== request.operator?.id)
                .map((o) => (
                  <SelectItem key={o._id} value={o._id}>
                    {o.name} · {o.activeRequests} active
                  </SelectItem>
                ))}
            </SelectContent>
          </Select>
        </Field>
        <DialogFooter>
          <Button variant="outline" onClick={() => setOpen(false)} disabled={saving}>
            Cancel
          </Button>
          <Button onClick={save} disabled={saving}>
            {saving && <Loader2 className="animate-spin" />} {reassign ? "Reassign" : "Approve"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

function RejectDialog({ request }: { request: CollectionRequest }) {
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const [reason, setReason] = useState("")
  const [error, setError] = useState("")
  const [saving, setSaving] = useState(false)

  const save = async () => {
    if (reason.trim().length < 5) return setError("Write a reason with at least 5 characters")
    setSaving(true)
    const res = await rejectRequestAction(request._id, reason.trim())
    setSaving(false)
    if (!res.ok) return setError(res.message || "Could not reject")
    toast.success("Request rejected")
    setOpen(false)
    router.refresh()
  }

  return (
    <Dialog open={open} onOpenChange={(o) => !saving && setOpen(o)}>
      <DialogTrigger asChild>
        <Button variant="outline" className="text-destructive">
          <XCircle /> Reject
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Reject {request.requestNumber}</DialogTitle>
          <DialogDescription>The customer will see this reason in their dashboard.</DialogDescription>
        </DialogHeader>
        <Field id="reason" label="Rejection reason" error={error} required>
          <Textarea id="reason" maxLength={300} value={reason} onChange={(e) => setReason(e.target.value)} placeholder="e.g. We don't serve this address yet" />
        </Field>
        <DialogFooter>
          <Button variant="outline" onClick={() => setOpen(false)} disabled={saving}>
            Cancel
          </Button>
          <Button variant="destructive" onClick={save} disabled={saving}>
            {saving && <Loader2 className="animate-spin" />} Reject request
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

export function AdminActions({ request, operators }: { request: CollectionRequest; operators: Operator[] }) {
  const router = useRouter()
  const beforeCollection = CANCELLABLE.includes(request.status)
  const deletable =
    ["REQUESTED", "REJECTED", "CANCELLED"].includes(request.status) &&
    request.paymentStatus === "UNPAID" &&
    !request.collectionInfo?.collectedAt

  return (
    <>
      {beforeCollection && <AssignDialog request={request} operators={operators} />}
      {beforeCollection && <RejectDialog request={request} />}
      {beforeCollection && request.status !== "REQUESTED" && (
        <ConfirmAction
          title="Cancel this request?"
          description="The customer and operator will be notified."
          confirmLabel="Cancel request"
          destructive
          onConfirm={async () => {
            const res = await cancelRequestAction(request._id, "Cancelled by admin")
            if (!res.ok) return void toast.error(res.message)
            toast.success("Request cancelled")
            router.refresh()
          }}
          trigger={
            <Button variant="outline">
              <Ban /> Cancel
            </Button>
          }
        />
      )}
      {deletable && (
        <ConfirmAction
          title="Delete this request permanently?"
          description="This removes the request from the database. Only requests without collection or payment records can be deleted."
          confirmLabel="Delete"
          destructive
          onConfirm={async () => {
            const res = await deleteRequestAction(request._id)
            if (!res.ok) return void toast.error(res.message)
            toast.success("Request deleted")
            router.push("/admin/requests")
          }}
          trigger={
            <Button variant="ghost" size="icon" className="text-destructive" aria-label="Delete request">
              <Trash2 />
            </Button>
          }
        />
      )}
    </>
  )
}
