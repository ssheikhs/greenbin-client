export function PageHero({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  return (
    <section className="relative overflow-hidden border-b bg-secondary/40">
      <div className="absolute inset-0 bg-dots opacity-50" aria-hidden="true" />
      <div className="relative container-page py-14 text-center md:py-20">
        <p className="mb-3 inline-flex rounded-full bg-primary/10 px-3 py-1 text-xs font-bold tracking-widest text-primary uppercase">
          {eyebrow}
        </p>
        <h1 className="mx-auto max-w-3xl text-4xl font-extrabold text-balance md:text-5xl">{title}</h1>
        <p className="mx-auto mt-4 max-w-2xl text-muted-foreground md:text-lg">{description}</p>
      </div>
    </section>
  )
}
