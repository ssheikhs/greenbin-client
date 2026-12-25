import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ErrorState } from "@/components/shared/error-state"
import { RequestHeader, RequestOverview } from "@/components/requests/request-overview"
import { getRequest } from "@/lib/api/requests"
import { CustomerActions } from "./customer-actions"

export const metadata: Metadata = { title: "Request details" }

export default async function CustomerRequestPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const res = await getRequest(id)
  if (res.status === 404 || res.status === 400) notFound()
  if (!res.ok || !res.data) return <ErrorState message={res.message} />
  const request = res.data

  return (
    <>
      <Button asChild variant="ghost" size="sm" className="mb-4">
        <Link href="/dashboard/requests">
          <ArrowLeft /> All requests
        </Link>
      </Button>
      <RequestHeader request={request} actions={<CustomerActions request={request} />} />
      {request.status === "AWAITING_PAYMENT" && (
        <p className="mb-6 rounded-2xl border border-amber-500/40 bg-amber-500/10 p-4 text-sm">
          Your waste was collected and the final fee is ready. Pay online to finish this request — the operator will then
          record the recycling details.
        </p>
      )}
      <RequestOverview request={request} showCustomer={false} />
    </>
  )
}
