import { IBM_Plex_Serif, Instrument_Serif } from "next/font/google"
import { GeistMono } from "geist/font/mono"
import { GeistSans } from "geist/font/sans"
import { GeistPixelSquare } from "geist/font/pixel"

import { cn } from "@/lib/utils"

const fontSans = GeistSans
const fontMono = GeistMono
const fontGeistPixel = GeistPixelSquare

const fontSerif = Instrument_Serif({
  weight: ["400"],
  display: "swap",
  subsets: ["latin"],
  fallback: ["serif"],
  variable: "--font-serif",
})

export const fontVariables = cn(
  fontSans.variable,
  fontMono.variable,
  fontSerif.variable,
  fontGeistPixel.variable,
  "[--font-sans:var(--font-geist-sans)]",
  "[--font-mono:var(--font-geist-mono)]",
  "[--font-geist-pixel:var(--font-geist-pixel-square)]"
)
