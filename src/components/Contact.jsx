import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import Icon from './ui/Icon.jsx'
import { exit, nudge, spring, variants, viewport } from '../motion.js'
import { profile } from '../data.js'

function CopyButton({ value, label }) {
  const [done, setDone] = useState(false)

  useEffect(() => {
    if (!done) return
    const t = setTimeout(() => setDone(false), 1400)
    return () => clearTimeout(t)
  }, [done])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value)
      setDone(true)
    } catch {
      /* clipboard blocked: do nothing */
    }
  }

  return (
    <motion.button
      type="button"
      onClick={copy}
      whileTap={{ scale: 0.95, transition: spring }}
      transition={exit}
      aria-label={done ? 'Copied' : label}
      title={label}
      className={`grid size-11 cursor-pointer place-items-center rounded-sm border transition-colors duration-(--dur-fast) ${
        done ? 'border-ok text-ok' : 'border-control text-muted hover:border-ink hover:text-ink'
      }`}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={done ? 'check' : 'copy'}
          className="inline-flex"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: exit }}
        >
          <Icon name={done ? 'check' : 'copy'} />
        </motion.span>
      </AnimatePresence>
    </motion.button>
  )
}

const rows = [
  { icon: 'mail', href: `mailto:${profile.email}`, text: profile.email, label: 'Email', copy: profile.email, copyLabel: 'Copy email' },
  { icon: 'phone', href: `tel:${profile.phone.replace(/\s/g, '')}`, text: profile.phoneDisplay, label: 'Phone', copy: profile.phone, copyLabel: 'Copy phone number' },
  { icon: 'linkedin', href: profile.linkedin, text: profile.linkedin.replace('https://www.', ''), label: 'LinkedIn', external: true },
  { icon: 'github', href: profile.github, text: profile.github.replace('https://', ''), label: 'GitHub', external: true },
  { icon: 'file', href: profile.resume, text: 'Resume (PDF)', label: 'Resume, PDF', external: true },
]

/* The underline under the headline grows from the left; the arrow moves along. Transform only. */
const underline = { rest: { scaleX: 0, transition: exit }, active: { scaleX: 1, transition: spring } }
const arrowNudge = nudge(6)
const rowArrow = nudge(2, -2)

export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="inverse pt-(--space-section) pb-10">
      <div className="wrap">
        <div className="rail-grid">
          <p className="flex items-baseline gap-3 text-sm font-medium text-muted">
            <span className="font-mono text-xs text-accent">05</span>
            Contact
          </p>

          <div>
            <motion.h2
              id="contact-title"
              variants={variants.rise}
              initial="hidden"
              whileInView="show"
              viewport={viewport}
              className="text-4xl leading-[1.02] tracking-[-.02em]"
            >
              <motion.a
                href={`mailto:${profile.email}`}
                initial="rest"
                whileHover="active"
                whileFocus="active"
                className="no-underline"
              >
                Let&apos;s build something{' '}
                {/* The last word and the arrow never split across lines */}
                <span className="relative inline-flex items-center gap-3 whitespace-nowrap">
                  useful
                  <motion.span variants={arrowNudge} className="inline-flex text-accent">
                    <Icon name="arrowRight" className="size-[.7em]" />
                  </motion.span>
                  <motion.span
                    aria-hidden="true"
                    variants={underline}
                    className="absolute inset-x-0 -bottom-1 h-[3px] origin-left bg-accent"
                  />
                </span>
              </motion.a>
            </motion.h2>
            <p className="mt-5 max-w-[46ch] text-lg text-muted">
              Hiring for a frontend role, or need a form-heavy product built? Write to me and I&apos;ll reply by email.
            </p>

            <ul className="mt-12 max-w-180 border-b border-rule">
              {rows.map((r) => (
                <li key={r.icon} className="grid grid-cols-[1fr_auto] items-center gap-3 border-t border-rule">
                  <motion.a
                    href={r.href}
                    aria-label={r.label}
                    {...(r.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    initial="rest"
                    whileHover="active"
                    whileFocus="active"
                    className="group flex min-h-14 min-w-0 items-center gap-4 py-3 no-underline"
                  >
                    <span className="text-muted transition-colors duration-(--dur-fast) group-hover:text-accent">
                      <Icon name={r.icon} className="size-5" />
                    </span>
                    <span className="min-w-0 text-base font-medium break-all sm:text-lg">{r.text}</span>
                    {r.external ? (
                      <motion.span variants={rowArrow} className="inline-flex text-muted">
                        <Icon name="arrowUpRight" />
                      </motion.span>
                    ) : null}
                  </motion.a>
                  {r.copy ? <CopyButton value={r.copy} label={r.copyLabel} /> : <span />}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <footer className="mt-20 flex flex-wrap justify-between gap-2 border-t border-rule pt-6 text-sm text-muted">
          <span>
            © {new Date().getFullYear()} {profile.firstName} {profile.lastName}
          </span>
          <span>Designed and built by hand</span>
        </footer>
      </div>
    </section>
  )
}
