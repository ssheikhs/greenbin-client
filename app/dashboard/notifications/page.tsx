import type { Metadata } from "next"
import { NotificationsPage } from "@/components/profile/notifications-page"

export const metadata: Metadata = { title: "Notifications" }

export default async function Page({ searchParams }: { searchParams: Promise<{ page?: string }> }) {
  const { page } = await searchParams
  return <NotificationsPage page={page} />
}
