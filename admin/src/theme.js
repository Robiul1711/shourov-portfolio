import { useState } from 'react'

const root = document.documentElement

/** index.html applies the saved or system theme on load; this switches and remembers it. */
export function useTheme() {
  const [theme, setTheme] = useState(root.dataset.theme)
  const toggle = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    root.dataset.theme = next
    setTheme(next)
    try { localStorage.setItem('theme', next) } catch { /* storage blocked: lasts for this visit */ }
  }
  return [theme, toggle]
}
