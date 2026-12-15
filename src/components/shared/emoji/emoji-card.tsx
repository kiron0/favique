"use client"

import { Emoji } from "emojibase"

import { useDefaultEmoji } from "@/hooks/use-default-emoji"
import { CustomImage } from "@/components/custom-image"

interface EmojiCardProps {
  emoji: Emoji
}

export function EmojiCard({ emoji }: EmojiCardProps) {
  const { src, onError } = useDefaultEmoji(emoji)

  return (
    <div
      role="gridcell"
      className="flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-md border p-2"
    >
      <CustomImage
        src={src}
        onError={onError}
        height={72}
        width={72}
        alt=""
        unoptimized
        className="h-auto w-10 rounded-md"
      />
    </div>
  )
}
