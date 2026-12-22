import type { Metadata } from "next"
import { PageHeader } from "@/components/dashboard/page-header"
import { EmptyState } from "@/components/shared/empty-state"
import { ErrorState } from "@/components/shared/error-state"
import { getActiveAreas, getActiveCategories } from "@/lib/api/public"
import { getMyProfile } from "@/lib/api/user"
import { RequestForm } from "./request-form"

export const metadata: Metadata = { title: "Request Pickup" }

export default async function RequestPickupPage() {
  const [categories, areas, profile] = await Promise.all([getActiveCategories(), getActiveAreas(), getMyProfile()])

  return (
    <>
      <PageHeader title="Request a pickup" description="Tell us what to collect and where. It only takes a minute." />
      {!categories.ok || !areas.ok ? (
        <ErrorState message={categories.message || areas.message} />
      ) : categories.data!.length === 0 || areas.data!.length === 0 ? (
        <EmptyState
          title="Pickups are not available right now"
          description="There are no active waste categories or service areas at the moment. Please try again later."
        />
      ) : (
        <RequestForm
          categories={categories.data!}
          areas={areas.data!}
          defaultAddress={profile.data?.address ?? ""}
        />
      )}
    </>
  )
}
