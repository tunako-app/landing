import { motion, useReducedMotion } from 'motion/react'
import { ArrowDown, PencilRuler } from 'lucide-react'
import { AppMark } from './app-mark'
import { GithubIcon } from './github-icon'
import { apps, appsOfFamily, familyOrder, families, GITHUB_ORG, type TunakoApp } from '../lib/apps'
import { btnPrimary, btnSecondary } from '../lib/ui'
import { ANG } from '../lib/geometry'

const COLS = 3
const OPEN_AT = 0.9 // seconds: when the plane starts to open
const ease = [0.22, 1, 0.36, 1] as const

// Radius of a tile's four corners while the grid is still one plane: only the plane's own outer
// corners are round, every inner corner is square (it is a cut, not a corner yet).
function planeRadius(index: number, total: number) {
  const r = Math.floor(index / COLS)
  const c = index % COLS
  const rows = total / COLS
  const outer = '74%'
  const tl = r === 0 && c === 0 ? outer : '0%'
  const tr = r === 0 && c === COLS - 1 ? outer : '0%'
  const br = r === rows - 1 && c === COLS - 1 ? outer : '0%'
  const bl = r === rows - 1 && c === 0 ? outer : '0%'
  return `${tl} ${tr} ${br} ${bl}`
}

function Tile({ app, index, animated }: { app: TunakoApp; index: number; animated: boolean }) {
  const open = '22.3% 22.3% 22.3% 22.3%'
  const isCoral = index === COLS - 1 // top-right of the plane: the Tunako mark's coral piece
  const planeColour = isCoral ? families.corail.hex : 'var(--encre)'
  const stagger = index * 0.045
  return (
    <motion.a
      href={`#app-${app.id}`}
      aria-label={`${app.name}: ${app.line}`}
      title={app.name}
      className="mk-host group relative block aspect-square overflow-hidden"
      style={{ backgroundColor: families[app.family].hex }}
      initial={animated ? { borderRadius: planeRadius(index, apps.length) } : false}
      animate={{ borderRadius: open }}
      transition={{ duration: 0.9, delay: OPEN_AT, ease }}
      whileHover={animated ? { y: -3 } : undefined}
    >
      {/* The plane's own colour, until the cut opens and the family colours come in. */}
      <motion.span
        aria-hidden="true"
        className="absolute inset-0"
        style={{ backgroundColor: planeColour }}
        initial={animated ? { opacity: 1 } : false}
        animate={{ opacity: 0 }}
        transition={{ duration: 0.55, delay: OPEN_AT + 0.35 + stagger, ease: 'easeOut' }}
      />
      <motion.span
        aria-hidden="true"
        className="absolute inset-0 flex items-center justify-center"
        style={{ rotate: `${-ANG}deg` }}
        initial={animated ? { opacity: 0, scale: 0.6 } : false}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: OPEN_AT + 0.55 + stagger, ease }}
      >
        <AppMark id={app.id} variant="glyph" className="h-full w-full" />
      </motion.span>
    </motion.a>
  )
}

function Signature() {
  const reduced = useReducedMotion() ?? false
  const animated = !reduced
  return (
    <div className="relative mx-auto w-full max-w-[470px]">
      <div className="relative aspect-[100/106]" style={{ containerType: 'inline-size' }}>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="origin-center" style={{ rotate: `${ANG}deg` }}>
            <motion.div
              className="grid w-[55cqw] grid-cols-3"
              initial={animated ? { gap: '0cqw', scale: 0.92, opacity: 0 } : false}
              animate={{ gap: '3cqw', scale: 1, opacity: 1 }}
              transition={{
                gap: { duration: 0.95, delay: OPEN_AT, ease },
                scale: { duration: 0.8, ease },
                opacity: { duration: 0.5 },
              }}
              style={{ gap: '3cqw' }}
            >
              {familyOrder.flatMap((f) => appsOfFamily(f)).map((app, i) => (
                <Tile key={app.id} app={app} index={i} animated={animated} />
              ))}
            </motion.div>
          </div>
        </div>
      </div>
      <p aria-hidden="true" className="font-hand absolute -left-1 bottom-6 hidden -rotate-6 text-[22px] leading-6 text-ink-2 sm:block md:-left-6">
        one plane,
        <br />
        two cuts
        <svg viewBox="0 0 60 40" className="mt-1 h-8 w-12 text-ink-2" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <path d="M4 6c14 0 30 6 40 24" />
          <path d="M36 28l8 3 1-9" />
        </svg>
      </p>
      <ul aria-label="Families" className="mt-2 flex flex-wrap justify-center gap-x-4 gap-y-1.5 text-[13px] text-ink-2">
        {familyOrder.map((f) => (
          <li key={f} className="flex items-center gap-1.5">
            <span aria-hidden="true" className="h-2.5 w-2.5 rounded-[3px]" style={{ backgroundColor: families[f].hex }} />
            {families[f].label}
          </li>
        ))}
      </ul>
    </div>
  )
}

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      {/* The two faults of the plane, drawn as hairlines behind the page. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute left-[-20%] top-[38%] h-px w-[140%] origin-center bg-border" style={{ rotate: `${ANG}deg` }} />
        <div className="absolute left-[62%] top-[-40%] h-[180%] w-px origin-center bg-border" style={{ rotate: `${ANG}deg` }} />
      </div>
      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 pb-16 pt-10 sm:px-8 md:grid-cols-[1.1fr_0.9fr] md:gap-8 md:pb-24 md:pt-16">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-[13px] font-medium text-ink-2">
            <PencilRuler size={14} strokeWidth={2} aria-hidden="true" />
            Planned, by the team behind Invoicerr
          </p>
          <h1 className="heading mt-5 text-[2.6rem] leading-[1.04] sm:text-6xl lg:text-[4.25rem]">
            Every tool a company runs on, cut from one piece.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-ink-2">
            Tunako is a planned suite of fifteen business apps: chat, mail, documents, files, notes, tasks and the rest of the
            office. One account, one look, and links between the apps instead of copies.
          </p>
          <p className="mt-3 max-w-xl text-[15px] font-semibold">Nothing to install yet: the apps are planned.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#apps" className={btnPrimary}>
              See the fifteen apps
              <ArrowDown size={18} strokeWidth={2} aria-hidden="true" />
            </a>
            <a href={GITHUB_ORG} className={btnSecondary}>
              <GithubIcon className="h-[18px] w-[18px]" />
              Follow on GitHub
            </a>
          </div>
        </div>
        <Signature />
      </div>
    </section>
  )
}
