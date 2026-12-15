interface BannerProps {
  label: string
  title: string
  description: string
  steps: string[]
}

export function Banner({ label, title, description, steps }: BannerProps) {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 pt-8 xl:px-0 xl:pt-12">
      <section className="grid w-full gap-8 border-b pb-8 lg:grid-cols-[minmax(0,1fr)_280px] lg:gap-12 lg:pb-12">
        <div className="space-y-3">
          <p className="text-brand-ink text-sm font-medium">{label}</p>
          <div className="space-y-4">
            <h1 className="max-w-3xl text-4xl leading-tight text-balance md:text-5xl md:leading-[1.08]">
              {title}
            </h1>
            <p className="text-muted-foreground max-w-2xl text-base leading-7 text-pretty">
              {description}
            </p>
          </div>
        </div>

        <div className="border-t pt-6 lg:border-t-0 lg:border-l lg:pt-1 lg:pl-8">
          <p className="text-sm font-medium">How it works</p>
          <ol className="mt-4 space-y-3 text-sm leading-6">
            {steps.map((step, index) => (
              <li key={step} className="flex gap-3">
                <span className="text-muted-foreground w-4 shrink-0 font-mono text-xs leading-6 tabular-nums">
                  {index + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </div>
  )
}
