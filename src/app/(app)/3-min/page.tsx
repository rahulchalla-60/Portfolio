import { Suspense } from "react"
import Link from "next/link"
import type { Metadata } from "next"
import type { ProfilePage, WithContext } from "schema-dts"

import { JSON_LD_ID } from "@/config/json-ld"
import { JsonLdScript } from "@/lib/json-ld"
import { absoluteUrl, cn } from "@/lib/utils"
import { ThemeToggle } from "@/components/theme-toggle"
import { Awards } from "@/features/portfolio/components/awards"
import { Bookmarks } from "@/features/portfolio/components/bookmarks"
import { Certifications } from "@/features/portfolio/components/certifications"
import { Education } from "@/features/portfolio/components/education"
import { Experiences } from "@/features/portfolio/components/experiences"
import { GitHubContributions } from "@/features/portfolio/components/github-contributions"
import { Hello } from "@/features/portfolio/components/hello"
import {
  Insights,
  InsightsSkeleton,
} from "@/features/portfolio/components/insights"
import { Overview } from "@/features/portfolio/components/overview"
import { ProfileHeader } from "@/features/portfolio/components/profile-header"
import { Projects } from "@/features/portfolio/components/projects"
import { SocialLinks } from "@/features/portfolio/components/social-links"
import { Sponsors } from "@/features/portfolio/components/sponsors"
import { TechStack } from "@/features/portfolio/components/tech-stack"
import { USER } from "@/features/portfolio/data/user"
import { CursorLight } from "@/features/portfolio/components/cursor-light"
import { Reveal } from "@/components/ui/reveal"
import { DesignThemeSelector } from "@/components/design-theme-selector"

export const metadata: Metadata = {
  alternates: {
    canonical: "/3-min",
  },
}

export default function ThreeMinPage() {
  return (
    <>
      <JsonLdScript data={getProfilePageJsonLd()} />

      <div className="font-[family-name:var(--font-geist-pixel)] min-h-screen [--separator-height:--spacing(8)] **:data-[slot=panel]:scroll-mt-[calc(var(--header-height)+var(--separator-height))]">
        <header className="mx-auto flex w-full items-center justify-between px-4 py-4 lg:px-[270px]">
          <div className="font-serif-heading text-xl font-bold tracking-widest">
            RAHUL CHALLA
          </div>
          <div className="flex items-center gap-2 md:gap-6 text-sm font-medium">
            <Link href="#blogs" className="hover:underline hidden md:inline-block">Blogs</Link>
            <Link href="#components" className="hover:underline hidden md:inline-block">Components</Link>
            <div className="flex items-center gap-1">
              <DesignThemeSelector />
              <ThemeToggle />
            </div>
          </div>
        </header>

        <div className="mx-auto w-full px-4 lg:px-[270px] pt-8">
          <Reveal delay={0}><ProfileHeader /></Reveal>
          <Reveal delay={0.08}><Separator /></Reveal>
          <Reveal delay={0.16}><Overview /></Reveal>
          <Reveal delay={0.24}><SocialLinks /></Reveal>
          <Reveal delay={0.32}><GitHubContributions /></Reveal>
          <Reveal delay={0.4}><Separator /></Reveal>
          <Reveal delay={0.48}><Hello /></Reveal>
          <Reveal delay={0.56}><Separator /></Reveal>
          <Reveal delay={0.64}><TechStack /></Reveal>
          <Reveal delay={0.72}><Separator /></Reveal>
          <Reveal delay={0.8}><Experiences /></Reveal>
          <Reveal delay={0.88}><Separator /></Reveal>
          <Reveal delay={0.96}><Education /></Reveal>
          <Reveal delay={1.04}><Separator /></Reveal>
          <Reveal delay={1.12}><Projects /></Reveal>
          <Reveal delay={1.2}><Separator /></Reveal>
          <Reveal delay={1.28}><Awards /></Reveal>
          <Reveal delay={1.36}><Separator /></Reveal>
          <Reveal delay={1.44}><Certifications /></Reveal>
          <Reveal delay={1.52}><Separator /></Reveal>
          <Reveal delay={1.6}><Bookmarks /></Reveal>
          <Reveal delay={1.68}><Separator /></Reveal>
          <Reveal delay={1.76}>
            <Suspense fallback={<InsightsSkeleton />}>
              <Insights />
            </Suspense>
          </Reveal>
          <Reveal delay={1.84}><Separator /></Reveal>
          <Reveal delay={1.92}><Sponsors /></Reveal>
        </div>
      </div>
    </>
  )
}

function getProfilePageJsonLd(): WithContext<ProfilePage> {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": absoluteUrl("/3-min"),
    dateCreated: new Date(USER.dateCreated).toISOString(),
    dateModified: new Date().toISOString(),
    mainEntity: { "@id": JSON_LD_ID.person },
  }
}

function Separator({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "stripe-divider h-(--separator-height) w-full border-x border-line",
        className
      )}
    >
    </div>
  )
}
