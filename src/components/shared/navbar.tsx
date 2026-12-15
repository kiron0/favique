"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { siteConfig } from "@/config"
import { MenuItem, menuItems } from "@/utils"
import { MenuIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button, buttonVariants } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Logo } from "@/components/logo"
import { ToggleTheme } from "@/components/toggle-theme"

export function Navbar() {
  const [open, setOpen] = React.useState(false)

  return (
    <header className="bg-background/95 supports-[backdrop-filter]:bg-background/80 sticky top-0 z-50 mx-auto w-full border-b backdrop-blur">
      <div className="mx-auto w-full max-w-7xl p-4 xl:px-0">
        <nav className="hidden justify-between lg:flex">
          <div className="flex items-center gap-6">
            <Logo href="/" />
            <div className="flex items-center">
              <div className="relative flex max-w-max flex-1 items-center justify-center">
                <div className="group flex flex-1 list-none items-center justify-center gap-1">
                  {menuItems.map((item) => (
                    <RenderMenuItem
                      item={item}
                      setOpen={setOpen}
                      key={item.title}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <a
              href={siteConfig.links.portfolio}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonVariants({ variant: "outline", size: "sm" })}
            >
              Author
            </a>
            <a
              href="https://buymeacoffee.com/_thk"
              target="_blank"
              rel="noopener noreferrer"
              className={buttonVariants({ size: "sm" })}
            >
              Buy me a coffee
            </a>
            <ToggleTheme />
          </div>
        </nav>
        <div className="lg:hidden">
          <div className="flex items-center justify-between">
            <Logo href="/" />
            <div className="flex items-center gap-4">
              <ToggleTheme />
              <Sheet open={open} onOpenChange={setOpen}>
                <SheetTrigger asChild>
                  <Button
                    variant="outline"
                    size="sm"
                    aria-label="Open navigation menu"
                  >
                    <MenuIcon className="size-4" />
                    <span className="sr-only">Open navigation menu</span>
                  </Button>
                </SheetTrigger>
                <SheetContent className="z-[99] w-11/12 overflow-y-auto">
                  <SheetHeader>
                    <SheetTitle>Navigation</SheetTitle>
                  </SheetHeader>
                  <div className="flex flex-col gap-6 p-4">
                    <div
                      data-slot="navigation-menu"
                      className="group/navigation-menu relative flex max-w-max flex-1 items-center justify-center"
                    >
                      <div className="group flex flex-1 list-none flex-col items-start justify-center gap-2">
                        {menuItems.map((item) => (
                          <RenderMenuItem
                            item={item}
                            setOpen={setOpen}
                            key={item.title}
                          />
                        ))}
                      </div>
                    </div>
                    <div className="flex flex-col gap-3">
                      <a
                        href={siteConfig.links.portfolio}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => setOpen(false)}
                        className={buttonVariants({ variant: "outline" })}
                      >
                        Author
                      </a>
                      <a
                        href="https://buymeacoffee.com/_thk"
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => setOpen(false)}
                        className={buttonVariants()}
                      >
                        Buy me a coffee
                      </a>
                    </div>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}

const RenderMenuItem = ({
  item,
  setOpen,
}: {
  item: MenuItem
  setOpen: (open: boolean) => void
}) => {
  const pathname = usePathname()
  const isActive = (url: string) => {
    return pathname === url
  }

  return (
    <div key={item.title} className="relative">
      <Link
        href={item.url}
        onClick={() => setOpen(false)}
        aria-current={isActive(item.url) ? "page" : undefined}
        className={cn(
          "inline-flex h-9 w-full cursor-pointer items-center justify-center rounded-md px-3 text-sm font-medium transition-colors duration-150",
          isActive(item.url)
            ? "bg-brand/10 text-brand-ink"
            : "text-muted-foreground hover:bg-muted hover:text-foreground"
        )}
      >
        {item.title}
      </Link>
    </div>
  )
}
