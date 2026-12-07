import { useCallback, useEffect, useState } from 'react'
import { SITE_CONFIG } from '../config/siteConfig'

function readSavedTheme(): boolean {
  try {
    const saved = window.localStorage.getItem(SITE_CONFIG.themeStorageKey)
    return saved ? saved === 'dark' : true
  } catch {
    return true
  }
}

/**
 * Manages dark/light theme preference with storage-safe persistence.
 */
export function useTheme() {
  const [darkMode, setDarkMode] = useState<boolean>(readSavedTheme)

  useEffect(() => {
    try {
      window.localStorage.setItem(SITE_CONFIG.themeStorageKey, darkMode ? 'dark' : 'light')
    } catch {
      // Ignore storage quota or private-mode security exceptions.
    }
    document.documentElement.style.colorScheme = darkMode ? 'dark' : 'light'
  }, [darkMode])

  const toggleTheme = useCallback(() => {
    setDarkMode((prev) => !prev)
  }, [])

  return { darkMode, toggleTheme }
}
