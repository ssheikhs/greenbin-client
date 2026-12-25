import type { Metadata } from "next"
import { Shapes } from "lucide-react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { PageHeader } from "@/components/dashboard/page-header"
import { AdminToolbar } from "@/components/shared/admin-toolbar"
import { EmptyState } from "@/components/shared/empty-state"
import { ErrorState } from "@/components/shared/error-state"
import { SafeImage } from "@/components/shared/safe-image"
import { ActiveBadge } from "@/components/shared/status-badge"
import { UrlPagination } from "@/components/shared/url-pagination"
import { getAdminCategories } from "@/lib/api/admin"
import { formatMoney } from "@/lib/format"
import { simpleSort } from "@/lib/query"
import { CategoryForm } from "./category-form"
import { CategoryRowActions } from "./category-row-actions"

export const metadata: Metadata = { title: "Waste Categories" }

export default async function AdminCategoriesPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | undefined>>
}) {
  const params = await searchParams
  const res = await getAdminCategories({ page: params.page, search: params.search, status: params.status, limit: "10", ...simpleSort(params.sort) })

  return (
    <>
      <PageHeader title="Waste categories" description="Categories also power the Services and Waste Categories pages." action={<CategoryForm />} />
      <AdminToolbar placeholder="Search categories" />
      {!res.ok ? (
        <ErrorState message={res.message} />
      ) : res.data!.length === 0 ? (
        <EmptyState icon={Shapes} title="No categories found" description="Create your first waste category." />
      ) : (
        <>
          <div className="overflow-hidden rounded-2xl border bg-card shadow-sm">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="bg-muted/50">
                    <TableHead>Category</TableHead>
                    <TableHead>Price / kg</TableHead>
                    <TableHead>Examples</TableHead>
                    <TableHead>Used in</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {res.data!.map((c) => (
                    <TableRow key={c._id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <SafeImage src={c.image} alt="" className="size-12 rounded-lg" />
                          <div className="min-w-0">
                            <p className="font-semibold">{c.name}</p>
                            <p className="max-w-64 truncate text-xs text-muted-foreground">{c.description}</p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="font-semibold">{formatMoney(c.pricePerKg)}</TableCell>
                      <TableCell className="max-w-52 truncate text-sm">{c.examples.join(", ") || "—"}</TableCell>
                      <TableCell>{c.usageCount ?? 0} requests</TableCell>
                      <TableCell>
                        <ActiveBadge active={c.isActive} />
                      </TableCell>
                      <TableCell className="text-right whitespace-nowrap">
                        <CategoryForm category={c} />
                        <CategoryRowActions category={c} />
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
