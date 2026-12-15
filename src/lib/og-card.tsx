import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { ImageResponse } from "next/og"

interface OgCardProps {
  title: string
  description: string
}

let logoDataUrl: Promise<string> | null = null

function getLogoDataUrl() {
  logoDataUrl ??= readFile(join(process.cwd(), "public", "logo.png")).then(
    (file) => `data:image/png;base64,${file.toString("base64")}`
  )
  return logoDataUrl
}

export async function renderOgCard({ title, description }: OgCardProps) {
  const logo = await getLogoDataUrl()

  return new ImageResponse(
    <div
      style={{
        background: "#fafafa",
        color: "#171717",
        display: "flex",
        flexDirection: "column",
        height: "100%",
        justifyContent: "space-between",
        padding: "72px 80px",
        width: "100%",
      }}
    >
      <div style={{ alignItems: "center", display: "flex", gap: 16 }}>
        <img src={logo} width={56} height={56} alt="" />
        <div style={{ display: "flex", fontSize: 36 }}>favique</div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        <div
          style={{
            display: "flex",
            fontSize: title.length > 55 ? 54 : 64,
            letterSpacing: "-0.02em",
            lineHeight: 1.08,
            maxWidth: 1040,
          }}
        >
          {title}
        </div>
        <div
          style={{
            color: "#525252",
            display: "flex",
            fontSize: 28,
            lineHeight: 1.4,
            maxWidth: 960,
          }}
        >
          {description}
        </div>
      </div>
      <div style={{ color: "#737373", display: "flex", fontSize: 22 }}>
        favique.kiron.dev
      </div>
    </div>,
    { height: 630, width: 1200 }
  )
}
