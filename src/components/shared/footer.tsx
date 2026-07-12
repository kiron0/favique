"use client"

import Link from "next/link"
import { siteConfig } from "@/config"
import { menuItems } from "@/utils/menu"

import { Logo } from "@/components/logo"

const resourceLinks = [
  {
    label: "What is a favicon?",
    href: "/tutorials/what-is-a-favicon",
  },
  {
    label: "Install favicon.ico",
    href: "/tutorials/how-to-add-a-favicon-to-a-website-ico-format",
  },
  {
    label: "Install favicon.png",
    href: "/tutorials/how-to-add-a-favicon-to-a-website-png-format",
  },
] as const

const companyLinks = [
  {
    label: "Author",
    href: siteConfig.links.portfolio,
    external: true,
  },
  {
    label: "Twitter",
    href: siteConfig.links.twitter,
    external: true,
  },
  {
    label: "Privacy Policy",
    href: "/privacy-policy",
    external: false,
  },
  {
    label: "Terms of Use",
    href: "/terms-of-use",
    external: false,
  },
] as const

export function Footer() {
  return (
    <footer className="bg-muted/20 mt-16 border-t md:mt-20">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-10 px-4 py-10 xl:px-0">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.3fr)_repeat(3,minmax(0,0.75fr))]">
          <div className="space-y-4">
            <Logo />
            <p className="text-muted-foreground max-w-lg text-sm leading-6">
              {siteConfig.description}
            </p>
          </div>

          <FooterColumn title="Tools">
            {menuItems.map((item) => (
              <li key={item.url}>
                <Link
                  href={item.url}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  {item.title}
                </Link>
              </li>
            ))}
          </FooterColumn>

          <FooterColumn title="Resources">
            {resourceLinks.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </FooterColumn>

          <FooterColumn title="Company">
            {companyLinks.map((item) => (
              <li key={item.href}>
                {item.external ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {item.label}
                  </a>
                ) : (
                  <Link
                    href={item.href}
                    className="text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
          </FooterColumn>
        </div>

        <div className="flex flex-col gap-4 border-t pt-5 text-sm md:flex-row md:items-center md:justify-between">
          <p className="text-muted-foreground">
            &copy; {new Date().getFullYear()} {siteConfig.capitalizeName}. All
            rights reserved.
          </p>
          <a
            href="https://buymeacoffee.com/_thk"
            target="_blank"
            rel="noreferrer noopener"
            className="text-muted-foreground hover:text-foreground"
          >
            Support Favique
          </a>
          <p className="text-muted-foreground">
            Built with{" "}
            <a
              href="https://www.npmjs.com/package/favium"
              target="_blank"
              rel="noreferrer noopener"
              className="text-foreground underline underline-offset-4 hover:no-underline"
            >
              favium
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}

function FooterColumn({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <div className="space-y-4">
      <p className="text-xs font-semibold tracking-[0.16em] uppercase">
        {title}
      </p>
      <ul className="space-y-3 text-sm">{children}</ul>
    </div>
  )
}
