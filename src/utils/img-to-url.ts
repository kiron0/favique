export const imgToFile = async (url: string): Promise<File | null> => {
  if (!url) return null

  try {
    const response = await fetch(url, { mode: "cors" })
    if (!response.ok) return null
    const blob = await response.blob()
    if (!blob.type.startsWith("image/")) return null
    const extension = blob.type === "image/svg+xml" ? "svg" : "png"
    return new File([blob], `emoji.${extension}`, { type: blob.type })
  } catch {
    return null
  }
}
