import Link from "next/link"
import { Mail, MapPin, Phone } from "lucide-react"
import { Logo } from "@/components/shared/logo"
import { FacebookIcon, InstagramIcon, XIcon, YoutubeIcon } from "@/components/shared/social-icons"
import { SITE } from "@/lib/constants"
import type { Category } from "@/lib/types"

const QUICK_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Our Services" },
  { href: "/waste-categories", label: "Waste Categories" },
  { href: "/dashboard/request-pickup", label: "Request Pickup" },
]

const SOCIAL = [
  { href: "https://facebook.com", label: "Facebook", icon: FacebookIcon },
  { href: "https://x.com", label: "X", icon: XIcon },
  { href: "https://instagram.com", label: "Instagram", icon: InstagramIcon },
  { href: "https://youtube.com", label: "YouTube", icon: YoutubeIcon },
]

export function Footer({ categories }: { categories: Category[] }) {
  return (
    <footer className="mt-auto bg-forest text-white/80 dark:bg-card">
      <div className="container-page grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-4">
          <Logo className="w-fit text-white" />
          <p className="text-sm leading-relaxed">
            GreenBin connects households and businesses with reliable waste pickup, then sorts and recycles what we
            collect, so less waste ends up in drains, rivers and landfills.
          </p>
          <div className="flex gap-2">
            {SOCIAL.map(({ href, label, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="grid size-9 place-items-center rounded-full bg-white/10 transition hover:bg-lime hover:text-forest"
              >
                <Icon className="size-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="mb-4 font-heading text-lg font-bold text-white">Quick Links</h3>
          <ul className="space-y-2.5 text-sm">
            {QUICK_LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="transition hover:text-lime">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 font-heading text-lg font-bold text-white">Waste Categories</h3>
          <ul className="space-y-2.5 text-sm">
            {categories.slice(0, 6).map((c) => (
              <li key={c._id}>
                <Link href={`/waste-categories?category=${c._id}`} className="transition hover:text-lime">
                  {c.name}
                </Link>
              </li>
            ))}
            {categories.length === 0 && (
              <li>
                <Link href="/waste-categories" className="transition hover:text-lime">
                  View all categories
                </Link>
              </li>
            )}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 font-heading text-lg font-bold text-white">Contact Us</h3>
          <ul className="space-y-3 text-sm">
            <li className="flex gap-3">
              <MapPin className="size-5 shrink-0 text-lime" /> {SITE.address}
            </li>
            <li>
              <a href={`mailto:${SITE.email}`} className="flex gap-3 transition hover:text-lime">
                <Mail className="size-5 shrink-0 text-lime" /> {SITE.email}
              </a>
            </li>
            <li>
              <a href={`tel:${SITE.phone.replace(/[\s-]/g, "")}`} className="flex gap-3 transition hover:text-lime">
                <Phone className="size-5 shrink-0 text-lime" /> {SITE.phone}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-page flex flex-col items-center justify-between gap-3 py-5 text-xs sm:flex-row">
          <p>© {new Date().getFullYear()} GreenBin. All rights reserved.</p>
          <div className="flex gap-5">
            <Link href="/privacy" className="hover:text-lime">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-lime">
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
