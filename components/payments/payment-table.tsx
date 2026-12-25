"use client"

import Link from "next/link"
import { Eye } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { PaymentStatusBadge } from "@/components/shared/status-badge"
import { formatDateTime, formatMoney, titleCase } from "@/lib/format"
import type { Payment } from "@/lib/types"

function Row({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex justify-between gap-4 border-b py-2.5 text-sm last:border-0">
      <span className="text-muted-foreground">{label}</span>
      <span className="text-right font-medium break-all">{value || "—"}</span>
    </div>
  )
}

export function PaymentTable({ payments, admin, requestBase }: { payments: Payment[]; admin?: boolean; requestBase: string }) {
  return (
    <div className="overflow-hidden rounded-2xl border bg-card shadow-sm">
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/50">
              <TableHead>Request</TableHead>
              {admin && <TableHead>Customer</TableHead>}
              <TableHead>Transaction ID</TableHead>
              <TableHead>Amount</TableHead>
              <TableHead>Method</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Details</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {payments.map((p) => (
              <TableRow key={p._id}>
                <TableCell className="font-semibold">{p.requestNumber}</TableCell>
                {admin && (
                  <TableCell>
                    <p className="font-medium">{p.customerName}</p>
                    <p className="text-xs text-muted-foreground">{p.customerEmail}</p>
                  </TableCell>
                )}
                <TableCell className="max-w-44 truncate font-mono text-xs">{p.transactionId ?? "—"}</TableCell>
                <TableCell className="font-semibold whitespace-nowrap">{formatMoney(p.amount)}</TableCell>
                <TableCell className="capitalize">{p.method}</TableCell>
                <TableCell className="text-sm whitespace-nowrap">{formatDateTime(p.paidAt ?? p.createdAt)}</TableCell>
                <TableCell>
                  <PaymentStatusBadge status={p.status} />
                </TableCell>
                <TableCell className="text-right">
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button size="sm" variant="outline">
                        <Eye /> View
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Payment details</DialogTitle>
                      </DialogHeader>
                      <div>
                        <Row label="Request number" value={p.requestNumber} />
                        <Row label="Customer" value={`${p.customerName} (${p.customerEmail})`} />
                        <Row label="Amount" value={formatMoney(p.amount)} />
                        <Row label="Status" value={titleCase(p.status)} />
                        <Row label="Provider" value={p.provider} />
                        <Row label="Payment method" value={p.method} />
                        <Row label="Transaction ID" value={<span className="font-mono text-xs">{p.transactionId}</span>} />
                        <Row label="Session ID" value={<span className="font-mono text-xs">{p.sessionId}</span>} />
                        <Row label="Started" value={formatDateTime(p.createdAt)} />
                        <Row label="Paid at" value={formatDateTime(p.paidAt)} />
                        {p.failureReason && <Row label="Note" value={p.failureReason} />}
                      </div>
                      <Button asChild variant="outline">
                        <Link href={`${requestBase}/${p.request}`}>Open request</Link>
                      </Button>
                    </DialogContent>
                  </Dialog>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
