import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ErrorState } from "@/components/shared/error-state"
import { RequestHeader, RequestOverview } from "@/components/requests/request-overview"
import { getActiveCenters } from "@/lib/api/public"
import { getRequest } from "@/lib/api/requests"
import { OperatorWorkflow } from "./operator-workflow"

export const metadata: Metadata = { title: "Manage request" }

export default async function OperatorRequestPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const [res, centers] = await Promise.all([getRequest(id), getActiveCenters()])
  if (res.status === 404 || res.status === 400) notFound()
  if (!res.ok || !res.data) return <ErrorState message={res.message} />
  const request = res.data

  return (
    <>
      <Button asChild variant="ghost" size="sm" className="mb-4">
        <Link href="/operator/requests">
          <ArrowLeft /> Assigned requests
        </Link>
      </Button>
      <RequestHeader request={request} />
      <div className="mb-6">
        <OperatorWorkflow request={request} centers={centers.data ?? []} />
      </div>
      <RequestOverview request={request} showOperator={false} />
    </>
  )
}
