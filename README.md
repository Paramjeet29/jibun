# paramjeet.dev

Personal portfolio built with **React 19**, **Vite**, **Tailwind CSS v4** and **Motion** (formerly Framer Motion).

## Run it

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in dist/
npm run preview   # serve the production build
```

## Where things live

```
design-system/paramjeet-dev/
  MASTER.md               the design direction ("Proof"): palette, type, layout, motion, what to avoid
  tokens.css              every raw value: colours (light, dark, inverse), type scale, space, radius, motion
  tokens.json             the same tokens in W3C design-token format, for design tools
src/
  data.js                 all page copy: profile, stats, jobs, projects, skills (edit text here)
  index.css               maps the tokens onto Tailwind utilities, plus layout utilities
  motion.js               shared variants, springs and transitions, read from the motion tokens
  hooks/index.js          useActiveSection, toggleTheme
  components/
    Nav.jsx               sticky nav, sliding active mark, theme toggle
    Hero.jsx              name, intro, measured-results ledger, stack line
    Experience.jsx        one ledger row per job
    Projects.jsx          sticky project index with reading progress, entries, four interactive demos
    Skills.jsx            skill categories as tabs, with where each skill was used
    Education.jsx
    Contact.jsx           inverse band, copy-to-clipboard buttons, animated underline
    HireDialog.jsx        the Hire me form
    ui/                   Button, Icon (the one icon set), SectionHead, Rich
```

## Motion

Motion guides the eye to three places and stays out of the way elsewhere. Every timing comes from
`src/motion.js`, which reads `--dur-*`, `--ease-*`, `--spring-*`, `--stagger` and `--reveal-y`
from `tokens.css`, so CSS transitions and Motion animations share one set of numbers. Only
transform and opacity are animated, so nothing shifts the layout.

| Where | What | Tool |
|---|---|---|
| Hero, on load | name rises out of a mask line by line, then the intro; the results ledger follows. Under 1s, once | variants + `staggerChildren` |
| Project index (signature) | a rail fills as you read the projects; an accent mark slides to the current one | `useScroll` + `useTransform`, `layoutId` |
| Project entries | rise and fade in once, at 30% visible | `whileInView`, `viewport={{ once: true, amount: 0.3 }}` |
| Buttons and links | lift on hover and keyboard focus, settle on press; arrows nudge | `whileHover` / `whileFocus` / `whileTap`, spring 300/25, faster exit |
| Small feedback | nav and skill marks slide, chips settle, copy turns to a tick, rule JSON flashes | `layoutId`, `AnimatePresence` |

Reduced motion: `<MotionConfig reducedMotion="user">` skips transforms (fades remain), the project
rail's progress fill is replaced by a plain rule (`useReducedMotion`), and a
`prefers-reduced-motion` block in `index.css` turns off CSS transitions.

## Type and spacing

Three families: Newsreader (serif) for headings and big numbers, Instrument Sans for everything you
read, IBM Plex Mono only for data (dates, tags, figures in demos). Sizes come from one fluid scale in
`tokens.css` (`text-xs` to `text-4xl`, plus `text-display` for the name). Each grows from a 360px
phone to a 1440px screen, then stops; nothing is smaller than 12px. Sections share one rhythm
(`section-y`) and one grid (`rail-grid`: a 220px label column, then the content).

## Theming

Colours are CSS variables in `tokens.css` (`--bg`, `--ink`, `--muted`, `--accent`, ...), exposed to
Tailwind as `bg-bg`, `text-ink`, `text-accent`, etc. Dark mode follows the OS, and the nav toggle
overrides it (saved in `localStorage`). The `inverse` utility (the contact band) remaps the same
variables, so `text-muted` or `border-rule` inside it just work.

## Hire me form (email)

The **Hire me** button opens a form (`src/components/HireDialog.jsx`) that posts to
`api/contact.js`, a Vercel serverless function that emails the message to you through
[Resend](https://resend.com). The API key stays on the server; replying to the email answers the
person who wrote.

One-time setup:

1. Sign up at resend.com with the inbox you want messages in, then create an API key.
2. In Vercel → this project → Settings → Environment Variables, add:
   - `RESEND_API_KEY` = the key from step 1
   - `CONTACT_TO` = your inbox (the address you signed up to Resend with)
   - `CONTACT_FROM` (optional) = e.g. `Portfolio <hello@your-domain.dev>` after you verify a domain
     in Resend. Without it, mail comes from `onboarding@resend.dev`, which can only deliver to your
     own Resend address, and that's all this form needs.
3. Redeploy.

`npm run dev` (Vite) doesn't run `/api`, so the form shows an error locally. To try it end to end,
run `npx vercel dev`, which serves the site and the function together using your env vars.

### Spam and rate limits

`api/_ratelimit.js` limits the form to **3 messages per visitor per 10 minutes**, **10 per visitor
per day** and **50 for the whole site per day** (under Resend's free 100/day, so a flood can't use
up the quota). A visitor over a limit gets "please try again later" and nothing is emailed. There's
also a hidden honeypot field that quietly drops bot submissions.

Without extra setup the counts live in the function's memory, which is best-effort: Vercel can run
several copies of the function and restarts them. To make the limits reliable, add Upstash Redis
(free tier):

1. Vercel → this project → **Storage** (or Marketplace) → add **Upstash for Redis**, and connect it
   to the project. It adds `KV_REST_API_URL` and `KV_REST_API_TOKEN` for you. (Or create a database
   at upstash.com and add `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` yourself.)
2. Redeploy. If Upstash is ever unreachable, the form falls back to the in-memory limits.

The numbers are in `RULES` at the top of `api/_ratelimit.js`.
