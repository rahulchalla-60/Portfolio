import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type DesignTheme = 'default' | 'paper' | 'carbon' | 'folded' | 'museum' | 'sunbleached'

interface DesignThemeState {
  theme: DesignTheme
  setTheme: (theme: DesignTheme) => void
}

export const useDesignThemeStore = create<DesignThemeState>()(
  persist(
    (set) => ({
      theme: 'paper', // Defaulting to paper for now
      setTheme: (theme) => set({ theme }),
    }),
    {
      name: 'design-theme-storage',
    }
  )
)
