import { Metadata } from "next"

import { NotFound } from "@/components/not-found"

export const metadata: Metadata = {
  title: "Page not found",
  description:
    "The page you are looking for does not exist. Check the URL or return to the homepage.",
}

export default function Page() {
  return <NotFound />
}
