import type { Metadata } from "next"
import { Factory } from "lucide-react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { PageHeader } from "@/components/dashboard/page-header"
import { AdminToolbar } from "@/components/shared/admin-toolbar"
import { EmptyState } from "@/components/shared/empty-state"
import { ErrorState } from "@/components/shared/error-state"
import { ActiveBadge } from "@/components/shared/status-badge"
import { UrlPagination } from "@/components/shared/url-pagination"
import { getAdminCenters } from "@/lib/api/admin"
import { getActiveCategories } from "@/lib/api/public"
import { simpleSort } from "@/lib/query"
import { CenterForm } from "./center-form"
import { CenterRowActions } from "./center-row-actions"

export const metadata: Metadata = { title: "Recycling Centers" }

export default async function CentersPage({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const params = await searchParams
  const [res, categories] = await Promise.all([
    getAdminCenters({ page: params.page, search: params.search, status: params.status, limit: "10", ...simpleSort(params.sort) }),
    getActiveCategories(),
  ])
  const cats = categories.data ?? []

  return (
    <>
      <PageHeader
        title="Recycling centers"
        description="Operators pick an active center when recording how waste was processed."
        action={<CenterForm categories={cats} />}
      />
      <AdminToolbar placeholder="Search by name or city" />
      {!res.ok ? (
        <ErrorState message={res.message} />
      ) : res.data!.length === 0 ? (
        <EmptyState icon={Factory} title="No recycling centers found" />
      ) : (
        <>
          <div className="overflow-hidden rounded-2xl border bg-card shadow-sm">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="bg-muted/50">
                    <TableHead>Center</TableHead>
                    <TableHead>City</TableHead>
                    <TableHead>Accepts</TableHead>
                    <TableHead>Phone</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {res.data!.map((c) => (
                    <TableRow key={c._id}>
                      <TableCell>
                        <p className="font-semibold">{c.name}</p>
                        <p className="text-xs text-muted-foreground">{c.address}</p>
                      </TableCell>
                      <TableCell>{c.city}</TableCell>
                      <TableCell className="max-w-60 truncate text-sm">{c.acceptedCategories.map((a) => a.name).join(", ") || "—"}</TableCell>
                      <TableCell className="text-sm">{c.phone || "—"}</TableCell>
                      <TableCell>
                        <ActiveBadge active={c.isActive} />
                      </TableCell>
                      <TableCell className="text-right whitespace-nowrap">
                        <CenterForm center={c} categories={cats} />
                        <CenterRowActions center={c} />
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
