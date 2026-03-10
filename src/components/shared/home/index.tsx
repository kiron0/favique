"use client"

import { Route } from "next"
import Link from "next/link"
import { ArrowRightIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Banner } from "@/components/banner"
import { CustomImage } from "@/components/custom-image"
import { Resources } from "@/components/shared/resources"

interface MenuItem {
  name: string
  path: string
  img: string
  description: string
  badge: string
  cta: string
}

const menuItems: MenuItem[] = [
  {
    name: "Image",
    path: "/converter",
    img: "/assets/image.png",
    description:
      "Convert an existing logo or image into a favicon pack for modern browsers.",
    badge: "Most direct",
    cta: "Convert image",
  },
  {
    name: "Text",
    path: "/generator",
    img: "/assets/text.png",
    description:
      "Generate a favicon from text when you need a simple identity quickly.",
    badge: "From scratch",
    cta: "Generate from text",
  },
  {
    name: "Emoji",
    path: "/emoji",
    img: "/assets/emoji.png",
    description:
      "Create a favicon from an emoji for a lightweight and fast starting point.",
    badge: "Quick start",
    cta: "Pick emoji",
  },
  {
    name: "Logos",
    path: "/logos",
    img: "/assets/logos.png",
    description:
      "Browse ready-made logo styles when you need visual direction before exporting.",
    badge: "Brand assets",
    cta: "Browse logos",
  },
  {
    name: "Colors",
    path: "/colors",
    img: "/assets/colors.jpg",
    description:
      "Convert and inspect brand colors across HEX, RGB, HSL, and OKLCH.",
    badge: "Design support",
    cta: "Explore colors",
  },
  {
    name: "Tutorials",
    path: "/tutorials",
    img: "/assets/tutorials.png",
    description:
      "Follow installation guides and format-specific tutorials once your files are ready.",
    badge: "Guides",
    cta: "Read tutorials",
  },
]

export function Home() {
  return (
    <div className="space-y-4 pb-2 md:space-y-6 lg:space-y-8">
      <Banner
        title="Favicon Generator"
        description="The only favicon generator you need for your next project. Quickly generate your favicon from text, image, or choose from hundreds of emojis."
      />

      <div className="mx-auto flex w-full max-w-7xl flex-col gap-16 p-4 xl:p-0">
        <section className="grid w-full gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
          <div className="bg-background space-y-5 rounded-[28px] border p-8 shadow-sm md:p-10">
            <span className="text-muted-foreground text-xs font-semibold tracking-[0.16em] uppercase">
              Favicon tools, kept simple
            </span>
            <div className="space-y-3">
              <h1 className="max-w-3xl text-3xl font-bold tracking-tight md:text-4xl">
                Generate a favicon from the asset you already have.
              </h1>
              <p className="text-muted-foreground max-w-2xl text-sm leading-6 md:text-base">
                Start with an image, text, emoji, or logo. Then use the color
                tools and tutorials only when you need them.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Button asChild>
                <Link href="/converter">
                  Start with image
                  <ArrowRightIcon className="size-4" />
                </Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="/generator">Generate from text</Link>
              </Button>
            </div>
          </div>

          <div className="bg-muted/30 space-y-4 rounded-[28px] border p-6">
            <div className="space-y-1">
              <p className="text-xs font-semibold tracking-[0.16em] uppercase">
                Fast path
              </p>
              <h2 className="text-lg font-semibold">Pick the shortest route</h2>
            </div>
            <div className="space-y-3 text-sm leading-6">
              <p>
                Use <strong>Image</strong> if you already have a brand mark.
              </p>
              <p>
                Use <strong>Text</strong> or <strong>Emoji</strong> if you need
                something usable quickly.
              </p>
              <p>
                Use <strong>Tutorials</strong> once the favicon files are ready.
              </p>
            </div>
          </div>
        </section>

        <section className="w-full space-y-6">
          <div className="space-y-2">
            <h2 className="text-2xl font-bold md:text-3xl">Tools</h2>
            <p className="text-muted-foreground max-w-2xl text-sm md:text-base">
              Choose the workflow that matches what you have.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {menuItems.map((item) => (
              <Link
                key={item.name}
                href={item.path as Route}
                className="group bg-background hover:bg-muted/20 flex h-full flex-col overflow-hidden rounded-[24px] border shadow-sm transition-colors"
              >
                <CustomImage
                  src={item.img}
                  className="h-44 w-full object-cover"
                  width={1920}
                  height={1080}
                  placeholder="blur"
                  blurDataURL={item.img}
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
