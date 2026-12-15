"use client"

import * as React from "react"
import { siteConfig } from "@/config"
import { calculateSizes, drawRoundedRect, loadFonts } from "@/utils"
import CanvasToSVG from "@/utils/canvas-to-svg"
import { zodResolver } from "@hookform/resolvers/zod"
import { saveAs } from "file-saver"
import JSZip from "jszip"
import { Loader2Icon, ShuffleIcon } from "lucide-react"
import { useForm, UseFormReturn, useWatch } from "react-hook-form"
import { useDebouncedCallback } from "use-debounce"

import {
  FONTS,
  getFontSpecimenUrl,
  getFontVariants,
  parseFontVariant,
  toCssFontFamily,
} from "@/lib/fonts"
import {
  BANNER_TEXT_MAX_LENGTH,
  LOGO_TEXT_MAX_LENGTH,
  LogoFormSchema,
  logoFormSchema,
} from "@/lib/schema"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Banner } from "@/components/banner"
import { ColorPicker } from "@/components/color-picker"
import { CustomImage } from "@/components/custom-image"
import { DownloadSplitButton } from "@/components/download-split-button"
import { FontsSelection } from "@/components/fonts-selection"
import { notifyError } from "@/components/toast"

const generateRandomColor = (useWhiteBias = true): string => {
  if (useWhiteBias && Math.random() < 0.8) return "#FFFFFF"
  return `#${Math.floor(Math.random() * 16777215)
    .toString(16)
    .padStart(6, "0")}`
}

const DEFAULT_VALUES: LogoFormSchema = {
  logoText: "F",
  logoColor: "#FFE8F5",
  bannerText: "Favique.com",
  bannerColor: "#8000FF",
  logoBackgroundColor: "#8000FF",
  bannerBackgroundColor: "#FFE8F5",
  fontFamily: "Leckerli One",
  fontWeight: "Regular 400 Normal",
  logoRoundness: 15,
}

const FONT_WAIT_MS = 600

const ogSteps = [
  "Configure the preview text and layout",
  "Adjust colors, typography, and roundness",
  "Download the generated Open Graph assets",
] as const

const ogDownloadOptions = [
  { value: "og-image.png", label: "og-image.png" },
  { value: "og-image.svg", label: "og-image.svg" },
  { value: "README.txt", label: "README.txt" },
] as const

export function OgImageGenerator() {
  const [selectedDownloads, setSelectedDownloads] = React.useState<string[]>(
    ogDownloadOptions.map(({ value }) => value)
  )
  const [files, setFiles] = React.useState<{
    img: string | null
    svg: string | null
  }>({
    img: null,
    svg: null,
  })
  const [loading, setLoading] = React.useState(false)
  const [randomizing, setRandomizing] = React.useState(false)

  const form = useForm<LogoFormSchema>({
    resolver: zodResolver(logoFormSchema),
    defaultValues: DEFAULT_VALUES,
  }) as UseFormReturn<LogoFormSchema>
  const formValues = useWatch({ control: form.control })
  const hasSyncedFormValues = React.useRef(false)
  const skipNextFormSync = React.useRef(false)
  const canvasUpdateId = React.useRef(0)
  const selectedFontFamily = useWatch({
    control: form.control,
    name: "fontFamily",
  })

  const fontVariants = React.useMemo(
    () => getFontVariants(selectedFontFamily),
    [selectedFontFamily]
  )

  const generateRandomLogo = React.useCallback(() => {
    if (!FONTS.length) return DEFAULT_VALUES

    const randomFontFamily =
      FONTS[Math.floor(Math.random() * FONTS.length)].family

    return {
      ...DEFAULT_VALUES,
      logoColor: generateRandomColor(),
      bannerColor: generateRandomColor(),
      logoBackgroundColor: generateRandomColor(false),
      bannerBackgroundColor: generateRandomColor(false),
      logoRoundness: Math.floor(Math.random() * 101),
      fontFamily: randomFontFamily || DEFAULT_VALUES.fontFamily,
      fontWeight:
        getFontVariants(randomFontFamily)[0] || DEFAULT_VALUES.fontWeight,
    }
  }, [])

  const onSubmit = async (data: LogoFormSchema) => {
    const { fontFamily, fontWeight } = data

    if (!files.img || !files.svg) {
      return notifyError({
        title: "Image not generated",
        description: "Please generate the image before downloading.",
      })
    }

    try {
      setLoading(true)
      const zip = new JSZip()

      const readmeText = `# Open Graph Image Pack\n\nGenerated using Favique.\n\n## Font\n\nFont Title: ${fontFamily}\nFont Weight: ${fontWeight}\nFont Source: ${getFontSpecimenUrl(fontFamily)}\nFont License: See the font source page\n`
      if (selectedDownloads.includes("README.txt")) {
        zip.file("README.txt", readmeText)
      }

      const imgName = "og-image"

      const imgBlob = await fetch(files.img).then((res) => res.blob())

      if (selectedDownloads.includes(`${imgName}.png`)) {
        zip.file(`${imgName}.png`, imgBlob)
      }

      if (selectedDownloads.includes(`${imgName}.svg`)) {
        zip.file(`${imgName}.svg`, files.svg)
      }

      const zipBlob = await zip.generateAsync({ type: "blob" })
      saveAs(zipBlob, `${siteConfig.name}-${imgName}.zip`)
    } catch (error) {
      console.error("Open Graph image pack generation failed", error)
      notifyError({
        title: "Error generating Open Graph image",
        description:
          "The browser could not create the ZIP. Check storage access, then retry.",
      })
    } finally {
      setLoading(false)
    }
  }

  const updateCanvas = React.useCallback(async () => {
    const updateId = ++canvasUpdateId.current

    const performUpdate = async () => {
      const data = form.getValues()

      if (!getFontVariants(data.fontFamily).includes(data.fontWeight)) return

      const variant = parseFontVariant(data.fontWeight)
      const { weight, style } = variant
      const cssFontFamily = toCssFontFamily(data.fontFamily)

      const render = () => {
        const canvas = document.createElement("canvas")

        if (!canvas) return
        const ctx = canvas.getContext("2d")
        if (!ctx) return

        const width = 500
        const height = 300
        canvas.width = width * 2
        canvas.height = height * 2
        canvas.style.width = `${width}px`
        canvas.style.height = `${height}px`
        ctx.scale(2, 2)

        ctx.clearRect(0, 0, width, height)
        ctx.fillStyle = data.bannerBackgroundColor
        ctx.fillRect(0, 0, width, height)

        const paddingBetween = 20
        const { fontSize, logoRadius } = calculateSizes(
          ctx,
          { bannerText: data.bannerText, fontFamily: cssFontFamily },
          width,
          height,
          paddingBetween,
          style,
          weight
        )

        ctx.font = `${style} ${weight} ${fontSize}px ${cssFontFamily}`
        const bannerTextWidth = ctx.measureText(data.bannerText).width

        const logoWidth = logoRadius * 2
        const totalContentWidth = logoWidth + paddingBetween + bannerTextWidth
        const startX = (width - totalContentWidth) / 2
        const centerY = height / 2

        const logoX = startX + logoRadius
        const cornerRadius = Math.min(data.logoRoundness, logoRadius)

        drawRoundedRect(
          ctx,
          logoX - logoRadius,
          centerY - logoRadius,
          logoWidth,
          logoWidth,
          cornerRadius
        )
        ctx.fillStyle = data.logoBackgroundColor
        ctx.fill()

        ctx.fillStyle = data.logoColor
        ctx.textAlign = "center"
        ctx.textBaseline = "middle"
        ctx.fillText(data.logoText, logoX, centerY)

        const bannerTextX = logoX + logoRadius + paddingBetween
        ctx.fillStyle = data.bannerColor
        ctx.textAlign = "left"
        ctx.fillText(data.bannerText, bannerTextX, centerY)

        const exporter = new CanvasToSVG(canvas)
        const svgData = exporter.toSVGWithFullScreen()

        setFiles({
          img: canvas.toDataURL("image/png"),
          svg: svgData,
        })
      }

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
    }

    try {
      await performUpdate()
    } catch (error) {
      console.error("Open Graph preview rendering failed", error)
    }
  }, [form])

  const debouncedUpdateCanvas = useDebouncedCallback(updateCanvas, 150)

  React.useEffect(
    () => () => debouncedUpdateCanvas.cancel(),
    [debouncedUpdateCanvas]
  )

  const svgPreviewSrc = React.useMemo(
    () =>
      files.svg
        ? `data:image/svg+xml;charset=utf-8,${encodeURIComponent(files.svg)}`
        : null,
    [files.svg]
  )

  const handleRandomize = React.useCallback(async () => {
    if (randomizing) return

    setRandomizing(true)

    try {
      const randomValues = generateRandomLogo()

      skipNextFormSync.current = true
      Object.entries(randomValues).forEach(([key, value]) => {
        form.setValue(key as keyof LogoFormSchema, value, {
          shouldDirty: true,
          shouldTouch: false,
          shouldValidate: false,
        })
      })

      debouncedUpdateCanvas.cancel()
      await updateCanvas()
    } finally {
      setRandomizing(false)
    }
  }, [
    debouncedUpdateCanvas,
    form,
    generateRandomLogo,
    updateCanvas,
    randomizing,
  ])

  React.useEffect(() => {
    form.reset(generateRandomLogo())
  }, [form, generateRandomLogo])

  React.useEffect(() => {
    const currentFontFamily = form.getValues("fontFamily")
    const currentFontWeight = form.getValues("fontWeight")

    const availableVariants = getFontVariants(currentFontFamily)

    if (
      !availableVariants.includes(currentFontWeight) &&
      availableVariants.length > 0
    ) {
      form.setValue("fontWeight", availableVariants[0], {
        shouldDirty: true,
        shouldTouch: true,
        shouldValidate: true,
      })
    }
  }, [selectedFontFamily, form])

  React.useEffect(() => {
    if (typeof window === "undefined") return

    updateCanvas()
  }, [updateCanvas])

  React.useEffect(() => {
    if (typeof window === "undefined") return

    if (!hasSyncedFormValues.current) {
      hasSyncedFormValues.current = true
      return
    }

    if (skipNextFormSync.current) {
      skipNextFormSync.current = false
      return
    }

    debouncedUpdateCanvas()
  }, [debouncedUpdateCanvas, formValues])

  return (
    <div className="space-y-4 pb-2 md:space-y-6 lg:space-y-8">
      <Banner
        label="Open Graph Image Generator"
        title="Create a branded social preview image"
        description="Customize text, colors, typography, and roundness. Export your Open Graph image as PNG and SVG."
        steps={[...ogSteps]}
      />
      <div className="mx-auto w-full max-w-7xl">
        <div className="mx-4 flex-col space-y-8 xl:mx-0">
          <Card className="w-full border-none">
            <CardHeader>
              <CardTitle className="text-xl md:text-2xl">
                Open Graph image
              </CardTitle>
              <CardDescription className="text-sm">
                Configure your social preview, then download it as PNG and SVG.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form
                  onSubmit={form.handleSubmit(onSubmit)}
                  className="grid grid-cols-1 gap-8 lg:h-128 lg:grid-cols-3 lg:items-stretch lg:overflow-hidden"
                >
                  <ScrollArea className="order-2 min-w-0 lg:order-1 lg:h-full lg:min-h-0">
                    <div className="grid min-w-0 grid-cols-1 gap-6 px-1 pr-5 pb-1">
                      <FormField
                        control={form.control}
                        name="bannerText"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="flex justify-between gap-3">
                              <span>Banner text</span>
                              <span className="text-muted-foreground font-normal tabular-nums">
                                {field.value.length}/{BANNER_TEXT_MAX_LENGTH}
                              </span>
                            </FormLabel>
                            <FormControl>
                              <Input
                                type="text"
                                placeholder="Banner Text"
                                maxLength={BANNER_TEXT_MAX_LENGTH}
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="bannerColor"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Banner color</FormLabel>
                            <FormControl>
                              <ColorPicker {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="bannerBackgroundColor"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Banner background color</FormLabel>
                            <FormControl>
                              <ColorPicker {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="logoText"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="flex justify-between gap-3">
                              <span>Logo text</span>
                              <span className="text-muted-foreground font-normal tabular-nums">
                                {field.value.length}/{LOGO_TEXT_MAX_LENGTH}
                              </span>
                            </FormLabel>
                            <FormControl>
                              <Input
                                type="text"
                                placeholder="Logo Text"
                                maxLength={LOGO_TEXT_MAX_LENGTH}
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="logoColor"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Logo color</FormLabel>
                            <FormControl>
                              <ColorPicker {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="logoBackgroundColor"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Logo background color</FormLabel>
                            <FormControl>
                              <ColorPicker {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="logoRoundness"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>
                              Background roundness: {field.value}px
                            </FormLabel>
                            <FormControl>
                              <Slider
                                max={100}
                                step={1}
                                value={[field.value]}
                                onValueChange={(value) => {
                                  field.onChange(value[0])
                                }}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="fontFamily"
                        render={({ field }) => {
                          return (
                            <FormItem>
                              <FormLabel>Font family</FormLabel>
                              <FormControl>
                                <FontsSelection
                                  value={field.value}
                                  onValueChange={(value) =>
                                    field.onChange(value)
                                  }
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )
                        }}
                      />
                      <FormField
                        control={form.control}
                        name="fontWeight"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Font weight</FormLabel>
                            <Select
                              onValueChange={field.onChange}
                              defaultValue={field.value}
                              value={field.value}
                              disabled={fontVariants.length === 0}
                            >
                              <FormControl>
                                <SelectTrigger className="w-full">
                                  <SelectValue placeholder="Select font weight" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                {fontVariants.map((variant) => (
                                  <SelectItem key={variant} value={variant}>
                                    {variant}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  </ScrollArea>
                  <div className="order-1 col-span-1 space-y-4 lg:order-2 lg:col-span-2 lg:flex lg:min-h-0 lg:flex-col lg:overflow-y-auto">
                    <div className="flex w-full items-center justify-center overflow-hidden rounded-md border lg:min-h-0 lg:flex-1">
                      {svgPreviewSrc ? (
                        <CustomImage
                          src={svgPreviewSrc}
                          alt="Generated Open Graph image"
                          className="h-full w-full object-contain"
                          width={1000}
                          height={600}
                        />
                      ) : (
                        <div className="flex aspect-video h-full w-full items-center justify-center rounded-md border">
                          <p className="text-muted-foreground">
                            No image generated
                          </p>
                        </div>
                      )}
                    </div>
                    <div className="bg-card sticky bottom-0 flex justify-end gap-2">
                      <Button
                        variant="outline"
                        type="button"
                        onClick={handleRandomize}
                        disabled={
                          loading || randomizing || form.formState.isSubmitting
                        }
                      >
                        {randomizing ? (
                          <>
                            <Loader2Icon className="h-4 w-4 animate-spin" />
                            Randomizing...
                          </>
                        ) : (
                          <>
                            <ShuffleIcon className="h-4 w-4" />
                            Randomize
                          </>
                        )}
                      </Button>
                      <DownloadSplitButton
                        type="submit"
                        disabled={loading}
                        loading={loading}
                        options={ogDownloadOptions}
                        selected={selectedDownloads}
                        onSelectedChange={setSelectedDownloads}
                      >
                        {loading ? (
                          <>
                            <Loader2Icon className="h-4 w-4 animate-spin" />
                            Creating pack…
                          </>
                        ) : (
                          "Download OG image pack"
                        )}
                      </DownloadSplitButton>
                    </div>
                  </div>
                </form>
              </Form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
