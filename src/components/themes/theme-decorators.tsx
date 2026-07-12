"use client"
import { useEffect, useState } from "react"
import { useDesignThemeStore } from "@/store/design-theme-store"
import { CursorLight } from "@/features/portfolio/components/cursor-light"



function CarbonOverlay() {
  return (
    <div 
      className="pointer-events-none fixed inset-0 z-0 opacity-30"
      style={{
        backgroundImage: `repeating-linear-gradient(to bottom, transparent, transparent 23px, rgba(0,0,0,0.1) 23px, rgba(0,0,0,0.1) 24px)`
      }}
    />
  )
}

function FoldedOverlay() {
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    setScrollY(window.scrollY)
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Calculate peel amount: ranges from 0 to 8px based on scroll
  const peelAmount = Math.min((scrollY / 500) * 8, 8)
  const size = 32 + peelAmount

  return (
    <>
      <div 
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background: `
            linear-gradient(to bottom, transparent 33%, #00000008 33%, #00000008 calc(33% + 1px), transparent calc(33% + 1px)),
            linear-gradient(to right, transparent 50%, #00000008 50%, #00000008 calc(50% + 1px), transparent calc(50% + 1px))
          `
        }}
      />
      
      <div 
        className="pointer-events-none fixed top-0 right-0 z-50 transition-all duration-75"
        style={{
          width: 0,
          height: 0,
          borderStyle: "solid",
          borderWidth: `0 ${size}px ${size}px 0`,
          borderColor: "transparent #e8dfce transparent transparent",
          filter: `drop-shadow(-${1 + peelAmount/2}px ${1 + peelAmount/2}px ${2 + peelAmount/2}px rgba(0,0,0,0.2))`
        }}
      />
    </>
  )
}

export function ThemeDecorators() {
  const theme = useDesignThemeStore((state) => state.theme)
  const [mounted, setMounted] = useState(false)
  
  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return null
  }
  

  
  if (theme === "carbon") {
    return <CarbonOverlay />
  }

  if (theme === "folded") {
    return <FoldedOverlay />
  }
  
  return null
}
