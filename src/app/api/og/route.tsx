import { ImageResponse } from "next/og"

export const runtime = "nodejs"

function readParam(
  searchParams: URLSearchParams,
  name: string,
  fallback: string,
  maxLength: number
) {
  const value = (searchParams.get(name) ?? "")
    .replace(/[\u0000-\u001f\u007f]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
  return Array.from(value || fallback)
    .slice(0, maxLength)
    .join("")
}

export function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const title = readParam(searchParams, "title", "Favique", 100)
  const description = readParam(
    searchParams,
    "description",
    "Create polished favicon assets.",
    180
  )

  return new ImageResponse(
    <div
      style={{
        alignItems: "flex-start",
        background: "linear-gradient(135deg, #09090b 0%, #312e81 100%)",
        color: "white",
        display: "flex",
        flexDirection: "column",
        height: "100%",
        justifyContent: "space-between",
        padding: "72px 80px",
        width: "100%",
      }}
    >
      <div
        style={{
          alignItems: "center",
          display: "flex",
          fontSize: 30,
          fontWeight: 700,
          gap: 18,
        }}
      >
        <div
          style={{
            alignItems: "center",
            background: "#fff",
            borderRadius: 18,
            color: "#312e81",
            display: "flex",
            height: 64,
            justifyContent: "center",
            width: 64,
          }}
        >
          F
        </div>
        Favique
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
        <div
          style={{
            display: "flex",
            fontSize: title.length > 55 ? 54 : 66,
            fontWeight: 800,
            letterSpacing: "-0.04em",
            lineHeight: 1.05,
            maxWidth: 1040,
          }}
        >
          {title}
        </div>
        <div
          style={{
            color: "#d4d4d8",
            display: "flex",
            fontSize: 28,
            lineHeight: 1.35,
            maxWidth: 980,
          }}
        >
          {description}
        </div>
      </div>
    </div>,
    {
      height: 630,
      width: 1200,
      headers: {
        "Cache-Control":
          "public, max-age=86400, s-maxage=31536000, stale-while-revalidate=86400",
      },
    }
  )
}
