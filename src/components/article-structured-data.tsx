import { siteConfig } from "@/config"

import { serializeJsonLd } from "@/lib/json-ld"

interface ArticleStructuredDataProps {
  title: string
  description: string
  url: string
  publishedTime?: string
  modifiedTime?: string
  author?: string
}

export function ArticleStructuredData({
  title,
  description,
  url,
  publishedTime,
  modifiedTime,
  author = siteConfig.author.name,
}: ArticleStructuredDataProps) {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    url,
    author: {
      "@type": "Person",
      name: author,
      url: siteConfig.links.portfolio,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      logo: {
        "@type": "ImageObject",
        url: new URL(siteConfig.logo, siteConfig.baseUrl).toString(),
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    image: {
      "@type": "ImageObject",
      url: new URL(siteConfig.ogImage, siteConfig.baseUrl).toString(),
      width: 1200,
      height: 630,
    },
    ...(publishedTime && { datePublished: publishedTime }),
    ...(modifiedTime && { dateModified: modifiedTime }),
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(articleSchema) }}
    />
  )
}
