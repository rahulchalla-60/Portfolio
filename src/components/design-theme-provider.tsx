"use client"

import { useEffect } from "react"
import { useDesignThemeStore } from "@/store/design-theme-store"

export function DesignThemeProvider() {
  const theme = useDesignThemeStore((state) => state.theme)

  useEffect(() => {
    document.documentElement.dataset.design = theme
  }, [theme])

  return null
}
