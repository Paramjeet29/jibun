import { motion } from 'motion/react'
import Button from './ui/Button.jsx'
import { variants } from '../motion.js'
import { profile, stack, stats } from '../data.js'

/* The one entrance on load. The name rises out of a mask line by line, then the rest
   follows; the results ledger runs its own short stagger. All of it ends under a second. */
export default function Hero() {
  return (
    <div id="hero" className="pt-12 md:pt-20">
      <div className="wrap grid gap-14 pb-16 md:pb-24 lg:grid-cols-12 lg:gap-10">
        <motion.div variants={variants.heroGroup} initial="hidden" animate="show" className="lg:col-span-8">
          <motion.p variants={variants.rise} className="flex items-center gap-2 text-sm text-muted">
            <span aria-hidden="true" className="size-2 rounded-full bg-ok" />
            {profile.status}
          </motion.p>

          <h1 className="mt-6 text-display leading-[.9] tracking-[-.035em]">
            {/* Padding keeps the ascenders and descenders (P, j, g) inside the mask. */}
            <span className="-my-[.12em] block overflow-hidden py-[.12em]">
              <motion.span variants={variants.heroLine} className="block">
                {profile.firstName}
              </motion.span>
            </span>{' '}
            <span className="-my-[.12em] block overflow-hidden py-[.12em]">
              <motion.span variants={variants.heroLine} className="block">
                {profile.lastName}
              </motion.span>
            </span>
          </h1>

          <motion.p variants={variants.rise} className="mt-8 max-w-[30ch] text-xl leading-[1.3] font-medium">
            I build React and Next.js interfaces for enterprise forms and workflows.
          </motion.p>

          <motion.p variants={variants.rise} className="mt-4 max-w-[50ch] text-lg text-muted">
            Frontend engineer with <strong className="font-semibold text-ink">2.5+ years</strong> shipping enterprise
            apps for <strong className="font-semibold text-ink">10,000+ users</strong>. I turn slow, clunky workflows
            into fast, clear interfaces, and I measure the difference.
          </motion.p>

          <motion.div variants={variants.rise} className="mt-10 flex flex-wrap gap-3">
            <Button href="#projects" arrow>
              See my work
            </Button>
            <Button href="#contact" variant="quiet">
              Say hello
            </Button>
          </motion.div>
        </motion.div>

        {/* The measured results, set like a ledger: a heavy rule, then one line per number. */}
        <div className="self-end lg:col-span-4">
          <h2 id="results" className="border-t-2 border-ink pt-3 font-sans text-sm font-semibold">
            Measured results
          </h2>
          <motion.ul
            aria-labelledby="results"
            variants={variants.ledger}
            initial="hidden"
            animate="show"
          >
            {stats.map((s) => (
              <motion.li
                key={s.text}
                variants={variants.rise}
                className="grid grid-cols-[5.5rem_1fr] items-baseline gap-4 border-b border-rule py-4 sm:grid-cols-[6.5rem_1fr]"
              >
                <span className="font-serif text-3xl leading-none tracking-[-.02em] tabular-nums">
                  {s.value}
                  <span className="text-accent">{s.suffix}</span>
                </span>
                <span className="text-sm leading-[1.45] text-muted">{s.text}</span>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </div>

      {/* The stack, as one quiet line under a rule */}
      <div className="border-y border-rule">
        <div className="wrap rail-grid items-baseline py-5">
          <p className="text-sm font-medium text-muted">Stack</p>
          <ul aria-label="Stack" className="flex flex-wrap gap-x-6 gap-y-2 text-base font-medium">
            {stack.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
