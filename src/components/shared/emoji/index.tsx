"use client"

import * as React from "react"
import { Emoji as EmojiProps } from "emojibase"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Banner } from "@/components/banner"
import { Installation } from "@/components/installation"

import { EmojiCard } from "./emoji-card"
import { EmojiFavicon } from "./emoji-favicon"

const steps = [
  "Pick a category of emojis",
  "Choose the emoji you want to use",
  "Generate and download the favicon files",
] as const

export function Emoji() {
  const [emojis, setEmojis] = React.useState<EmojiProps[]>([])
  const [data, setData] = React.useState<{
    groups: Array<{ message: string; order: number; key: string }>
  } | null>(null)
  const [loading, setLoading] = React.useState(true)
  const [loadError, setLoadError] = React.useState(false)
  const [retryKey, setRetryKey] = React.useState(0)

  React.useEffect(() => {
    let cancelled = false
    const loadEmojiData = async () => {
      setLoading(true)
      setLoadError(false)
      try {
        const [emojisData, messagesData] = await Promise.all([
          import("emojibase-data/en/data.json"),
          import("emojibase-data/en/messages.json"),
        ])
        if (cancelled) return
        setEmojis(emojisData.default as EmojiProps[])
        setData(
          messagesData.default as {
            groups: Array<{ message: string; order: number; key: string }>
          }
        )
      } catch {
        if (cancelled) return
        setLoadError(true)
      } finally {
        if (cancelled) return
        setLoading(false)
      }
    }
    loadEmojiData()
    return () => {
      cancelled = true
    }
  }, [retryKey])

  const groupFilters = React.useMemo(
    () =>
      data?.groups.map(({ message, order, ...rest }) => ({
        label: message,
        val: order.toString(),
        ...rest,
      })) || [],
    [data]
  )

  const [selectedGroup, setSelectedGroup] = React.useState<string>("")
  const selectedGroupValue = selectedGroup || groupFilters[0]?.val || ""

  const filteredEmojis = React.useMemo(() => {
    if (!selectedGroupValue) return []
    return emojis.filter((emoji) => {
      const group = emoji.group?.toString()
      return group === selectedGroupValue
    }) as EmojiProps[]
  }, [selectedGroupValue, emojis])

  return (
    <div className="space-y-4 pb-2 md:space-y-6 lg:space-y-8">
      <Banner
        label="Favicon Generator"
        title="Generate a favicon from emoji."
        description="Choose a Twemoji graphic, preview it, and download a complete favicon pack."
        steps={[...steps]}
      />
      <div className="mx-auto w-full max-w-7xl space-y-20">
        <div className="mx-4 flex-col space-y-8 xl:mx-0">
          <div className="space-y-6">
            <h2 className="text-xl leading-none font-bold md:text-2xl">
              Emoji Favicons
            </h2>
            <p className="text-muted-foreground text-sm">
              The emoji graphics are from the open source project{" "}
              <a
                href="https://twemoji.twitter.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4"
              >
                Twemoji
              </a>
              . The graphics are copyright 2020 Twitter, Inc and other
              contributors. The graphics are licensed under{" "}
              <a
                href="https://creativecommons.org/licenses/by/4.0/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4"
              >
                CC-BY 4.0
              </a>
              . You should review the license before usage in your project.
            </p>
          </div>
          <div className="space-y-2">
            <Label>Category</Label>
            {loading ? (
              <div className="text-muted-foreground flex h-10 w-full items-center justify-center rounded-md border">
                Loading categories...
              </div>
            ) : (
              <Select
                onValueChange={setSelectedGroup}
                value={selectedGroupValue}
              >
                <SelectTrigger className="w-full capitalize md:w-md">
                  <SelectValue
                    placeholder="Select an emoji group"
                    className=""
                  />
                </SelectTrigger>
                <SelectContent>
                  {groupFilters.map((group) => (
                    <SelectItem
                      key={group.key}
                      value={group.val}
                      className="capitalize"
                    >
                      {group.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          </div>
          {loading ? (
            <div className="text-muted-foreground flex h-20 w-full items-center justify-center overflow-hidden rounded-md border p-1">
              Loading emojis...
            </div>
          ) : loadError ? (
            <div
              role="alert"
              className="flex min-h-24 flex-col items-center justify-center gap-3 rounded-md border p-4"
            >
              <p>Emoji data could not load.</p>
              <Button
                variant="outline"
                onClick={() => setRetryKey((key) => key + 1)}
              >
                Retry
              </Button>
            </div>
          ) : filteredEmojis.length > 0 ? (
            <div
              role="grid"
              aria-label="Emoji choices"
              className="flex flex-wrap items-center gap-3"
            >
              {filteredEmojis.map((emoji) => (
                <Dialog key={emoji.emoji}>
                  <DialogTrigger
                    aria-label={`Create favicon from ${emoji.label}`}
                  >
                    <EmojiCard emoji={emoji} />
                  </DialogTrigger>
                  <DialogContent className="max-w-2xl">
                    <DialogHeader>
                      <DialogTitle className="capitalize">
                        {emoji.label}
                      </DialogTitle>
                      <DialogDescription>
                        You can use this emoji in your favicon generator.
                      </DialogDescription>
                    </DialogHeader>
                    <EmojiFavicon emoji={emoji} />
                  </DialogContent>
                </Dialog>
              ))}
            </div>
          ) : (
            <div className="text-muted-foreground flex h-20 w-full items-center justify-center overflow-hidden rounded-md border p-1">
              No emojis found in this group.
            </div>
          )}
        </div>
        <Installation />
      </div>
    </div>
  )
}
