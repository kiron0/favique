import { FontVariant } from "@/lib/fonts"

interface FontLoaderOptions {
  family: string
  variant?: FontVariant
  timeout?: number
}

const loadedFonts = new Map<string, Promise<boolean>>()

export function loadFonts({
  family,
  variant = { weight: "400", style: "normal" },
  timeout = 5000,
}: FontLoaderOptions): Promise<boolean> {
  const descriptor = `${family}:${variant.weight}${variant.style === "italic" ? "italic" : ""}`

  const cached = loadedFonts.get(descriptor)
  if (cached) return cached

  const request = import("webfontloader").then(
    ({ default: WebFont }) =>
      new Promise<boolean>((resolve) => {
        WebFont.load({
          google: { families: [descriptor] },
          classes: false,
          events: true,
          active: () => resolve(true),
          inactive: () => resolve(false),
          timeout,
        })
      })
  )

  loadedFonts.set(descriptor, request)
  request.then((loaded) => {
    if (!loaded) loadedFonts.delete(descriptor)
  })

  return request
}
