"use client"

import * as React from "react"
import { MAX_FILE_SIZE } from "@/utils"
import { DownloadIcon, Loader2Icon, XIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import {
  defaultFaviconDownloads,
  faviconDownloadOptions,
  useFaviconGenerator,
} from "@/hooks/use-favicon-generator"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Banner } from "@/components/banner"
import { CustomImage } from "@/components/custom-image"
import { DownloadSplitButton } from "@/components/download-split-button"
import { Installation } from "@/components/installation"
import { notifyError } from "@/components/toast"

interface ConverterState {
  file: File | null
  preview: string | null
  loading: boolean
  dragActive: boolean
  dimensions: string | null
  status: string
  wantToAddSiteName: boolean
  siteConfig: {
    name: string
    short_name: string
  }
}

const ACCEPTED_FORMATS = ["PNG", "JPG", "JPEG", "WEBP", "SVG"] as const
const ACCEPTED_IMAGE_TYPES = new Set([
  "image/png",
  "image/jpeg",
  "image/webp",
  "image/svg+xml",
])
const MAX_FILE_SIZE_LABEL = `${Math.round((MAX_FILE_SIZE / 1024 / 1024) * 10) / 10}MB`
const steps = [
  "Upload a square or high-resolution image",
  "Optionally add manifest name fields",
  "Download a ready-to-use favicon ZIP",
] as const
const deliverables = [
  "favicon.ico",
  "favicon-16x16.png",
  "favicon-32x32.png",
  "apple-touch-icon.png",
  "mstile-150x150.png",
  "manifest.webmanifest",
] as const

function formatFileSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`
}

function getFileTypeLabel(file: File | null) {
  if (!file?.type) return "Unknown"
  if (file.type === "image/svg+xml") return "SVG"
  return file.type.replace("image/", "").toUpperCase()
}

export function Converter() {
  const canvasRef = React.useRef<HTMLCanvasElement | null>(null)
  const { generateBundle } = useFaviconGenerator(canvasRef, {
    preview: false,
  })
  const [selectedDownloads, setSelectedDownloads] = React.useState<string[]>(
    defaultFaviconDownloads
  )

  const [state, setState] = React.useState<ConverterState>({
    file: null,
    preview: null,
    loading: false,
    dragActive: false,
    dimensions: null,
    status: "",
    wantToAddSiteName: false,
    siteConfig: {
      name: "",
      short_name: "",
    },
  })

  const latestPreview = React.useRef<string | null>(null)

  const updateState = React.useCallback((newState: Partial<ConverterState>) => {
    setState((prevState) => ({ ...prevState, ...newState }))
  }, [])

  const { file, preview, loading, dragActive, wantToAddSiteName, siteConfig } =
    state

  const resetSelection = React.useCallback(() => {
    latestPreview.current = null
    if (preview) {
      URL.revokeObjectURL(preview)
    }

    updateState({
      file: null,
      preview: null,
      dragActive: false,
      dimensions: null,
      status: "",
      loading: false,
      wantToAddSiteName: false,
      siteConfig: {
        name: "",
        short_name: "",
      },
    })
  }, [preview, updateState])

  React.useEffect(() => {
    return () => {
      if (preview) {
        URL.revokeObjectURL(preview)
      }
    }
  }, [preview])

  const handleFile = React.useCallback(
    (nextFile: File | null) => {
      if (!nextFile) {
        updateState({ dragActive: false })
        return notifyError({
          title: "Invalid file",
          description: `Please select a valid image (${ACCEPTED_FORMATS.join("/")}, max ${MAX_FILE_SIZE_LABEL}).`,
        })
      }

      if (nextFile.size > MAX_FILE_SIZE) {
        updateState({ dragActive: false })
        return notifyError({
          title: "File too large",
          description: `Please select a file smaller than ${MAX_FILE_SIZE_LABEL}.`,
        })
      }

      if (!ACCEPTED_IMAGE_TYPES.has(nextFile.type)) {
        updateState({ dragActive: false })
        return notifyError({
          title: "Unsupported file type",
          description: `Please select one of: ${ACCEPTED_FORMATS.join(", ")}.`,
        })
      }

      if (preview) {
        URL.revokeObjectURL(preview)
      }

      const objectUrl = URL.createObjectURL(nextFile)
      const image = new Image()
      latestPreview.current = objectUrl
      image.onload = () => {
        if (latestPreview.current !== objectUrl) return
        updateState({
          dimensions:
            image.naturalWidth && image.naturalHeight
              ? `${image.naturalWidth} × ${image.naturalHeight} px`
              : "Scalable",
        })
      }
      image.onerror = () => {
        if (latestPreview.current !== objectUrl) return
        latestPreview.current = null
        URL.revokeObjectURL(objectUrl)
        updateState({ file: null, preview: null, dimensions: null })
        notifyError({
          title: "Image could not be read",
          description:
            "The file may be corrupt. Export it again as PNG, JPG, WebP, or SVG.",
        })
      }
      image.src = objectUrl
      updateState({
        file: nextFile,
        preview: objectUrl,
        dimensions: null,
        dragActive: false,
        status: "",
      })
    },
    [preview, updateState]
  )

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault()
    handleFile(e.target.files?.[0] ?? null)
  }

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    handleFile(e.dataTransfer.files?.[0] ?? null)
  }

  const handlePaste = (event: React.ClipboardEvent<HTMLDivElement>) => {
    const pastedImage = Array.from(event.clipboardData.files).find((item) =>
      item.type.startsWith("image/")
    )
    if (pastedImage) handleFile(pastedImage)
  }

  const handleDrag = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    updateState({ dragActive: e.type === "dragenter" || e.type === "dragover" })
  }

  const handleGenerate = async () => {
    if (loading) return
    if (!file) {
      return notifyError({
        title: "No file selected",
        description: "Please select an image to convert.",
      })
    }

    if (wantToAddSiteName && (!siteConfig.name || !siteConfig.short_name)) {
      return notifyError({
        title: "Missing site name",
        description:
          "Please enter a site name and short name, or disable manifest naming.",
      })
    }

    updateState({ loading: true })

    try {
      await generateBundle({
        canvas: canvasRef.current,
        image: file,
        manifest: wantToAddSiteName ? siteConfig : undefined,
        selectedFiles: selectedDownloads,
      })
      updateState({
        status:
          "Download started. Pack includes ICO, PNG sizes, manifest, and README.",
      })
    } catch (error) {
      console.error("Error generating favicon pack:", error)
      notifyError({
        title: "Error generating favicon pack",
        description: "Please try again later.",
      })
    } finally {
      updateState({ loading: false })
    }
  }

  const fileSummary = React.useMemo(
    () =>
      file
        ? [
            { label: "Filename", value: file.name },
            { label: "Size", value: formatFileSize(file.size) },
            { label: "Type", value: getFileTypeLabel(file) },
            ...(state.dimensions
              ? [{ label: "Dimensions", value: state.dimensions }]
              : []),
          ]
        : [],
    [file, state.dimensions]
  )

  return (
    <div className="pb-2">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-16 p-4 xl:p-0">
        <Banner
          label="Favicon Converter"
          title="Turn an image into a complete favicon pack."
          description="Upload a logo, icon, or square image and download the favicon files needed for modern browsers. Add manifest names only if you want them included in the generated package."
          steps={[...steps]}
        />

        <section className="w-full space-y-6">
          <Card className="border-none shadow-sm">
            <CardHeader className="space-y-2">
              <CardTitle className="text-xl font-bold md:text-2xl">
                Upload image
              </CardTitle>
              <CardDescription className="text-sm">
                Best results come from square artwork with enough padding around
                the main shape.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
                onPaste={handlePaste}
                tabIndex={0}
                aria-label="Image upload drop zone. Drop, paste, or choose an image."
                className={cn(
                  "rounded-lg border-2 border-dashed text-center transition-colors",
                  dragActive ? "bg-secondary border-primary" : "bg-background",
                  !file && "hover:bg-secondary hover:border-primary"
                )}
              >
                {preview ? (
                  <div className="relative flex min-h-60 cursor-pointer flex-col items-center justify-center gap-4 py-6">
                    <CustomImage
                      src={preview}
                      width={180}
                      height={180}
                      alt="Custom Image"
                      className="mx-auto max-h-64 rounded-md border object-contain"
                    />
                    <Button
                      type="button"
                      variant="destructive"
                      onClick={resetSelection}
                      className="absolute top-2 right-2 h-8 w-8 rounded-full p-0"
                      aria-label="Remove selected image"
                    >
                      <XIcon className="size-4" />
                    </Button>
                  </div>
                ) : (
                  <label htmlFor="file-upload" className="block">
                    <div className="flex min-h-60 cursor-pointer flex-col items-center justify-center space-y-2 px-6 text-balance">
                      <p className="text-muted-foreground">
                        Drag & drop an image here or click to browse
                      </p>
                      <p className="text-muted-foreground text-sm">
                        Supports {ACCEPTED_FORMATS.join(", ")} (Max{" "}
                        {MAX_FILE_SIZE_LABEL})
                      </p>
                    </div>
                  </label>
                )}

                <Input
                  type="file"
                  accept="image/png,image/jpeg,image/webp,image/svg+xml,.png,.jpg,.jpeg,.webp,.svg"
                  onChange={handleChange}
                  className="hidden"
                  id="file-upload"
                />
              </div>

              {fileSummary.length > 0 && (
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {fileSummary.map((item) => (
                    <div
                      key={item.label}
                      className="bg-muted/20 space-y-1 rounded-xl border p-4"
                    >
                      <p className="text-muted-foreground text-xs uppercase">
                        {item.label}
                      </p>
                      <p className="text-sm font-medium break-all">
                        {item.value}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {file && (
            <Card className="border-none shadow-sm">
              <CardHeader className="space-y-2">
                <CardTitle className="text-lg font-semibold">
                  Manifest options
                </CardTitle>
                <CardDescription className="text-sm">
                  Add app name fields to `manifest.webmanifest` only if you need
                  them.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-5">
                <div className="flex items-start gap-3 rounded-xl border p-4">
                  <Checkbox
                    id="want-to-add-site-name"
                    checked={wantToAddSiteName}
                    onCheckedChange={(value) => {
                      updateState({ wantToAddSiteName: value as boolean })
                      if (!value) {
                        updateState({
                          siteConfig: { name: "", short_name: "" },
                        })
                      }
                    }}
                  />
                  <div className="space-y-1.5">
                    <Label
                      htmlFor="want-to-add-site-name"
                      className="cursor-pointer"
                    >
                      Include manifest name fields
                    </Label>
                    <p className="text-muted-foreground text-xs leading-5">
                      Adds `name` and `short_name` to the generated web
                      manifest.
                    </p>
                  </div>
                </div>

                {wantToAddSiteName && (
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="site-name">Site name</Label>
                      <Input
                        id="site-name"
                        type="text"
                        placeholder="Enter your site name"
                        maxLength={100}
                        value={siteConfig.name}
                        onChange={(e) =>
                          updateState({
                            siteConfig: {
                              ...siteConfig,
                              name: e.target.value,
                            },
                          })
                        }
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="site-short-name">Short name</Label>
                      <Input
                        id="site-short-name"
                        type="text"
                        placeholder="Enter your site short name"
                        maxLength={30}
                        value={siteConfig.short_name}
                        onChange={(e) =>
                          updateState({
                            siteConfig: {
                              ...siteConfig,
                              short_name: e.target.value,
                            },
                          })
                        }
                      />
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          )}
        </section>

        {file && (
          <Card className="border-none shadow-sm">
            <CardHeader className="space-y-2">
              <CardTitle className="text-lg font-semibold">
                Download package
              </CardTitle>
              <CardDescription className="text-sm">
                Your ZIP includes the core favicon files plus a manifest and
                README.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-5">
                {deliverables.map((item) => (
                  <div
                    key={item}
                    className="flex items-center justify-between gap-4 rounded-xl border px-4 py-3 text-sm"
                  >
                    <span className="font-mono">{item}</span>
                    <span className="text-muted-foreground">Included</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                <p className="text-muted-foreground text-xs leading-5">
                  {file
                    ? "Ready to create pack."
                    : "Choose an image to enable download."}
                </p>
                <DownloadSplitButton
                  type="button"
                  onClick={handleGenerate}
                  disabled={loading}
                  loading={loading}
                  options={faviconDownloadOptions}
                  selected={selectedDownloads}
                  onSelectedChange={setSelectedDownloads}
                  className="w-full md:w-auto"
                >
                  {loading ? (
                    <>
                      <Loader2Icon className="size-4 animate-spin" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <DownloadIcon className="size-4" />
                      Download favicon pack
                    </>
                  )}
                </DownloadSplitButton>
              </div>
              <p aria-live="polite" className="text-sm font-medium">
                {state.status}
              </p>
            </CardContent>
          </Card>
        )}

        <Installation />
      </div>
    </div>
  )
}
