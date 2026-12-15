import * as React from "react"
import { generateManifest, loadFonts, loadImage, sizes } from "@/utils"
import { zodResolver } from "@hookform/resolvers/zod"
import {
  FaviconComposer,
  TextIconGenerator,
  TextIconGeneratorOptions,
} from "favium"
import { saveAs } from "file-saver"
import JSZip from "jszip"
import { useForm, UseFormReturn, useWatch } from "react-hook-form"
import { useDebouncedCallback } from "use-debounce"

import {
  getFontSpecimenUrl,
  getFontVariants,
  parseFontVariant,
  toCssFontFamily,
} from "@/lib/fonts"
import { textIconFormSchema, TextIconFormSchema } from "@/lib/schema"
import { notifyError } from "@/components/toast"

const DEFAULT_VALUES: TextIconFormSchema = {
  text: "F",
  width: 512,
  height: 512,
  fontFamily: "Leckerli One",
  fontStyle: "normal",
  fontColor: "#ffffff",
  backgroundColor: "#209CEE",
  fontSize: 110,
  fontWeight: "Regular 400 Normal",
  cornerRadius: 15,
  manifest: {
    name: "",
    short_name: "",
  },
}

const BUNDLE_SIZE = 512
const FONT_WAIT_MS = 600

export const faviconDownloadOptions = [
  ...sizes.map(({ name }) => ({ value: name, label: name })),
  { value: "favicon.ico", label: "favicon.ico" },
  { value: "manifest.webmanifest", label: "manifest.webmanifest" },
  { value: "README.txt", label: "README.txt" },
] as const

export const defaultFaviconDownloads = faviconDownloadOptions.map(
  ({ value }) => value
)

function toSafeFileName(value: string | undefined) {
  const cleaned = (value ?? "")
    .normalize("NFKD")
    .replace(/[^\w.-]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60)
  return cleaned || String(Date.now())
}

function dataUrlToBytes(dataUrl: string) {
  const binary = atob(dataUrl.split(",")[1] ?? "")
  const bytes = new Uint8Array(binary.length)
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i)
  }
  return bytes
}

export function useFaviconGenerator(
  canvasRef: React.RefObject<HTMLCanvasElement | null>,
  { preview = true }: { preview?: boolean } = {}
) {
  const [img, setImg] = React.useState<string | null>(null)
  const [loading, setLoading] = React.useState(false)
  const canvasUpdateId = React.useRef(0)

  const form = useForm<TextIconFormSchema>({
    resolver: zodResolver(textIconFormSchema),
    defaultValues: DEFAULT_VALUES,
  }) as UseFormReturn<TextIconFormSchema>
  const formValues = useWatch({ control: form.control })
  const hasSyncedFormValues = React.useRef(false)
  const selectedFontFamily = useWatch({
    control: form.control,
    name: "fontFamily",
  })
  const fontWeight = useWatch({
    control: form.control,
    name: "fontWeight",
  })

  const fontVariants = React.useMemo(
    () => getFontVariants(selectedFontFamily),
    [selectedFontFamily]
  )

  React.useEffect(() => {
    if (fontVariants.length === 0) return
    if (fontVariants.includes(form.getValues("fontWeight"))) return

    const fallback = fontVariants.includes(DEFAULT_VALUES.fontWeight)
      ? DEFAULT_VALUES.fontWeight
      : fontVariants[0]
    form.setValue("fontWeight", fallback, { shouldDirty: true })
  }, [fontVariants, form])

  React.useEffect(() => {
    if (typeof window !== "undefined" && !canvasRef.current) {
      canvasRef.current = document.createElement("canvas")
    }
  }, [canvasRef])

  const generateBundle = async ({
    canvas,
    image,
    manifest,
    selectedFiles = defaultFaviconDownloads,
  }: {
    canvas: HTMLCanvasElement | null
    image?: File | null
    manifest?: { name: string; short_name: string }
    selectedFiles?: readonly string[]
  }) => {
    if (!canvas) return

    const zip = new JSZip()
    let sourceText = "Source: uploaded image"

    if (image) {
      const source = await loadImage(image)

      const sourceWidth = source.naturalWidth || source.width || BUNDLE_SIZE
      const sourceHeight = source.naturalHeight || source.height || BUNDLE_SIZE
      const scale = Math.min(
        BUNDLE_SIZE / sourceWidth,
        BUNDLE_SIZE / sourceHeight
      )

      canvas.width = BUNDLE_SIZE
      canvas.height = BUNDLE_SIZE

      const ctx = canvas.getContext("2d")
      if (!ctx) throw new Error("Failed to get canvas context")

      const scaledWidth = sourceWidth * scale
      const scaledHeight = sourceHeight * scale
      const offsetX = (BUNDLE_SIZE - scaledWidth) / 2
      const offsetY = (BUNDLE_SIZE - scaledHeight) / 2

      ctx.imageSmoothingQuality = "high"
      ctx.drawImage(source, offsetX, offsetY, scaledWidth, scaledHeight)
    } else {
      const family = selectedFontFamily || "Unknown"
      sourceText = `Font Title: ${family}\nFont Weight: ${fontWeight || "Unknown"}\nFont Source: ${getFontSpecimenUrl(family)}\nFont License: See the font source page`
    }

    const bundle = new FaviconComposer(canvas).bundle()

    sizes.forEach(({ name, size }) => {
      const dataUrl = bundle.pngs[size]
      if (!dataUrl || !selectedFiles.includes(name)) return
      zip.file(name, dataUrlToBytes(dataUrl))
    })

    if (selectedFiles.includes("favicon.ico")) {
      zip.file("favicon.ico", dataUrlToBytes(bundle.ico))
    }

    if (selectedFiles.includes("manifest.webmanifest")) {
      const manifestJson = generateManifest({
        name: manifest?.name,
        short_name: manifest?.short_name,
      })
      zip.file("manifest.webmanifest", JSON.stringify(manifestJson, null, 2))
    }

    if (selectedFiles.includes("README.txt")) {
      const readmeText = `# Favicon Pack\n\nGenerated using Favique.\n\n## Source\n\n${sourceText}\n\n## How to use\n\n1. Unzip the package.\n2. Upload the favicon files to your website.\n3. Update your HTML to link to the new favicons.\n`
      zip.file("README.txt", readmeText)
    }

    const zipBlob = await zip.generateAsync({ type: "blob" })
    saveAs(zipBlob, `favicon-pack-${toSafeFileName(manifest?.short_name)}.zip`)
  }

  const generateFaviconPack = async (
    canvas: HTMLCanvasElement | null,
    manifest?: { name: string; short_name: string },
    selectedFiles: readonly string[] = defaultFaviconDownloads
  ) => {
    if (!canvas || loading) return

    setLoading(true)

    try {
      await generateBundle({
        canvas,
        manifest,
        selectedFiles,
      })
    } catch (error) {
      console.error("Error generating favicon pack:", error)
      notifyError({
        title: "Error generating favicon pack",
        description: "Please try again later.",
      })
    } finally {
      setLoading(false)
    }
  }

  const updateCanvas = React.useCallback(async () => {
    const canvas = canvasRef.current
    if (!preview || typeof window === "undefined" || !canvas) return

    const updateId = ++canvasUpdateId.current
    const data = form.getValues()

    if (!getFontVariants(data.fontFamily).includes(data.fontWeight)) return

    const variant = parseFontVariant(data.fontWeight)

    const render = () => {
      const payload: TextIconGeneratorOptions = {
        ...data,
        fontFamily: toCssFontFamily(data.fontFamily),
        fontStyle: variant.style,
        fontSize: data.fontSize * 4,
        fontWeight: variant.weight,
        cornerRadius: data.cornerRadius * 4,
      }

      const textIcon = new TextIconGenerator(canvas).generate(payload)
      setImg(textIcon.toDataURL())
    }

    try {
      const fontReady = loadFonts({ family: data.fontFamily, variant })
      const settledInTime = await Promise.race([
        fontReady.then(() => true),
        new Promise<boolean>((resolve) =>
          setTimeout(() => resolve(false), FONT_WAIT_MS)
        ),
      ])
      if (updateId !== canvasUpdateId.current) return
      render()

      if (settledInTime) return
      const loaded = await fontReady
      if (loaded && updateId === canvasUpdateId.current) render()
    } catch (error) {
      if (updateId !== canvasUpdateId.current) return
      console.error("Error rendering favicon preview:", error)
    }
  }, [canvasRef, form, preview])

  const debouncedUpdateCanvas = useDebouncedCallback(updateCanvas, 150)

  React.useEffect(() => {
    if (typeof window !== "undefined" && canvasRef.current) {
      updateCanvas()
    }
  }, [canvasRef, updateCanvas])

  React.useEffect(() => {
    if (typeof window === "undefined" || !canvasRef.current) return

    if (!hasSyncedFormValues.current) {
      hasSyncedFormValues.current = true
      return
    }

    debouncedUpdateCanvas()
  }, [canvasRef, debouncedUpdateCanvas, formValues])

  React.useEffect(
    () => () => debouncedUpdateCanvas.cancel(),
    [debouncedUpdateCanvas]
  )

  return {
    img,
    loading,
    form,
    fontVariants,
    generateFaviconPack,
    generateBundle,
    canvasRef,
  }
}
