import Link from "next/link"
import { Button } from "@/components/ui/button"

export function ErrorScreen({
  code,
  title,
  message,
  children,
}: {
  code: string
  title: string
  message: string
  children?: React.ReactNode
}) {
  return (
    <section className="grid min-h-[70vh] place-items-center px-4 py-16">
      <div className="max-w-lg text-center">
        <p className="font-heading text-8xl font-extrabold text-primary/20 sm:text-9xl">{code}</p>
        <h1 className="-mt-4 text-3xl font-extrabold sm:text-4xl">{title}</h1>
        <p className="mt-4 text-muted-foreground">{message}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {children ?? (
            <Button asChild size="lg">
              <Link href="/">Back to home</Link>
            </Button>
          )}
        </div>
      </div>
    </section>
  )
}
