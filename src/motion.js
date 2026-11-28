// Every animation on the page takes its timing from here, and this file takes its numbers
// from the motion tokens in design-system/paramjeet-dev/tokens.css. Change a duration or
// the spring there and both the CSS transitions and the Motion animations follow.
// Only transform and opacity are animated, so nothing shifts the layout.

// main.jsx imports the stylesheet before the app, so the tokens are on :root by now.
// The fallbacks match tokens.css, for the case where they aren't (tests, a CSS load error).
const root = typeof window === 'undefined' ? null : getComputedStyle(document.documentElement)
const read = (name) => root?.getPropertyValue(name).trim() ?? ''
const number = (name, fallback) => {
  const n = parseFloat(read(name))
  return Number.isFinite(n) ? n : fallback
}
const seconds = (name, fallbackMs) => number(name, fallbackMs) / 1000
const bezier = (name, fallback) => {
  const m = read(name).match(/cubic-bezier\(([^)]+)\)/)
  const v = m ? m[1].split(',').map(Number) : []
  return v.length === 4 && v.every(Number.isFinite) ? v : fallback
}

export const duration = {
  fast: seconds('--dur-fast', 140),
  base: seconds('--dur-base', 240),
  slow: seconds('--dur-slow', 520),
}
export const ease = {
  out: bezier('--ease-out', [0.22, 1, 0.36, 1]),
  in: bezier('--ease-in', [0.4, 0, 1, 1]),
}
const stagger = seconds('--stagger', 70)
const rise = number('--reveal-y', 16)

/** Hover and press: a spring on the way in, a quick tween on the way out (exits beat enters). */
export const spring = {
  type: 'spring',
  stiffness: number('--spring-stiffness', 300),
  damping: number('--spring-damping', 25),
}
export const exit = { duration: duration.fast, ease: ease.in }
export const enter = { duration: duration.slow, ease: ease.out }
export const change = { duration: duration.base, ease: ease.out }

/** Scroll reveals play once, when 30% of the element is on screen. */
export const viewport = { once: true, amount: 0.3 }

export const variants = {
  /* Hero: the parent staggers its children; the whole entrance stays under a second. */
  heroGroup: {
    hidden: {},
    show: { transition: { staggerChildren: stagger, delayChildren: 0.05 } },
  },
  /* A heading line slides up out of a mask (its parent has overflow: hidden). It starts
     well below, so no ascender peeks through the mask's padding before it plays. */
  heroLine: {
    hidden: { y: '135%' },
    show: { y: '0%', transition: enter },
  },
  /* Everything else in the hero, and the project entries on scroll. */
  rise: {
    hidden: { opacity: 0, y: rise },
    show: { opacity: 1, y: 0, transition: enter },
  },
  /* The results ledger runs its own stagger, a beat after the headline starts,
     so the last row lands just under a second. */
  ledger: {
    hidden: {},
    show: { transition: { staggerChildren: stagger * 0.8, delayChildren: 0.3 } },
  },
}

/**
 * Props for things you can click: lift on hover or keyboard focus, settle on press.
 * Spread onto a motion element: <motion.a {...press}>.
 */
export const press = {
  whileHover: { y: -2, transition: spring },
  whileFocus: { y: -2, transition: spring },
  whileTap: { y: 0, scale: 0.98, transition: spring },
  transition: exit,
}

/** For an arrow or icon inside a link: nudge it along its direction on hover and focus. */
export const nudge = (x = 3, y = 0) => ({
  rest: { x: 0, y: 0, transition: exit },
  active: { x, y, transition: spring },
})
