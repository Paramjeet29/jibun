# paramjeet.dev design system: "Proof"

The global source of truth for the portfolio's look. A page file in `pages/` overrides this one for
that page; there are none yet, because the site is a single page.

**How this was made.** The ui-ux-pro-max skill's generator (`search.py --design-system`) needs Python,
which this machine doesn't have. So this file was written by hand from the skill's own data rows,
not generated:

- `products.csv` #11 Portfolio/Personal: Motion-Driven + Minimalism & Swiss Style, storytelling pattern
- `ui-reasoning.csv` #11: scroll-triggered reveals, avoid "corporate templates + generic layouts"
- `styles.csv` #66 Editorial Grid / Magazine: asymmetric grid, editorial type, section dividers
- `typography.csv` #14 News Editorial (Newsreader + a sans), adapted to keep Instrument Sans
- `motion.csv` #4–#5 scroll reveal timing (300–600ms, 12–24px, 0.08s stagger)
- Dials as asked: variance 7, motion 6, density 3

The skill's stock portfolio palette (`colors.csv` #11, "monochrome + blue accent") was rejected on
purpose: it's what the site already had, and it's the default every template ships with.

## Direction

A frontend engineer who takes slow enterprise workflows and measures the improvement. The site
reads like a proofed spec sheet: paper, ink, and one proofreader's red for the marks that matter.
Confident and plain. The work and the numbers carry it, not decoration.

## Colour

| Token | Light | Dark | Use |
|---|---|---|---|
| `--bg` | `#F3F2EE` paper | `#131210` | page |
| `--surface` | `#FBFAF7` | `#1C1B18` | demo panels, dialog |
| `--ink` | `#161512` | `#EDEAE3` | text, primary buttons |
| `--muted` | `#5C5850` (6.3:1) | `#A39E93` (7.0:1) | secondary text |
| `--rule` | `#D9D6CE` | `#2E2C27` | decorative hairlines only |
| `--control` | `#8F8A80` (3.1:1) | `#6B675E` (3.1:1) | borders of inputs, outline buttons |
| `--accent` | `#C2311A` proof red (5.0:1) | `#FF6B4A` (6.7:1) | marks: highlights, active state, % signs, index numbers |
| `--inverse-*` | ink band | near-black band | the contact section |

Rules:
- The accent marks things. It never fills a button: a red button reads as "delete". Primary buttons are ink.
- Hairlines (`--rule`) are decoration. Anything you click or type into gets `--control` or stronger (3:1).
- Every text pair is 4.5:1 or better in both themes (checked; numbers above are against `--bg`).

## Type

| Role | Family | Notes |
|---|---|---|
| Headings, big numbers | Newsreader, 400 | optical sizing on; tight tracking at display sizes |
| Everything you read | Instrument Sans, 400/500/600 | body 16→18px, line-height 1.6 |
| Data only | IBM Plex Mono, 400 | dates, tags, figures inside demos |

Scale (fluid, 360px to 1440px): `xs` 12–13, `sm` 14–15, `base` 16–18, `lg` 18–21, `xl` 21–26,
`2xl` 26–34, `3xl` 32–52, `4xl` 40–76, `display` 60–156. Nothing below 12px.

## Layout

- One grid, `rail-grid`: a 220px label column, then the content. Section numbers and names, job
  dates and the project index live in the label column. On phones it stacks.
- The hero is asymmetric: name and pitch across 8 of 12 columns, the measured-results ledger in 4.
- Sections are divided by rules, not boxes. Only interactive demos and the dialog sit on a surface.
- The page ends on an inverse band (contact), so the close is unmistakable.
- Spacing: sections 72→128px apart (`section-y`), page gutter 16→32px.

## Motion (dial 6)

Tokens: `--dur-fast` 140ms (exits, colour), `--dur-base` 240ms, `--dur-slow` 520ms (entrances),
`--ease-out` cubic-bezier(.22,1,.36,1), spring 300/25, `--stagger` 70ms, `--reveal-y` 16px.
`src/motion.js` reads these at runtime.

- Hero entrance, once, under 1s: name lines rise out of a mask, then intro, then the ledger rows.
- Project entries reveal once at 30% visible.
- Signature: the sticky project index. A rail fills with reading progress (`useScroll` +
  `useTransform`) and an accent mark slides to the current project (`layoutId`). Reduced motion
  removes the fill and keeps a plain rule.
- Controls lift 2px on hover and keyboard focus with the spring, and settle faster than they rose.
- Transform and opacity only.

## Avoid

- Card grids and a bordered box around every section
- Floating "metric cards", drop shadows, glass, backdrop blur, glows, gradient text, grid backgrounds
- Uppercase letter-spaced labels; mono type for anything that isn't data
- Count-up numbers, scroll progress bars at the top, timelines that fill, a reveal on every element
- Hover effects on things you can't click
- Text glyphs or emoji as icons (one SVG set: `src/components/ui/Icon.jsx`)
- Adding more repeats of the same stat. Today each one appears in the hero ledger, in an Experience
  bullet and as a project metric (down from four places); trimming further is the owner's call.
- Italic "accent words" in headings, and adjectives like "beautiful" or "seamless" in copy
