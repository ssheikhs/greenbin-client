import { Navbar } from "@/components/site/navbar"
import { Footer } from "@/components/site/footer"
import { ChatWidget } from "@/components/site/chat-widget"
import { getSession } from "@/lib/core/server"
import { getActiveCategories } from "@/lib/api/public"

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const [session, categories] = await Promise.all([getSession().catch(() => null), getActiveCategories()])
  const user = session
    ? { name: session.user.name, email: session.user.email, image: session.user.image, role: session.user.role }
    : null

  return (
    <>
      <Navbar user={user} />
      <main className="flex-1">{children}</main>
      <Footer categories={categories.data ?? []} />
      <ChatWidget />
    </>
  )
}
