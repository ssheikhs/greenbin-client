import type { Metadata } from "next"
import { MapPinned } from "lucide-react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { PageHeader } from "@/components/dashboard/page-header"
import { AdminToolbar } from "@/components/shared/admin-toolbar"
import { EmptyState } from "@/components/shared/empty-state"
import { ErrorState } from "@/components/shared/error-state"
import { ActiveBadge } from "@/components/shared/status-badge"
import { UrlPagination } from "@/components/shared/url-pagination"
import { getAdminAreas } from "@/lib/api/admin"
import { formatDate } from "@/lib/format"
import { simpleSort } from "@/lib/query"
import { AreaForm } from "./area-form"
import { AreaRowActions } from "./area-row-actions"

export const metadata: Metadata = { title: "Service Areas" }

export default async function AreasPage({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const params = await searchParams
  const res = await getAdminAreas({ page: params.page, search: params.search, status: params.status, limit: "10", ...simpleSort(params.sort) })

  return (
    <>
      <PageHeader title="Service areas" description="Customers can only request pickups from active areas." action={<AreaForm />} />
      <AdminToolbar placeholder="Search by area or city" />
      {!res.ok ? (
        <ErrorState message={res.message} />
      ) : res.data!.length === 0 ? (
        <EmptyState icon={MapPinned} title="No service areas found" />
      ) : (
        <>
          <div className="overflow-hidden rounded-2xl border bg-card shadow-sm">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="bg-muted/50">
                    <TableHead>Area</TableHead>
                    <TableHead>City / district</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead>Added</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {res.data!.map((a) => (
                    <TableRow key={a._id}>
                      <TableCell className="font-semibold">{a.name}</TableCell>
                      <TableCell>{a.city}</TableCell>
                      <TableCell className="max-w-72 truncate text-sm text-muted-foreground">{a.description || "—"}</TableCell>
                      <TableCell className="text-sm">{formatDate(a.createdAt)}</TableCell>
                      <TableCell>
                        <ActiveBadge active={a.isActive} />
                      </TableCell>
                      <TableCell className="text-right whitespace-nowrap">
                        <AreaForm area={a} />
                        <AreaRowActions area={a} />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>
          <UrlPagination page={res.meta!.page} totalPages={res.meta!.totalPages} />
        </>
      )}
    </>
  )
}
