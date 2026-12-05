"use client"

import * as React from "react"

type Theme = "light" | "dark" | "system"
type ResolvedTheme = "light" | "dark"

type ThemeContextValue = {
  theme: Theme
  setTheme: (value: Theme | ((prev: Theme) => Theme)) => void
  resolvedTheme: ResolvedTheme
  themes: Theme[]
  systemTheme: ResolvedTheme | undefined
}

type ThemeProviderProps = {
  children: React.ReactNode
  attribute?: string
  defaultTheme?: Theme
  enableSystem?: boolean
  disableTransitionOnChange?: boolean
  storageKey?: string
}

const THEME_CHANGE_EVENT = "framehub-theme-change"

const ThemeContext = React.createContext<ThemeContextValue | undefined>(
  undefined
)

function isTheme(value: string | null): value is Theme {
  return value === "light" || value === "dark" || value === "system"
}

function subscribeSystemTheme(callback: () => void) {
  const media = window.matchMedia("(prefers-color-scheme: dark)")
  media.addEventListener("change", callback)
  return () => media.removeEventListener("change", callback)
}

function getSystemThemeSnapshot(): ResolvedTheme {
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light"
}

function getSystemThemeServerSnapshot(): ResolvedTheme {
  return "light"
}

function applyTheme(
  resolved: ResolvedTheme,
  attribute: string,
  disableTransitionOnChange: boolean
) {
  const root = document.documentElement
  let styleEl: HTMLStyleElement | null = null

  if (disableTransitionOnChange) {
    styleEl = document.createElement("style")
    styleEl.appendChild(
      document.createTextNode(
        "*,*::before,*::after{-webkit-transition:none!important;-moz-transition:none!important;-o-transition:none!important;-ms-transition:none!important;transition:none!important}"
      )
    )
    document.head.appendChild(styleEl)
  }

  if (attribute === "class") {
    root.classList.remove("light", "dark")
    root.classList.add(resolved)
  } else {
    root.setAttribute(attribute, resolved)
  }
  root.style.colorScheme = resolved

  if (styleEl) {
    window.getComputedStyle(document.body)
    setTimeout(() => {
      styleEl?.remove()
    }, 1)
  }
}

function ThemeProvider({
  children,
  attribute = "class",
  defaultTheme = "system",
  enableSystem = true,
  disableTransitionOnChange = true,
  storageKey = "theme",
}: ThemeProviderProps) {
  const subscribeTheme = React.useCallback((callback: () => void) => {
    window.addEventListener("storage", callback)
    window.addEventListener(THEME_CHANGE_EVENT, callback)
    return () => {
      window.removeEventListener("storage", callback)
      window.removeEventListener(THEME_CHANGE_EVENT, callback)
    }
  }, [])

  const getThemeSnapshot = React.useCallback((): Theme => {
    try {
      const saved = localStorage.getItem(storageKey)
      return isTheme(saved) ? saved : defaultTheme
    } catch {
      return defaultTheme
    }
  }, [storageKey, defaultTheme])

  const getThemeServerSnapshot = React.useCallback(
    (): Theme => defaultTheme,
    [defaultTheme]
  )

  const theme = React.useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getThemeServerSnapshot
  )

  const systemTheme = React.useSyncExternalStore(
    subscribeSystemTheme,
    getSystemThemeSnapshot,
    getSystemThemeServerSnapshot
  )

  const resolvedTheme: ResolvedTheme =
    theme === "system" && enableSystem
      ? systemTheme
      : theme === "dark"
        ? "dark"
        : "light"

  React.useEffect(() => {
    applyTheme(resolvedTheme, attribute, disableTransitionOnChange)
  }, [resolvedTheme, attribute, disableTransitionOnChange])

  const setTheme = React.useCallback(
    (value: Theme | ((prev: Theme) => Theme)) => {
      const current = getThemeSnapshot()
      const next = typeof value === "function" ? value(current) : value
      try {
        localStorage.setItem(storageKey, next)
      } catch {
        // Ignore storage errors in restricted environments.
      }
      window.dispatchEvent(new Event(THEME_CHANGE_EVENT))
    },
    [getThemeSnapshot, storageKey]
  )

  const value = React.useMemo<ThemeContextValue>(
    () => ({
      theme,
      setTheme,
      resolvedTheme,
      themes: enableSystem ? ["light", "dark", "system"] : ["light", "dark"],
      systemTheme,
    }),
    [theme, setTheme, resolvedTheme, enableSystem, systemTheme]
  )

  return (
    <ThemeContext.Provider value={value}>
      <ThemeHotkey />
      {children}
    </ThemeContext.Provider>
  )
}

function useTheme(): ThemeContextValue {
  const ctx = React.useContext(ThemeContext)
  if (!ctx) {
    return {
      theme: "system",
      setTheme: () => {},
      resolvedTheme: "light",
      themes: ["light", "dark", "system"],
      systemTheme: undefined,
    }
  }
  return ctx
}

function isTypingTarget(target: EventTarget | null) {
  if (!(target instanceof HTMLElement)) {
    return false
  }

  return (
    target.isContentEditable ||
    target.tagName === "INPUT" ||
    target.tagName === "TEXTAREA" ||
    target.tagName === "SELECT"
  )
}

function ThemeHotkey() {
  const { resolvedTheme, setTheme } = useTheme()

  React.useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.defaultPrevented || event.repeat) {
        return
      }

      if (event.metaKey || event.ctrlKey || event.altKey) {
        return
      }

      if (event.key?.toLowerCase() !== "d") {
        return
      }

      if (isTypingTarget(event.target)) {
        return
      }

      setTheme(resolvedTheme === "dark" ? "light" : "dark")
    }

    window.addEventListener("keydown", onKeyDown)

    return () => {
      window.removeEventListener("keydown", onKeyDown)
    }
  }, [resolvedTheme, setTheme])

  return null
}

export { ThemeProvider, useTheme }
