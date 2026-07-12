import type { Metadata } from "next"
import dynamic from "next/dynamic"
import { siteConfig } from "@/config"
import { getOgImageUrl } from "@/utils/og-image"

const Colors = dynamic(
  () =>
    import("@/components/shared/colors").then((mod) => ({
      default: mod.Colors,
    })),
  {
    ssr: true,
  }
)

const title = "Color Converter - HEX, RGB, HSL, OKLCH"
const description =
  "Convert colors between HEX, RGB, HSL, and OKLCH formats quickly and easily. Free online color converter tool."
const ogImage = getOgImageUrl(title, description)

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "color converter",
    "hex to rgb",
    "rgb to hex",
    "hsl converter",
    "oklch converter",
    "color picker",
    "color tool",
    ...siteConfig.keywords,
  ],
  alternates: {
    canonical: `${siteConfig.baseUrl}/colors`,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: `${siteConfig.baseUrl}/colors`,
    title,
    description,
    siteName: siteConfig.name,
    images: [
      {
        url: ogImage,
        width: 1200,
        height: 630,
        alt: title,
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [ogImage],
    creator: siteConfig.links.twitter,
  },
}

export default function Page() {
  return <Colors />
}
