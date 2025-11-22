import type { Metadata } from "next"
import dynamic from "next/dynamic"
import { siteConfig } from "@/config"

const Logos = dynamic(
  () =>
    import("@/components/shared/logos").then((mod) => ({ default: mod.Logos })),
  {
    ssr: true,
  }
)

const title = "The best Logo Generator (completely free)"
const description =
  "Generate a logo by configuring the settings below. Download your logo in a variety of layouts and formats."

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "logo generator",
    "free logo maker",
    "create logo",
    "logo creator",
    "custom logo generator",
    "logo builder",
    ...siteConfig.keywords,
  ],
  alternates: {
    canonical: `${siteConfig.baseUrl}/logos`,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: `${siteConfig.baseUrl}/logos`,
    title,
    description,
    siteName: siteConfig.name,
    images: [
      {
        url: siteConfig.ogImage,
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
    images: [siteConfig.ogImage],
    creator: siteConfig.links.twitter,
  },
}

export default function Page() {
  return <Logos />
}
