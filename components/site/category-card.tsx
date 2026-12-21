import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { SafeImage } from "@/components/shared/safe-image"
import { formatMoney } from "@/lib/format"
import type { Category } from "@/lib/types"

export function CategoryCard({ category, href }: { category: Category; href?: string }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border bg-card shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <div className="relative aspect-[20/13] overflow-hidden">
        <SafeImage
          src={category.image}
          alt={category.name}
          className="size-full transition duration-500 group-hover:scale-105"
        />
        <span className="absolute top-3 right-3 rounded-full bg-background/90 px-3 py-1 text-xs font-bold text-primary shadow-sm">
          {formatMoney(category.pricePerKg)}/kg
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-xl font-bold">{category.name}</h3>
        <p className="mt-2 line-clamp-3 flex-1 text-sm text-muted-foreground">{category.description}</p>
        <Link
          href={href ?? `/waste-categories?category=${category._id}`}
          className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-primary"
        >
          Learn more <ArrowRight className="size-4 transition group-hover:translate-x-1" />
        </Link>
      </div>
    </article>
  )
}
