import fontData from "@/data/fonts.json"

export interface FontFamily {
  family: string
  variants: string[]
}

export interface FontVariant {
  weight: string
  style: "normal" | "italic"
}

export const FONTS: readonly FontFamily[] = fontData

const fontsByFamily = new Map(FONTS.map((font) => [font.family, font]))

export function getFontVariants(family: string | undefined): string[] {
  if (!family) return []
  return fontsByFamily.get(family)?.variants ?? []
}

export function parseFontVariant(name: string): FontVariant {
  const [, weight = "400", style = "Normal"] = name.split(" ")
  return {
    weight: /^\d{3}$/.test(weight) ? weight : "400",
    style: style.toLowerCase() === "italic" ? "italic" : "normal",
  }
}

export function toCssFontFamily(family: string): string {
  return `"${family.replace(/["\\]/g, "")}", sans-serif`
}

export function getFontSpecimenUrl(family: string): string {
  return `https://fonts.google.com/specimen/${encodeURIComponent(family).replace(/%20/g, "+")}`
}
