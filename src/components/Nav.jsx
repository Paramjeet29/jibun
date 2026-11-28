import { useState } from 'react'
import { motion } from 'motion/react'
import Button from './ui/Button.jsx'
import Icon from './ui/Icon.jsx'
import HireDialog from './HireDialog.jsx'
import { change } from '../motion.js'
import { toggleTheme, useActiveSection } from '../hooks/index.js'
import { profile } from '../data.js'

const links = [
  ['work', 'Experience'],
  ['projects', 'Projects'],
  ['skills', 'Skills'],
  ['contact', 'Contact'],
]
const ids = links.map(([id]) => id)

const quietLink =
  'min-h-11 items-center px-3 text-sm font-medium no-underline transition-colors duration-(--dur-fast)'

export default function Nav() {
  const active = useActiveSection(ids)
  const [hireOpen, setHireOpen] = useState(false)

  return (
    <header className="sticky top-0 z-30 border-b border-rule bg-bg">
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <a
          href="#top"
          aria-label="Paramjeet Singh, top of page"
          className="inline-flex min-h-11 items-center font-serif text-xl tracking-[-.01em] no-underline"
        >
          paramjeet<span className="text-accent">.</span>dev
        </a>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex gap-1">
            {links.map(([id, label]) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={active === id ? 'true' : undefined}
                  className={`relative inline-flex ${quietLink} ${active === id ? 'text-ink' : 'text-muted hover:text-ink'}`}
                >
                  {label}
                  {/* One accent mark that slides to the active link */}
                  {active === id && (
                    <motion.span
                      layoutId="nav-mark"
                      aria-hidden="true"
                      className="absolute inset-x-3 bottom-1.5 h-0.5 bg-accent"
                      transition={change}
                    />
                  )}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1 sm:gap-2">
          <button
            type="button"
            aria-label="Switch colour theme"
            title="Switch colour theme"
            onClick={toggleTheme}
            className="grid size-11 cursor-pointer place-items-center rounded-sm text-muted transition-colors duration-(--dur-fast) hover:text-ink"
          >
            <Icon name="moon" className="only-light size-5" />
            <Icon name="sun" className="only-dark size-5" />
          </button>
          <a
            href={profile.resume}
            target="_blank"
            rel="noopener noreferrer"
            className={`hidden text-muted hover:text-ink sm:inline-flex ${quietLink}`}
          >
            Resume
          </a>
          <Button size="sm" arrow aria-haspopup="dialog" onClick={() => setHireOpen(true)}>
            Hire me
          </Button>
          <HireDialog open={hireOpen} onClose={() => setHireOpen(false)} />
        </div>
      </div>
    </header>
  )
}
