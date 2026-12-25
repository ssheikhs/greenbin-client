import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ErrorState } from "@/components/shared/error-state"
import { RequestHeader, RequestOverview } from "@/components/requests/request-overview"
import { getActiveOperators } from "@/lib/api/admin"
import { getRequest } from "@/lib/api/requests"
import { AdminActions } from "./admin-actions"

export const metadata: Metadata = { title: "Request details" }

export default async function AdminRequestPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const [res, operators] = await Promise.all([getRequest(id), getActiveOperators()])
  if (res.status === 404 || res.status === 400) notFound()
  if (!res.ok || !res.data) return <ErrorState message={res.message} />
  const request = res.data

  return (
    <>
      <Button asChild variant="ghost" size="sm" className="mb-4">
        <Link href="/admin/requests">
          <ArrowLeft /> All requests
        </Link>
      </Button>
      <RequestHeader request={request} actions={<AdminActions request={request} operators={operators.data ?? []} />} />
      <RequestOverview request={request} />
    </>
  )
}
