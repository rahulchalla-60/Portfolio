import Link from "next/link"
import type { Metadata } from "next"
import { Clock } from "lucide-react"

export const metadata: Metadata = {
  alternates: {
    canonical: "/4-min",
  },
}

export default function FourMinPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-4">
      <div className="text-center font-[family-name:var(--font-geist-pixel)]">
        <Clock className="mx-auto mb-6 size-16 text-muted-foreground" />
        <h1 className="mb-4 text-4xl font-bold md:text-6xl">4 Minutes</h1>
        <p className="mb-8 text-xl text-muted-foreground">This content is coming soon.</p>
        <Link 
          href="/" 
          className="inline-flex h-12 items-center justify-center rounded-md bg-primary px-8 text-sm font-medium text-primary-foreground shadow-sm transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
        >
          Go Back
        </Link>
      </div>
    </div>
  )
}
