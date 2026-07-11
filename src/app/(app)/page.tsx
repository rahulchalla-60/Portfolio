import type { Metadata } from "next"
import { IntroSequence } from "@/components/IntroSequence"

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
}

export default function RootPage() {
  return <IntroSequence />
}
