import { type Metadata } from "next"
import { siteConfig } from "@/config"
import { getOgImageUrl } from "@/utils/og-image"

import { ArticleStructuredData } from "@/components/article-structured-data"
import { Banner } from "@/components/banner"
import { BreadcrumbStructuredData } from "@/components/breadcrumb-structured-data"
import { TutorialsPng } from "@/components/shared/tutorials/tutorials-png"

const title =
  "How to Add a Favicon to a Website (PNG Format) - Step by Step Guide"
const description =
  "Learn how to add a favicon to your website in PNG format. This tutorial will guide you through the process step by step with examples."
const ogImage = getOgImageUrl(title, description)

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "how to add favicon",
    "favicon.png tutorial",
    "png format favicon",
    "install favicon png",
    "favicon installation guide",
    ...siteConfig.keywords,
  ],
  alternates: {
    canonical: `${siteConfig.baseUrl}/tutorials/how-to-add-a-favicon-to-a-website-png-format`,
  },
  openGraph: {
    type: "article",
    locale: "en_US",
    url: `${siteConfig.baseUrl}/tutorials/how-to-add-a-favicon-to-a-website-png-format`,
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
  const url = `${siteConfig.baseUrl}/tutorials/how-to-add-a-favicon-to-a-website-png-format`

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
          title="Install a favicon using PNG format."
          description="Follow the steps for adding PNG favicon assets to your website correctly."
          steps={[
            "Upload the PNG favicon files",
            "Add the PNG link tags to your site",
            "Confirm the browser is using the new assets",
          ]}
        />
        <div className="mx-auto w-full max-w-7xl space-y-20">
          <div className="mx-4 flex-col space-y-12 xl:mx-0">
            <TutorialsPng />
          </div>
        </div>
      </div>
    </>
  )
}
