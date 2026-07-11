"use client"

import * as React from "react"
import { Palette } from "lucide-react"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useDesignThemeStore, type DesignTheme } from "@/store/design-theme-store"

const themes: { id: DesignTheme; label: string }[] = [
  { id: "default", label: "Default" },
  { id: "paper", label: "Aged Paper" },
  { id: "carbon", label: "Carbon Copy" },
  { id: "folded", label: "Folded Letter" },
  { id: "museum", label: "Museum Label" },
  { id: "sunbleached", label: "Sun-Bleached" },
]

export function DesignThemeSelector() {
  const { theme: currentTheme, setTheme } = useDesignThemeStore()
  const [mounted, setMounted] = React.useState(false)

  React.useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <div className="flex items-center justify-center p-2 rounded-md">
        <Palette className="h-[1.2rem] w-[1.2rem] opacity-50" />
      </div>
    )
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="flex items-center justify-center p-2 rounded-md hover:bg-accent hover:text-accent-foreground transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-ring">
        <Palette className="h-[1.2rem] w-[1.2rem]" />
        <span className="sr-only">Toggle Design Theme</span>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {themes.map((theme) => (
          <DropdownMenuItem
            key={theme.id}
            onClick={() => setTheme(theme.id)}
            className={currentTheme === theme.id ? "bg-accent/50 font-medium" : ""}
          >
            {theme.label}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
