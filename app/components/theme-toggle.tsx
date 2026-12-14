'use client'

import { useEffect, useState } from 'react'

export function ThemeToggle() {
  const [night, setNight] = useState(false)
  useEffect(() => {
    setNight(document.documentElement.dataset.theme === 'dark')
  }, [])

  function toggle() {
    const theme = night ? 'light' : 'dark'
    document.documentElement.dataset.theme = theme
    setNight(!night)
    try {
      localStorage.setItem('theme', theme)
    } catch {
      // The switch works even if browser storage is disabled.
    }
  }

  return (
    <button className="theme-switch" onClick={toggle} aria-label={night ? 'Switch to light mode' : 'Switch to dark mode'}>
      <svg width="19" height="19" viewBox="0 0 18 18" fill="currentColor" aria-hidden="true">
        {night ? (
          <path d="M8 0h2v3H8zm0 15h2v3H8zM0 8h3v2H0zm15 0h3v2h-3zM2 2h2v2H2zm12 0h2v2h-2zM2 14h2v2H2zm12 0h2v2h-2zM7 4h4v1h2v2h1v4h-1v2h-2v1H7v-1H5v-2H4V7h1V5h2Z" />
        ) : (
          <path d="M7 1h3v2H8v5h2v2h2v1h3V9h2v3h-1v2h-2v2h-3v1H6v-1H4v-2H2v-2H1V7h1V5h2V3h3ZM14 0h1v2h2v1h-2v2h-1V3h-2V2h2Z" />
        )}
      </svg>
      <span>{night ? 'Day' : 'Night'} mode</span>
    </button>
  )
}
