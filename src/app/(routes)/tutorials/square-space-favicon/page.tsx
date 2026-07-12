import { type Metadata } from "next"
import { siteConfig } from "@/config"
import { getOgImageUrl } from "@/utils/og-image"

import { ArticleStructuredData } from "@/components/article-structured-data"
import { Banner } from "@/components/banner"
import { BreadcrumbStructuredData } from "@/components/breadcrumb-structured-data"
import { SquareSpace } from "@/components/shared/tutorials/square-space"

const title = "How to Add a Favicon to SquareSpace - Complete Guide"
const description =
  "Learn how to add a favicon to your SquareSpace website. This tutorial will guide you through the process step by step with screenshots."
const ogImage = getOgImageUrl(title, description)

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "squarespace favicon",
    "add favicon to squarespace",
    "squarespace favicon tutorial",
    "squarespace favicon guide",
    ...siteConfig.keywords,
  ],
  alternates: {
    canonical: `${siteConfig.baseUrl}/tutorials/square-space-favicon`,
  },
  openGraph: {
    type: "article",
    locale: "en_US",
    url: `${siteConfig.baseUrl}/tutorials/square-space-favicon`,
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
  const url = `${siteConfig.baseUrl}/tutorials/square-space-favicon`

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
          title="Add a favicon to a SquareSpace website."
          description="Use this guide to upload and apply a favicon inside SquareSpace without touching custom code."
          steps={[
            "Open the favicon settings in SquareSpace",
            "Upload the image asset in the right place",
            "Save changes and verify the result",
          ]}
        />
        <div className="mx-auto w-full max-w-7xl space-y-20">
          <div className="mx-4 flex-col space-y-12 xl:mx-0">
            <SquareSpace />
          </div>
        </div>
      </div>
    </>
  )
}
