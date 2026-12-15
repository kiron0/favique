"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

import { CopyButton } from "./copy-button"

const html = `<link rel="icon" href="/favicon.ico" sizes="any" />
<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
<link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
<link rel="manifest" href="/manifest.webmanifest" />`

const guides = {
  HTML: html,
  "Next.js": `// src/app/layout.tsx
export const metadata = {
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  manifest: "/manifest.webmanifest",
}`,
  "React/Vite": `Copy all files to public/, then add this inside <head> in index.html:

${html}`,
  WordPress: `1. Upload apple-touch-icon.png as Site Icon:
   Appearance → Customize → Site Identity → Site Icon

2. Upload the remaining pack files to the site root.

3. Add the HTML link tags with your theme's header tool or wp_head hook.`,
  Shopify: `1. Open Online Store → Themes → Customize.
2. Go to Theme settings → Logo (or Favicon).
3. Upload android-chrome-512x512.png as the favicon image.

For full pack support, upload the other files to Content → Files and add their
Shopify CDN URLs as link tags in theme.liquid before </head>.`,
  Squarespace: `1. Open Design → Browser Icon.
2. Upload android-chrome-512x512.png.
3. Save, then allow time for browser and CDN caches to refresh.

Squarespace manages the generated favicon variants; no HTML edit is needed.`,
} as const

type Guide = keyof typeof guides

export function Installation() {
  const [active, setActive] = React.useState<Guide>("HTML")

  return (
    <section
      aria-labelledby="installation-title"
      className="max-w-4xl space-y-6"
    >
      <div className="space-y-2">
        <h2 id="installation-title" className="text-2xl">
          Install your favicon
        </h2>
        <p className="text-muted-foreground">
          Extract the ZIP, copy assets to your public site root, then choose
          your platform.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-[260px_minmax(0,1fr)]">
        <div className="rounded-xl border p-4 md:h-76">
          <p className="mb-3 text-sm font-medium">Pack files</p>
          <pre className="text-muted-foreground overflow-x-auto text-xs leading-6">{`public/
├── android-chrome-192x192.png
├── android-chrome-512x512.png
├── apple-touch-icon.png
├── favicon-16x16.png
├── favicon-32x32.png
├── mstile-150x150.png
├── favicon.ico
├── manifest.webmanifest
└── README.txt`}</pre>
        </div>

        <div className="flex min-w-0 flex-col gap-3 md:h-76">
          <div
            role="tablist"
            aria-label="Installation platform"
            className="flex gap-1 overflow-x-auto pb-1"
          >
            {(Object.keys(guides) as Guide[]).map((guide) => (
              <button
                key={guide}
                type="button"
                role="tab"
                aria-selected={active === guide}
                onClick={() => setActive(guide)}
                className={cn(
                  "shrink-0 rounded-md px-3 py-2 text-sm font-medium transition-colors duration-150",
                  active === guide
                    ? "bg-brand/10 text-brand-ink"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                {guide}
              </button>
            ))}
          </div>
          <div
            role="tabpanel"
            className="bg-muted/40 relative min-h-0 min-w-0 flex-1 overflow-y-auto rounded-xl border p-4 pr-14"
          >
            <div className="absolute top-2 right-2">
              <CopyButton content={guides[active]} />
            </div>
            <pre className="overflow-x-auto text-sm leading-6 wrap-break-word whitespace-pre-wrap">
              <code>{guides[active]}</code>
            </pre>
          </div>
        </div>
      </div>

      <details className="rounded-xl border p-4">
        <summary className="cursor-pointer text-sm font-medium">
          Did this work? Troubleshooting
        </summary>
        <ul className="text-muted-foreground mt-3 list-disc space-y-2 pl-5 text-sm">
          <li>Hard-refresh and clear the browser favicon cache</li>
          <li>Confirm the files return HTTP 200 at their root paths</li>
          <li>Purge the CDN cache after replacing existing assets</li>
          <li>
            Apple touch icons may update only after removing and re-adding the
            home screen shortcut
          </li>
        </ul>
      </details>
    </section>
  )
}
