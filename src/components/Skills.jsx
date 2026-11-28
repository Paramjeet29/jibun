import { useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import SectionHead from './ui/SectionHead.jsx'
import { change, exit, spring } from '../motion.js'
import { skills } from '../data.js'

/* Chips settle in quickly when you switch category: feedback for the click, nothing more. */
const chipList = { show: { transition: { staggerChildren: 0.025 } } }
const chip = {
  hidden: { opacity: 0, y: 6 },
  show: { opacity: 1, y: 0, transition: change },
}

export default function Skills() {
  const [cat, setCat] = useState(0)
  const [picked, setPicked] = useState(null)
  const tabs = useRef([])
  const current = skills[cat]

  const selectCat = (i) => {
    setCat(i)
    setPicked(null)
  }

  // Arrow keys move between tabs (standard tablist behaviour)
  const onKeyDown = (e) => {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]
    if (!step) return
    e.preventDefault()
    const next = (cat + step + skills.length) % skills.length
    selectCat(next)
    tabs.current[next]?.focus()
  }

  const detail =
    picked == null
      ? { tag: 'Category', title: current.name, text: `${current.desc} Tap a skill to see where I’ve used it.` }
      : {
          tag: current.name,
          title: current.items[picked].name,
          text: current.items[picked].note ?? `Part of my ${current.name.toLowerCase()} toolkit.`,
        }

  return (
    <section id="skills" aria-labelledby="skills-title" className="section-y border-t border-rule">
      <div className="wrap">
        <SectionHead id="skills-title" index="03" label="Skills" title="Skills, and where I used them" />

        <div className="rail-grid">
          <div
            role="tablist"
            aria-label="Skill categories"
            aria-orientation="vertical"
            onKeyDown={onKeyDown}
            className="-mx-(--space-gutter) flex gap-1 overflow-x-auto px-(--space-gutter) lg:mx-0 lg:grid lg:content-start lg:overflow-visible lg:border-l lg:border-rule lg:px-0 lg:pl-5"
          >
            {skills.map((c, i) => {
              const selected = i === cat
              return (
                <button
                  key={c.name}
                  ref={(el) => (tabs.current[i] = el)}
                  type="button"
                  role="tab"
                  id={`tab-${i}`}
                  aria-selected={selected}
                  aria-controls="skills-panel"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => selectCat(i)}
                  className={`relative flex min-h-11 shrink-0 cursor-pointer items-baseline gap-3 px-3 py-2 text-left text-sm font-medium whitespace-nowrap transition-colors duration-(--dur-fast) lg:px-0 ${
                    selected ? 'text-ink' : 'text-muted hover:text-ink'
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="skill-mark"
                      aria-hidden="true"
                      className="absolute inset-x-3 bottom-0 h-0.5 bg-accent lg:inset-x-auto lg:top-1/2 lg:bottom-auto lg:-left-5 lg:h-6 lg:w-[3px] lg:-translate-x-px lg:-translate-y-1/2"
                      transition={spring}
                    />
                  )}
                  <span className={`font-mono text-xs ${selected ? 'text-accent' : ''}`}>
                    {String(c.items.length).padStart(2, '0')}
                  </span>
                  {c.name}
                </button>
              )
            })}
          </div>

          <div id="skills-panel" role="tabpanel" aria-labelledby={`tab-${cat}`} className="grid content-start gap-8">
            {/* Re-keyed by category so the chips settle in again */}
            <motion.div
              key={cat}
              role="group"
              aria-label={`${current.name} skills`}
              className="flex flex-wrap gap-2"
              initial="hidden"
              animate="show"
              variants={chipList}
            >
              {current.items.map((it, i) => {
                const pressed = picked === i
                return (
                  <motion.button
                    key={it.name}
                    type="button"
                    aria-pressed={pressed}
                    onClick={() => setPicked(i)}
                    variants={chip}
                    whileTap={{ scale: 0.97, transition: spring }}
                    transition={exit}
                    className={`min-h-11 cursor-pointer rounded-sm border px-4 font-medium transition-colors duration-(--dur-fast) ${
                      pressed ? 'border-ink bg-ink text-bg' : 'border-control text-ink hover:border-ink'
                    }`}
                  >
                    {it.name}
                  </motion.button>
                )
              })}
            </motion.div>

            <div aria-live="polite" className="min-h-32 border-t border-rule pt-6">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={`${detail.tag}-${detail.title}`}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0, transition: change }}
                  exit={{ opacity: 0, transition: exit }}
                >
                  <p className="text-sm text-accent">{detail.tag}</p>
                  <h3 className="mt-2 text-2xl leading-[1.1] tracking-[-.01em]">{detail.title}</h3>
                  <p className="mt-2 max-w-[60ch] text-muted">{detail.text}</p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
