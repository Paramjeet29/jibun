import SectionHead from './ui/SectionHead.jsx'
import Rich from './ui/Rich.jsx'
import { jobs } from '../data.js'

/* Each job is a ledger row: when and where in the label column, the work beside it.
   No motion here on purpose; the eye should read, not watch. */
export default function Experience() {
  return (
    <section id="work" aria-labelledby="work-title" className="section-y">
      <div className="wrap">
        <SectionHead id="work-title" index="01" label="Experience" title="Where I've shipped" />

        {jobs.map((job) => (
          <article key={job.company} className="rail-grid border-t border-rule py-10 first-of-type:border-ink md:py-12">
            <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm lg:block">
              <p className={`font-mono text-xs leading-[1.9] ${job.current ? 'text-accent' : 'text-ink'}`}>{job.when}</p>
              <p className="text-muted">{job.where}</p>
            </div>

            <div>
              <h3 className="text-2xl leading-[1.1] tracking-[-.01em]">{job.company}</h3>
              <p className="mt-1 text-lg text-muted">{job.role}</p>
              <ul className="mt-6 grid max-w-[68ch] gap-3">
                {job.points.map((p) => (
                  <li key={p} className="relative pl-6">
                    <span aria-hidden="true" className="absolute top-[.8em] left-0 h-px w-3 bg-muted" />
                    <Rich text={p} />
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
