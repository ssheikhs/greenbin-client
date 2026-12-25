import { PageHeader } from "@/components/dashboard/page-header"
import { ErrorState } from "@/components/shared/error-state"
import { ProfileForm } from "@/components/profile/profile-form"
import { getMyProfile } from "@/lib/api/user"

export async function ProfilePage() {
  const res = await getMyProfile()
  return (
    <>
      <PageHeader title="My profile" description="View and update your account information." />
      {!res.ok || !res.data ? <ErrorState message={res.message} /> : <ProfileForm profile={res.data} />}
    </>
  )
}
