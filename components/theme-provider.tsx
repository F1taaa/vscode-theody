"use client"

import type React from "react"
import { createContext, useContext, useEffect, useState } from "react"

type Theme = "dark" | "light"

type ThemeProviderProps = {
  children: React.ReactNode
  defaultTheme?: Theme
  storageKey?: string
}

type ThemeProviderState = {
  theme: Theme
  setTheme: (theme: Theme) => void
}

const initialState: ThemeProviderState = {
  theme: "dark",
  setTheme: () => null,
}

const ThemeProviderContext = createContext<ThemeProviderState>(initialState)

export function ThemeProvider({
  children,
  defaultTheme = "dark",
  storageKey = "vscode-portfolio-theme",
  ...props
}: ThemeProviderProps) {
  const [theme, setTheme] = useState<Theme>(defaultTheme)

  useEffect(() => {
    const root = window.document.documentElement
    root.classList.remove("light", "dark")
    root.classList.add(theme)

    // Update CSS variables based on theme
    if (theme === "light") {
      root.style.setProperty("--bg-primary", "#ffffff")
      root.style.setProperty("--bg-secondary", "#f3f3f3")
      root.style.setProperty("--bg-tertiary", "#e8e8e8")
      root.style.setProperty("--text-primary", "#1e1e1e")
      root.style.setProperty("--text-secondary", "#6a6a6a")
      root.style.setProperty("--border-color", "#d0d0d0")
    } else {
      root.style.setProperty("--bg-primary", "#1e1e1e")
      root.style.setProperty("--bg-secondary", "#252526")
      root.style.setProperty("--bg-tertiary", "#2d2d30")
      root.style.setProperty("--text-primary", "#d4d4d4")
      root.style.setProperty("--text-secondary", "#6a6a6a")
      root.style.setProperty("--border-color", "#3e3e42")
    }
  }, [theme])

  const value = {
    theme,
    setTheme: (theme: Theme) => {
      localStorage.setItem(storageKey, theme)
      setTheme(theme)
    },
  }

  return (
    <ThemeProviderContext.Provider {...props} value={value}>
      {children}
    </ThemeProviderContext.Provider>
  )
}

export const useTheme = () => {
  const context = useContext(ThemeProviderContext)

  if (context === undefined) throw new Error("useTheme must be used within a ThemeProvider")

  return context
}
