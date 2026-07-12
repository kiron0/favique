"use client"

import { Route } from "next"
import Link from "next/link"
import { ArrowRightIcon } from "lucide-react"

const resources = [
  {
    title: "What is a favicon?",
    description:
      "Learn what a favicon is, why it matters, and how to generate one.",
    link: "/tutorials/what-is-a-favicon",
    tag: "Overview",
  },
  {
    title: "Install: favicon.ico",
    description: "Add a traditional `.ico` favicon to your website correctly.",
    link: "/tutorials/how-to-add-a-favicon-to-a-website-ico-format",
    tag: "Install",
  },
  {
    title: "Install: favicon.png",
    description:
      "Use a `.png` favicon when your setup prefers modern image assets.",
    link: "/tutorials/how-to-add-a-favicon-to-a-website-png-format",
    tag: "Install",
  },
  {
    title: "SquareSpace Favicon",
    description:
      "Follow a focused guide for adding a favicon to a SquareSpace site.",
    link: "/tutorials/square-space-favicon",
    tag: "Platform",
  },
  {
    title: "Open Graph Image Generator",
    description:
      "Create a branded social preview image with custom text and colors.",
    link: "/og",
    tag: "Tool",
  },
] as const

export function Resources() {
  return (
    <section className="w-full space-y-6">
      <div className="space-y-2">
        <p className="text-muted-foreground text-xs font-semibold tracking-[0.16em] uppercase">
          Resources
        </p>
        <h2 className="text-2xl font-bold md:text-3xl">Helpful next steps</h2>
        <p className="text-muted-foreground max-w-2xl text-sm md:text-base">
          Use these guides and supporting tools when you need help beyond the
          generator itself.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {resources.map((item) => (
          <Link
            key={item.link}
            href={item.link as Route}
            className="group bg-background hover:bg-muted/20 flex h-full flex-col justify-between rounded-[24px] border p-5 transition-colors"
          >
            <div className="space-y-3">
              <span className="text-muted-foreground inline-flex rounded-full border px-3 py-1 text-[11px] font-semibold tracking-[0.14em] uppercase">
                {item.tag}
              </span>
              <div className="space-y-2">
                <h3 className="text-lg font-semibold">{item.title}</h3>
                <p className="text-muted-foreground text-sm leading-6">
                  {item.description}
                </p>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between gap-4 border-t pt-4">
              <span className="text-sm font-medium">Open resource</span>
              <ArrowRightIcon className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}
