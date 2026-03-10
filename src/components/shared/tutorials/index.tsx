"use client"

import { Route } from "next"
import Link from "next/link"

import { Banner } from "@/components/banner"

const tutorials = [
  {
    title: "Overview",
    description:
      "What is a favicon, why do I need one, and how can I generate one?",
    items: [
      {
        title: "What is a favicon?",
        link: "/tutorials/what-is-a-favicon",
      },
    ],
  },
  {
    title: "Installation",
    description:
      "After you've generated your favicon you can use the following comprehensive guides to install it on your website.",
    items: [
      {
        title: "How to add a favicon to a website - ICO format",
        link: "/tutorials/how-to-add-a-favicon-to-a-website-ico-format",
      },
      {
        title: "How to add a favicon to a website - PNG format",
        link: "/tutorials/how-to-add-a-favicon-to-a-website-png-format",
      },
    ],
  },
]

const steps = [
  "Choose the tutorial that matches your setup",
  "Follow the installation instructions carefully",
  "Apply the favicon files to your website",
] as const

export function Tutorials() {
  return (
    <div className="space-y-4 pb-2 md:space-y-6 lg:space-y-8">
      <Banner
        label="Tutorials"
        title="Learn how favicon files work and how to install them."
        description="Want to learn how to install a favicon on your website? Interested in how the .ico format works? We've created easy, but comprehensive tutorials!"
        steps={[...steps]}
      />
      <div className="mx-auto w-full max-w-7xl space-y-20">
        <div className="mx-4 flex-col space-y-12 xl:mx-0">
          {tutorials.map((tutorial, i) => (
            <div key={i} className="space-y-4">
              <h2 className="text-xl leading-none font-bold md:text-2xl">
                {tutorial.title}
              </h2>
              <p className="text-muted-foreground text-sm md:text-base">
                {tutorial.description}
              </p>
              <ul className="list-disc pl-8">
                {tutorial.items.map((item, j) => (
                  <li key={j} className="text-blue-400">
                    <Link href={item.link as Route}>{item.title}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
