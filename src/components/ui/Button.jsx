import { motion } from 'motion/react'
import Icon from './Icon.jsx'
import { exit, nudge, spring } from '../../motion.js'

const base =
  'inline-flex items-center justify-center gap-2 rounded-sm border font-semibold no-underline cursor-pointer transition-colors duration-(--dur-fast) disabled:cursor-not-allowed'

/* Primary is ink, not the red accent: a red button reads as "delete". */
const variants = {
  primary: 'bg-ink border-ink text-bg hover:bg-[color-mix(in_srgb,var(--ink)_86%,var(--bg))]',
  quiet: 'border-control text-ink hover:border-ink',
}

const sizes = {
  md: 'min-h-12 px-5 text-base',
  sm: 'min-h-11 px-4 text-sm',
}

/* The button lifts a touch on hover or keyboard focus and its arrow slides along. */
const lift = { rest: { y: 0, transition: exit }, active: { y: -2, transition: spring } }
const arrowNudge = nudge(3)

/**
 * A button. With `href` it is a link; without one it is a real <button>
 * (type="button" unless you pass type="submit").
 */
export default function Button({
  href,
  type = 'button',
  variant = 'primary',
  size = 'md',
  arrow = false,
  className = '',
  children,
  ...rest
}) {
  const Tag = href ? motion.a : motion.button
  // A disabled button (Sending…) doesn't react to the pointer.
  const gestures = rest.disabled
    ? {}
    : { whileHover: 'active', whileFocus: 'active', whileTap: { scale: 0.98, transition: spring } }

  return (
    <Tag
      {...(href ? { href } : { type })}
      variants={lift}
      initial="rest"
      {...gestures}
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
      {...rest}
    >
      {children}
      {arrow && (
        <motion.span variants={arrowNudge} className="inline-flex">
          <Icon name="arrowRight" />
        </motion.span>
      )}
    </Tag>
  )
}
