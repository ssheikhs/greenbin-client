import Link from "next/link"
import { cn } from "@/lib/utils"

// GreenBin mark: a bin with a leaf, drawn inline so it works in light and dark mode
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={cn("size-9", className)} aria-hidden="true">
      <rect width="40" height="40" rx="12" className="fill-primary" />
      <path d="M11 14h18l-1.6 16.2A2 2 0 0 1 25.4 32H14.6a2 2 0 0 1-2-1.8L11 14Z" fill="white" opacity="0.95" />
      <rect x="9.5" y="10.5" width="21" height="3" rx="1.5" fill="white" />
      <path d="M17 9.5c0-1.1.9-2 2-2h2a2 2 0 0 1 2 2" stroke="white" strokeWidth="1.6" fill="none" />
      <path
        d="M20 28c-3-1.2-4.2-3.8-3.4-6.8 2.9-.2 5.4.9 6.4 3.4.4-2.3 1.6-4 3.3-5-0.1 3.6-1.9 6.8-6.3 8.4Z"
        className="fill-primary"
      />
    </svg>
  )
}

export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" className={cn("flex items-center gap-2.5", className)} aria-label="GreenBin home">
      <LogoMark />
      <span className="font-heading text-xl font-extrabold tracking-tight">
        Green<span className="text-primary">Bin</span>
      </span>
    </Link>
  )
}
