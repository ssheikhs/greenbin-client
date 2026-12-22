import { RoleLayout } from "@/components/dashboard/role-layout"

export default function CustomerLayout({ children }: { children: React.ReactNode }) {
  return (
    <RoleLayout role="CUSTOMER" path="/dashboard">
      {children}
    </RoleLayout>
  )
}
