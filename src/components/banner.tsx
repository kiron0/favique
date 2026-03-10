interface BannerProps {
  label: string
  title: string
  description: string
  steps: string[]
}

export function Banner({ label, title, description, steps }: BannerProps) {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 pt-8 xl:px-0 xl:pt-10">
      <section className="grid w-full gap-8 border-b pb-8 lg:grid-cols-[minmax(0,1fr)_280px] lg:gap-10">
        <div className="space-y-4">
          <span className="text-muted-foreground text-xs font-semibold tracking-[0.16em] uppercase">
            {label}
          </span>
          <div className="space-y-3">
            <h1 className="max-w-3xl text-3xl font-bold tracking-tight md:text-4xl">
              {title}
            </h1>
            <p className="text-muted-foreground max-w-2xl text-sm leading-6 md:text-base">
              {description}
            </p>
          </div>
        </div>

        <div className="border-t pt-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6">
          <p className="text-muted-foreground text-xs font-semibold tracking-[0.16em] uppercase">
            How it works
          </p>
          <div className="mt-4 space-y-3 text-sm leading-6">
            {steps.map((step, index) => (
              <p key={step}>
                <strong>{index + 1}.</strong> {step}
              </p>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
