import { education } from '../data.js'

/* One line of fact, so it sits as a ledger row rather than a full section with a big title. */
export default function Education() {
  return (
    <section id="education" aria-labelledby="education-title" className="border-t border-rule">
      <div className="wrap rail-grid items-baseline py-12 md:py-16">
        <h2 id="education-title" className="flex items-baseline gap-3 font-sans text-sm font-medium text-muted">
          <span className="font-mono text-xs text-accent">04</span>
          Education
        </h2>
        <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
          <div>
            <p className="font-serif text-2xl leading-[1.15] tracking-[-.01em]">{education.school}</p>
            <p className="mt-1 text-muted">{education.degree}</p>
          </div>
          <p className="font-mono text-xs text-muted">{education.years}</p>
        </div>
      </div>
    </section>
  )
}
