import * as React from "react"
import { getEmojiUrl } from "@/utils"
import { Emoji } from "emojibase"

const FALLBACK_SRC = "/assets/default.png"

export function useDefaultEmoji(emoji: Emoji) {
  const imageUrl = getEmojiUrl(emoji, "png")
  const [failedUrl, setFailedUrl] = React.useState<string | null>(null)

  const onError = React.useCallback(() => {
    setFailedUrl(imageUrl)
  }, [imageUrl])

  return {
    src: failedUrl === imageUrl ? FALLBACK_SRC : imageUrl,
    onError,
  }
}
