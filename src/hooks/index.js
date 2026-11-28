import { useEffect, useState } from 'react'

/** Id of the last section whose top has passed 40% of the viewport. */
export function useActiveSection(ids) {
  const [active, setActive] = useState(null)

  useEffect(() => {
    const onScroll = () => {
      let current = null
      for (const id of ids) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.4) current = id
      }
      setActive(current)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [ids])

  return active
}

export function toggleTheme() {
  const root = document.documentElement
  const attr = root.dataset.theme
  const isDark =
    attr === 'dark' || (!attr && window.matchMedia('(prefers-color-scheme: dark)').matches)
  const next = isDark ? 'light' : 'dark'
  root.dataset.theme = next
  try {
    localStorage.setItem('theme', next)
  } catch {
    /* storage blocked: theme still applies for this visit */
  }
}
