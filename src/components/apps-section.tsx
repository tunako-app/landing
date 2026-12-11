import { ArrowUpRight, PencilRuler } from 'lucide-react'
import { AppMark } from './app-mark'
import { Reveal } from './reveal'
import { appsOfFamily, families, familyOrder, repoUrl, type FamilyId, type TunakoApp } from '../lib/apps'
import { linkText } from '../lib/ui'

const familyBlurb: Record<FamilyId, string> = {
  corail: 'Where people talk to each other, and to an assistant.',
  algue: 'Where work gets written down and kept.',
  sable: 'Where work gets planned and followed.',
  anemone: 'Where the company itself is run.',
}

function AppCard({ app }: { app: TunakoApp }) {
  const accent = families[app.family].hex
  return (
    <article
      id={`app-${app.id}`}
      className="mk-host group relative flex h-full flex-col rounded-panel border border-border bg-card p-5 shadow-sheet transition-shadow hover:shadow-pop focus-within:shadow-pop"
    >
      {/* The card's accent: a short cut in the app colour. */}
      <span aria-hidden="true" className="absolute left-5 top-0 h-1 w-10 rounded-b-[3px]" style={{ backgroundColor: accent }} />
      <div className="flex items-start justify-between gap-3">
        <AppMark id={app.id} className="h-14 w-14 shrink-0" title={`${app.name} logo`} />
        <p className="font-hand mt-1 max-w-[11.5rem] -rotate-2 text-right text-[21px] leading-[1.15] text-ink-2">{app.mark}</p>
      </div>
      <h4 className="heading mt-4 text-2xl leading-7">{app.name}</h4>
      <p className="mt-1 text-[15px] text-foreground">{app.line}</p>
      <p className="mt-2 text-sm text-muted-foreground">
        <span className="font-semibold text-ink-2">Replaces</span> {app.replaces}
      </p>
      <p className="mt-4 text-[13px] font-semibold uppercase tracking-wide text-muted-foreground">Planned scope</p>
      <ul className="mt-1.5 space-y-1.5 text-sm text-ink-2">
        {app.scope.map((s) => (
          <li key={s} className="flex gap-2">
            <span aria-hidden="true" className="mt-[9px] h-1 w-2.5 shrink-0 rounded-full" style={{ backgroundColor: accent }} />
            <span>{s}</span>
          </li>
        ))}
      </ul>
      <div className="mt-auto flex items-center justify-between gap-3 pt-5 text-sm">
        <a href={repoUrl(app.id)} className={`${linkText} inline-flex items-center gap-1 font-medium`} aria-label={`Repository of ${app.name}`}>
          Repository
          <ArrowUpRight size={16} strokeWidth={2} aria-hidden="true" />
        </a>
        <span className="inline-flex items-center gap-1.5 text-[13px] text-muted-foreground">
          <PencilRuler size={14} strokeWidth={2} aria-hidden="true" />
          Planned
        </span>
      </div>
    </article>
  )
}

export function AppsSection() {
  return (
    <section id="apps" aria-labelledby="apps-title" className="border-t border-border bg-sunken/40">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-28">
        <Reveal>
          <h2 id="apps-title" className="heading text-4xl leading-[1.1] sm:text-5xl">
            Fifteen apps, four families
          </h2>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-ink-2">
            Each app is named for what it does and is planned to stand in for tools you pay for today. Every mark is the same plane,
            cut the same way: one piece, in the family colour, moves to say what the app does. Hover or focus a card to see it move.
          </p>
        </Reveal>
        <div className="mt-14 space-y-16">
          {familyOrder.map((f) => (
            <Reveal key={f}>
              <div role="group" aria-labelledby={`family-${f}`}>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                  <h3
                    id={`family-${f}`}
                    className="inline-flex items-center rounded-full px-4 py-1 text-[15px] font-bold text-encre"
                    style={{ backgroundColor: families[f].hex, color: '#0f1f2a' }}
                  >
                    {families[f].label}
                  </h3>
                  <p className="text-[15px] text-ink-2">{familyBlurb[f]}</p>
                </div>
                <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                  {appsOfFamily(f).map((app) => (
                    <AppCard key={app.id} app={app} />
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
