import { useId, useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react'
import SectionHead from './ui/SectionHead.jsx'
import Icon from './ui/Icon.jsx'
import { change, exit, nudge, spring, variants, viewport } from '../motion.js'
import { useActiveSection } from '../hooks/index.js'
import { projects } from '../data.js'

const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
const entryId = (p) => `project-${slug(p.title)}`
const pad = (i) => String(i + 1).padStart(2, '0')

function DemoBox({ label, note, children }) {
  const id = useId()
  return (
    <div role="group" aria-labelledby={id} className="self-start rounded-(--radius) border border-rule bg-surface p-5">
      <div id={id} className="mb-4 flex justify-between gap-2 text-xs text-muted">
        <span className="font-semibold text-ink">{label}</span>
        <span>{note}</span>
      </div>
      {children}
    </div>
  )
}

/* ---------- Demo 1: build a rule, watch the JSON update ---------- */
const ruleOptions = {
  when: ['a form is shared', 'a field changes', 'a form is submitted'],
  cond: ['status is Approved', 'amount is above 10,000', 'any value'],
  then: ['notify the owner', 'assign a reviewer', 'archive the record'],
}
const ruleRows = [
  ['when', 'When'],
  ['cond', 'If'],
  ['then', 'Then'],
]
const snake = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '')

function TriggerDemo() {
  const id = useId()
  const [rule, setRule] = useState({
    when: ruleOptions.when[0],
    cond: ruleOptions.cond[0],
    then: ruleOptions.then[0],
  })
  const [edits, setEdits] = useState(0)
  const json = JSON.stringify(
    { trigger: snake(rule.when), condition: snake(rule.cond), action: snake(rule.then) },
    null,
    2,
  )

  return (
    <DemoBox label="Try a trigger" note="illustrative">
      {ruleRows.map(([key, label]) => (
        <div key={key} className="mb-2 grid grid-cols-[48px_1fr] items-center gap-2">
          <label htmlFor={`${id}-${key}`} className="text-sm font-semibold text-muted">
            {label}
          </label>
          <select
            id={`${id}-${key}`}
            value={rule[key]}
            onChange={(e) => {
              setRule((r) => ({ ...r, [key]: e.target.value }))
              setEdits((n) => n + 1)
            }}
          >
            {ruleOptions[key].map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </div>
      ))}
      <p aria-live="polite" className="mt-4">
        When <b className="font-semibold">{rule.when}</b>, and <b className="font-semibold">{rule.cond}</b>,{' '}
        <b className="font-semibold">{rule.then}</b>.
      </p>
      <div className="relative mt-4">
        <pre aria-label="Rule as JSON" className="inverse overflow-x-auto rounded-sm p-4 font-mono text-xs leading-[1.6]">
          {json}
        </pre>
        {/* An accent ring flashes on each edit. Opacity only, so nothing reflows. */}
        <motion.span
          key={edits}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-sm ring-2 ring-accent"
          initial={{ opacity: edits ? 1 : 0 }}
          animate={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        />
      </div>
    </DemoBox>
  )
}

/* ---------- Demo 2: before / after bars ---------- */
function BarsDemo() {
  const bars = [
    { label: 'Before', value: 100, before: true },
    { label: 'After', value: 65 },
  ]
  return (
    <DemoBox label="Workflow time per batch" note="before / after">
      <div className="grid gap-4">
        {bars.map((b, i) => (
          <div key={b.label} className="grid grid-cols-[56px_1fr_36px] items-center gap-3 text-sm">
            <span>{b.label}</span>
            <span className="relative block h-3 overflow-hidden rounded-sm bg-rule">
              <motion.span
                className={`absolute inset-y-0 left-0 origin-left ${b.before ? 'bg-muted' : 'bg-accent'}`}
                style={{ width: `${b.value}%` }}
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ ...viewport, amount: 0.8 }}
                transition={{ ...variants.rise.show.transition, delay: 0.2 + i * 0.12 }}
              />
            </span>
            <span className="text-right font-mono text-xs tabular-nums">{b.value}</span>
          </div>
        ))}
      </div>
      <p className="mt-4 text-sm text-muted">Indexed to 100. Shows the reported 35% reduction.</p>
    </DemoBox>
  )
}

/* ---------- Demo 3: case tracking steps ---------- */
const steps = [
  ['Grievance submitted', 'done'],
  ['Under review', 'done'],
  ['Action taken', 'current'],
  ['Resolved', 'pending'],
]
const pill = {
  done: 'border-ok text-ok',
  current: 'border-accent text-accent',
  pending: 'border-rule text-muted',
}

function StepsDemo() {
  return (
    <DemoBox label="Case tracking states" note="illustrative">
      <ol className="grid gap-2">
        {steps.map(([label, state], i) => (
          <li
            key={label}
            className="grid grid-cols-[24px_1fr_auto] items-center gap-3 rounded-sm border border-rule bg-bg px-3 py-2.5"
          >
            <span className="font-mono text-xs text-muted">{pad(i)}</span>
            {label}
            <span className={`rounded-sm border px-2 py-0.5 font-mono text-xs ${pill[state]}`}>{state}</span>
          </li>
        ))}
      </ol>
    </DemoBox>
  )
}

/* ---------- Demo 4: split a trip, see who pays whom (Hoku) ---------- */
const riders = ['Arjun', 'Meera', 'Kabir']
const tripCosts = [
  { item: 'Fuel', amount: 1800, paidBy: 'Arjun' },
  { item: 'Homestay', amount: 4200, paidBy: 'Meera' },
  { item: 'Dinner', amount: 1500, paidBy: 'Kabir' },
]
const inr = (n) => `₹${n.toLocaleString('en-IN')}`

/** Equal split, then the fewest payments: the biggest debtor pays the biggest creditor first. */
function settleUp(costs) {
  const share = costs.reduce((s, c) => s + c.amount, 0) / riders.length
  const bal = riders.map((name) => ({
    name,
    v: costs.filter((c) => c.paidBy === name).reduce((s, c) => s + c.amount, 0) - share,
  }))
  const owes = bal.filter((b) => b.v < 0).sort((a, b) => a.v - b.v)
  const gets = bal.filter((b) => b.v > 0).sort((a, b) => b.v - a.v)
  const out = []
  let i = 0
  let j = 0
  while (i < owes.length && j < gets.length) {
    const pay = Math.min(-owes[i].v, gets[j].v)
    out.push({ from: owes[i].name, to: gets[j].name, amount: Math.round(pay) })
    owes[i].v += pay
    gets[j].v -= pay
    if (owes[i].v > -0.5) i++
    if (gets[j].v < 0.5) j++
  }
  return { share, out }
}

function SplitDemo() {
  const id = useId()
  const [costs, setCosts] = useState(tripCosts)
  const { share, out } = settleUp(costs)

  return (
    <DemoBox label="Split a weekend ride" note="illustrative">
      {costs.map((c, k) => (
        <div key={c.item} className="mb-2 grid grid-cols-[1fr_64px_112px] items-center gap-2">
          <label htmlFor={`${id}-${k}`}>{c.item}</label>
          <span className="text-right font-mono text-xs tabular-nums">{inr(c.amount)}</span>
          <select
            id={`${id}-${k}`}
            aria-label={`${c.item} paid by`}
            value={c.paidBy}
            onChange={(e) => setCosts((all) => all.map((x, n) => (n === k ? { ...x, paidBy: e.target.value } : x)))}
          >
            {riders.map((r) => (
              <option key={r}>{r}</option>
            ))}
          </select>
        </div>
      ))}
      <p className="mt-4 text-sm text-muted">
        {inr(costs.reduce((s, c) => s + c.amount, 0))} total, {inr(share)} each. Pick who paid to see the settle-up.
      </p>
      <ul aria-live="polite" className="mt-3 grid gap-2">
        {out.map((t) => (
          <motion.li
            key={`${t.from}-${t.to}-${t.amount}`}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={change}
            className="flex items-center justify-between gap-2 rounded-sm border border-rule bg-bg px-3 py-2.5"
          >
            <span>
              <b className="font-semibold">{t.from}</b> pays <b className="font-semibold">{t.to}</b>
            </span>
            <span className="font-mono text-xs text-accent tabular-nums">{inr(t.amount)}</span>
          </motion.li>
        ))}
      </ul>
    </DemoBox>
  )
}

const demos = { trigger: TriggerDemo, bars: BarsDemo, steps: StepsDemo, split: SplitDemo }

/* ---------- One project: an entry in the list, not a card ---------- */
const arrowNudge = nudge(2, -2)

function Entry({ p, i }) {
  const Demo = demos[p.demo]
  const titleId = `${entryId(p)}-title`
  return (
    <motion.article
      id={entryId(p)}
      aria-labelledby={titleId}
      variants={variants.rise}
      initial="hidden"
      whileInView="show"
      viewport={viewport}
      className="grid scroll-mt-24 gap-8 border-t border-rule py-10 first:border-ink first:pt-8 md:py-14 xl:grid-cols-[minmax(0,1fr)_minmax(0,25rem)] xl:gap-12"
    >
      <div>
        <p className="flex items-baseline gap-3 text-sm text-muted">
          <span className="font-mono text-xs text-accent">{pad(i)}</span>
          {p.kicker}
        </p>
        <h3 id={titleId} className="mt-3 text-3xl leading-[1.02] tracking-[-.02em]">
          {p.title}
        </h3>
        <p className="mt-5 max-w-[52ch] text-muted">{p.text}</p>

        <p className="mt-8 flex items-baseline gap-4 border-t border-rule pt-5">
          <span className="font-serif text-3xl leading-none tracking-[-.02em] tabular-nums">{p.metric}</span>
          <span className="max-w-[20ch] text-sm leading-[1.35] text-muted">{p.metricText}</span>
        </p>

        <ul aria-label="Built with" className="mt-5 flex flex-wrap gap-x-4 gap-y-1 font-mono text-xs text-muted">
          {p.tags.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>

        {p.link ? (
          <motion.a
            href={p.link.href}
            target="_blank"
            rel="noopener noreferrer"
            initial="rest"
            whileHover="active"
            whileFocus="active"
            whileTap={{ scale: 0.98, transition: spring }}
            className="mt-6 inline-flex min-h-11 items-center gap-1.5 font-semibold underline decoration-accent decoration-2 underline-offset-[6px]"
          >
            {p.link.text}
            <span className="sr-only"> (opens in a new tab)</span>
            <motion.span variants={arrowNudge} className="inline-flex">
              <Icon name="arrowUpRight" />
            </motion.span>
          </motion.a>
        ) : null}
      </div>
      <Demo />
    </motion.article>
  )
}

/* ---------- The signature moment: a sticky index that tracks your reading ---------- */
const projectIds = projects.map(entryId)

function ProjectIndex({ progress }) {
  const active = useActiveSection(projectIds)
  const reduce = useReducedMotion()

  return (
    <nav aria-label="Project index" className="sticky top-24 hidden self-start lg:block">
      <div className="relative pl-5">
        {/* The rail, and how far down the list you've read. With reduced motion it stays a plain rule. */}
        <span aria-hidden="true" className="absolute inset-y-0 left-0 w-px bg-rule" />
        {!reduce && (
          <motion.span
            aria-hidden="true"
            style={{ scaleY: progress }}
            className="absolute inset-y-0 left-0 w-px origin-top bg-accent"
          />
        )}
        <ol className="grid gap-1">
          {projects.map((p, i) => {
            const on = active === entryId(p)
            return (
              <li key={p.title} className="relative">
                {on && (
                  <motion.span
                    layoutId="project-mark"
                    aria-hidden="true"
                    className="absolute top-1/2 -left-5 h-6 w-[3px] -translate-x-px -translate-y-1/2 bg-accent"
                    transition={spring}
                  />
                )}
                <motion.a
                  href={`#${entryId(p)}`}
                  aria-current={on ? 'true' : undefined}
                  whileHover={{ x: 3, transition: spring }}
                  whileFocus={{ x: 3, transition: spring }}
                  transition={exit}
                  className={`flex min-h-11 items-baseline gap-3 py-2 text-sm no-underline transition-colors duration-(--dur-fast) ${
                    on ? 'text-ink' : 'text-muted hover:text-ink'
                  }`}
                >
                  <span className={`font-mono text-xs ${on ? 'text-accent' : ''}`}>{pad(i)}</span>
                  <span className="font-medium">{p.title}</span>
                </motion.a>
              </li>
            )
          })}
        </ol>
      </div>
    </nav>
  )
}

export default function Projects() {
  const listRef = useRef(null)
  // 0 when the first entry reaches 40% down the screen, 1 when the last one's end reaches 70%
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 40%', 'end 70%'] })
  const clamped = useTransform(scrollYProgress, [0, 1], [0, 1], { clamp: true })
  const progress = useSpring(clamped, { stiffness: 200, damping: 40, restDelta: 0.001 })

  return (
    <section id="projects" aria-labelledby="projects-title" className="section-y border-t border-rule">
      <div className="wrap">
        <SectionHead id="projects-title" index="02" label="Projects" title="Tools people use all day" />
        <div className="rail-grid">
          <ProjectIndex progress={progress} />
          <div ref={listRef}>
            {projects.map((p, i) => (
              <Entry key={p.title} p={p} i={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
