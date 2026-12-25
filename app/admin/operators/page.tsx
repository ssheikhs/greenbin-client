import type { Metadata } from "next"
import Link from "next/link"
import { Eye, UsersRound } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { PageHeader } from "@/components/dashboard/page-header"
import { AdminToolbar } from "@/components/shared/admin-toolbar"
import { EmptyState } from "@/components/shared/empty-state"
import { ErrorState } from "@/components/shared/error-state"
import { ActiveBadge } from "@/components/shared/status-badge"
import { UrlPagination } from "@/components/shared/url-pagination"
import { getOperators } from "@/lib/api/admin"
import { formatDate, initials } from "@/lib/format"
import { simpleSort } from "@/lib/query"
import { CreateOperatorDialog, OperatorStatusButtons } from "./operator-forms"

export const metadata: Metadata = { title: "Operators" }

export default async function OperatorsPage({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const params = await searchParams
  const res = await getOperators({ page: params.page, search: params.search, status: params.status, limit: "10", ...simpleSort(params.sort) })

  return (
    <>
      <PageHeader title="Operators" description="Create and manage the operators who collect waste." action={<CreateOperatorDialog />} />
      <AdminToolbar
        placeholder="Search by name, email or phone"
        statusOptions={[
          { value: "ACTIVE", label: "Active" },
          { value: "INACTIVE", label: "Inactive" },
        ]}
      />
      {!res.ok ? (
        <ErrorState message={res.message} />
      ) : res.data!.length === 0 ? (
        <EmptyState icon={UsersRound} title="No operators found" description="Create an operator account to start assigning pickups." />
      ) : (
        <>
          <div className="overflow-hidden rounded-2xl border bg-card shadow-sm">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="bg-muted/50">
                    <TableHead>Operator</TableHead>
                    <TableHead>Phone</TableHead>
                    <TableHead>Assigned</TableHead>
                    <TableHead>Active</TableHead>
                    <TableHead>Completed</TableHead>
                    <TableHead>Joined</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {res.data!.map((o) => (
                    <TableRow key={o._id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <Avatar className="size-10">
                            <AvatarImage src={o.image || undefined} alt="" />
                            <AvatarFallback>{initials(o.name)}</AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-semibold">{o.name}</p>
                            <p className="text-xs text-muted-foreground">{o.email}</p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="text-sm">{o.phone || "—"}</TableCell>
                      <TableCell>{o.totalAssigned}</TableCell>
                      <TableCell>{o.activeRequests}</TableCell>
                      <TableCell>{o.completedRequests}</TableCell>
                      <TableCell className="text-sm">{formatDate(o.createdAt)}</TableCell>
                      <TableCell>
                        <ActiveBadge active={o.status === "ACTIVE"} />
                      </TableCell>
                      <TableCell className="text-right whitespace-nowrap">
                        <Button asChild size="sm" variant="ghost">
                          <Link href={`/admin/operators/${o._id}`}>
                            <Eye /> View
                          </Link>
                        </Button>
                        <OperatorStatusButtons operator={o} />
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
