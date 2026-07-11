import type { SocialProfile } from "@/features/portfolio/types/social-links"

export const SOCIAL = {
  github: {
    title: "GitHub",
    handle: "rahulchalla-60",
    href: "https://github.com/rahulchalla-60",
    sameAs: true,
  },
  linkedin: {
    title: "LinkedIn",
    handle: "rahulchalla",
    href: "https://linkedin.com/in/rahulchalla",
    sameAs: true,
  },
  x: {
    title: "X",
    handle: "@rahulchalla",
    href: "https://x.com/rahulchalla",
    sameAs: true,
  },
} satisfies Record<string, SocialProfile>

export type SocialName = keyof typeof SOCIAL

export type SocialLink = SocialProfile & { name: SocialName }

export const SOCIAL_LINKS: SocialLink[] = (
  Object.entries(SOCIAL) as [SocialName, SocialProfile][]
).map(([name, profile]) => ({ name, ...profile }))
