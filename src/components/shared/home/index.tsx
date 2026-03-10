"use client"

import { Route } from "next"
import Link from "next/link"
import { ArrowRightIcon } from "lucide-react"

import { Banner } from "@/components/banner"
import { Button } from "@/components/ui/button"
import { CustomImage } from "@/components/custom-image"
import { Resources } from "@/components/shared/resources"

interface Tool {
  name: string
  path: string
  img: string
  description: string
  badge: string
  cta: string
}

const tools: Tool[] = [
  {
    name: "Image",
    path: "/converter",
    img: "/assets/covers/image.svg",
    description:
      "Convert an existing logo or image into a favicon pack for modern browsers.",
    badge: "Most direct",
    cta: "Convert image",
  },
  {
    name: "Text",
    path: "/generator",
    img: "/assets/covers/text.svg",
    description:
      "Generate a favicon from text when you need a simple identity quickly.",
    badge: "From scratch",
    cta: "Generate from text",
  },
  {
    name: "Emoji",
    path: "/emoji",
    img: "/assets/covers/emoji.svg",
    description:
      "Create a favicon from an emoji for a lightweight and fast starting point.",
    badge: "Quick start",
    cta: "Pick emoji",
  },
  {
    name: "Logos",
    path: "/logos",
    img: "/assets/covers/logos.svg",
    description:
      "Browse ready-made logo styles when you need visual direction before exporting.",
    badge: "Brand assets",
    cta: "Browse logos",
  },
  {
    name: "Colors",
    path: "/colors",
    img: "/assets/covers/colors.svg",
    description:
      "Convert and inspect brand colors across HEX, RGB, HSL, and OKLCH.",
    badge: "Design support",
    cta: "Explore colors",
  },
  {
    name: "Tutorials",
    path: "/tutorials",
    img: "/assets/covers/tutorials.svg",
    description:
      "Follow installation guides and format-specific tutorials once your files are ready.",
    badge: "Guides",
    cta: "Read tutorials",
  },
]

const steps = [
  "Choose the tool that matches your starting asset",
  "Generate or refine the favicon files you need",
  "Use tutorials and utilities only when needed",
] as const

export function Home() {
  return (
    <div className="space-y-4 pb-2 md:space-y-6 lg:space-y-8">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-16 p-4 xl:p-0">
        <Banner
          label="Favicon Generator"
          title="Generate a favicon from the asset you already have."
          description="Start with an image, text, emoji, or logo. Then use the color tools and tutorials only when you need them."
          steps={[...steps]}
        />

        <section className="flex flex-wrap gap-3">
          <Button asChild>
            <Link href="/converter">
              Start with image
              <ArrowRightIcon className="size-4" />
            </Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/generator">Generate from text</Link>
          </Button>
        </section>

        <section className="w-full space-y-6">
          <div className="space-y-2">
            <h2 className="text-2xl font-bold md:text-3xl">Tools</h2>
            <p className="text-muted-foreground max-w-2xl text-sm md:text-base">
              Choose the workflow that matches what you have.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {tools.map((item) => (
              <Link
                key={item.name}
                href={item.path as Route}
                className="group bg-background hover:bg-muted/20 flex h-full flex-col overflow-hidden rounded-[24px] border shadow-sm transition-colors"
              >
                <CustomImage
                  src={item.img}
                  className="h-44 w-full object-cover"
                  width={1200}
                  height={720}
                  alt={`${item.name} tool preview`}
                />
                <div className="flex flex-1 flex-col justify-between gap-5 p-5">
                  <div className="space-y-3">
                    <span className="text-muted-foreground inline-flex rounded-full border px-3 py-1 text-[11px] font-semibold tracking-[0.14em] uppercase">
                      {item.badge}
                    </span>
                    <div className="space-y-2">
                      <h3 className="text-xl font-semibold">{item.name}</h3>
                      <p className="text-muted-foreground text-sm leading-6">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-4 border-t pt-4">
                    <span className="text-sm font-medium">{item.cta}</span>
                    <ArrowRightIcon className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <Resources />
      </div>
    </div>
  )
}
