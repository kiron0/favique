import { type Metadata } from "next"
import { siteConfig } from "@/config"
import { getOgImageUrl } from "@/utils/og-image"

import { ArticleStructuredData } from "@/components/article-structured-data"
import { Banner } from "@/components/banner"
import { BreadcrumbStructuredData } from "@/components/breadcrumb-structured-data"
import { WhatIsAFavicon } from "@/components/shared/tutorials/what-is-a-favicon"

const title = "What is a Favicon? - Complete Guide"
const description =
  "Learn what a favicon is, why it's important, and how to create one for your website. Complete guide to favicons for web developers."
const ogImage = getOgImageUrl(title, description)

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "what is favicon",
    "favicon definition",
    "favicon guide",
    "favicon tutorial",
    "website favicon",
    ...siteConfig.keywords,
  ],
  alternates: {
    canonical: `${siteConfig.baseUrl}/tutorials/what-is-a-favicon`,
  },
  openGraph: {
    type: "article",
    locale: "en_US",
    url: `${siteConfig.baseUrl}/tutorials/what-is-a-favicon`,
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
  const url = `${siteConfig.baseUrl}/tutorials/what-is-a-favicon`

  return (
    <>
      <ArticleStructuredData
        title={title}
        description={description}
        url={url}
      />
      <BreadcrumbStructuredData
        items={[
          { name: "Home", url: siteConfig.baseUrl },
          { name: "Tutorials", url: `${siteConfig.baseUrl}/tutorials` },
          { name: title, url },
        ]}
      />
      <div className="space-y-4 pb-2 md:space-y-6 lg:space-y-8">
        <Banner
          label="Tutorials"
          title="Learn what a favicon is and why it matters."
          description="Understand what favicons do, where they appear, and why they are part of a complete web presence."
          steps={[
            "Understand what a favicon is",
            "Learn where it appears across browsers and devices",
            "Use that context before creating your own",
          ]}
        />
        <div className="mx-auto w-full max-w-7xl space-y-20">
          <div className="mx-4 flex-col space-y-12 xl:mx-0">
            <WhatIsAFavicon />
          </div>
        </div>
      </div>
    </>
  )
}
