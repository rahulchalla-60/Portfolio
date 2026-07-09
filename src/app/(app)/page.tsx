import Link from "next/link"
import type { Metadata } from "next"
import { Clock, Hourglass, Zap, BrainCircuit, Rocket } from "lucide-react"

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
}

const TIME_OPTIONS = [
  {
    time: "1 min",
    href: "/1-min",
    description: "Just the highlights.",
    icon: Zap,
    color: "group-hover:text-amber-500",
    bg: "group-hover:bg-amber-500/10",
    borderColor: "group-hover:border-amber-500/50",
  },
  {
    time: "2 min",
    href: "/2-min",
    description: "A quick overview.",
    icon: Rocket,
    color: "group-hover:text-blue-500",
    bg: "group-hover:bg-blue-500/10",
    borderColor: "group-hover:border-blue-500/50",
  },
  {
    time: "3 min",
    href: "/3-min",
    description: "The full experience.",
    icon: BrainCircuit,
    color: "group-hover:text-purple-500",
    bg: "group-hover:bg-purple-500/10",
    borderColor: "group-hover:border-purple-500/50",
  },
  {
    time: "4 min",
    href: "/4-min",
    description: "Deep dive details.",
    icon: Hourglass,
    color: "group-hover:text-emerald-500",
    bg: "group-hover:bg-emerald-500/10",
    borderColor: "group-hover:border-emerald-500/50",
  },
]

export default function TimeSelectorPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-6 font-[family-name:var(--font-geist-pixel)]">
      <div className="w-full max-w-4xl space-y-12">
        <div className="space-y-4 text-center">
          <div className="mx-auto flex size-20 items-center justify-center rounded-2xl bg-muted/50 text-muted-foreground shadow-sm ring-1 ring-border">
            <Clock className="size-10" />
          </div>
          <h1 className="text-balance text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
            How much time do you have to watch this portfolio?
          </h1>
          <p className="text-xl text-muted-foreground">
            Select an option to tailor your experience.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {TIME_OPTIONS.map((option) => (
            <Link
              key={option.time}
              href={option.href}
              className={`group relative flex flex-col items-center justify-center gap-4 rounded-3xl border border-border bg-card p-8 text-card-foreground shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-lg ${option.borderColor}`}
            >
              <div
                className={`flex size-16 items-center justify-center rounded-full bg-muted transition-colors duration-300 ${option.bg}`}
              >
                <option.icon className={`size-8 text-muted-foreground transition-colors duration-300 ${option.color}`} />
              </div>
              <div className="space-y-2 text-center">
                <h2 className="text-3xl font-bold tracking-tight">{option.time}</h2>
                <p className="text-sm text-muted-foreground">
                  {option.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
