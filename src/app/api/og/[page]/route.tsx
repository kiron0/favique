import { isOgPage, ogPages } from "@/config/og"
import { renderOgCard } from "@/lib/og-card"

export const dynamicParams = false

export function generateStaticParams() {
  return Object.keys(ogPages).map((page) => ({ page }))
}

export async function GET(
  _request: Request,
  { params }: RouteContext<"/api/og/[page]">
) {
  const { page } = await params

  if (!isOgPage(page)) {
    return new Response("Not found", { status: 404 })
  }

  return renderOgCard(ogPages[page])
}
