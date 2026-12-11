import { ArrowUpRight, Download, GitBranch, PencilRuler, Users } from 'lucide-react'
import { Reveal } from './reveal'
import { GithubIcon } from './github-icon'
import { apps, GITHUB_ORG, PLATFORM_NOTE, repoUrl } from '../lib/apps'
import { btnSecondary, linkText } from '../lib/ui'

const facts = [
  { icon: PencilRuler, title: 'Planned', text: 'We are drawing the apps and deciding what goes in each one. Nothing runs yet.' },
  { icon: Download, title: 'Nothing to install', text: 'There is no download and no sign-up. Nothing to install yet: the apps are planned.' },
  { icon: GitBranch, title: 'Public repositories', text: 'One repository per app, public on GitHub under tunako-app. You can follow the work there.' },
  { icon: Users, title: 'Built by the Invoicerr team', text: 'The people behind Invoicerr, the open-source invoicing app, are behind Tunako.' },
]

const repos = [...apps.map((a) => a.id), 'platform', 'brand', 'landing']

export function StatusSection() {
  return (
    <section id="status" aria-labelledby="status-title" className="border-t border-border bg-sunken/40">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-28">
        <Reveal>
          <h2 id="status-title" className="heading text-4xl leading-[1.1] sm:text-5xl">
            Status, honestly
          </h2>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-ink-2">
            Tunako is a plan with fifteen app repositories, not a product. Here is exactly where it stands.
          </p>
        </Reveal>
        <Reveal delay={0.05}>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2">
            {facts.map((f) => (
              <li key={f.title} className="flex gap-4 rounded-panel border border-border bg-card p-5 shadow-sheet">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-control bg-info text-info-foreground">
                  <f.icon size={20} strokeWidth={2} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="heading text-xl leading-6">{f.title}</h3>
                  <p className="mt-1 text-[15px] text-ink-2">{f.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.05}>
          <div className="mt-14 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h3 className="heading text-2xl">The repositories</h3>
              <p className="mt-1 text-[15px] text-ink-2">Fifteen apps, the shared platform, the brand and this page. All public.</p>
            </div>
            <a href={GITHUB_ORG} className={btnSecondary}>
              <GithubIcon className="h-[18px] w-[18px]" />
              tunako-app on GitHub
            </a>
          </div>
          <ul className="mt-6 grid grid-cols-2 gap-x-6 gap-y-1 rounded-panel border border-border bg-card p-3 sm:grid-cols-3 lg:grid-cols-4">
            {repos.map((id) => (
              <li key={id}>
                <a href={repoUrl(id)} className={`${linkText} inline-flex items-center gap-1 py-1.5 font-mono text-sm no-underline hover:underline`}>
                  tunako-app/{id}
                  <ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />
                </a>
                {id === 'platform' && <span className="block pb-1 text-[13px] text-muted-foreground">{PLATFORM_NOTE[0].toUpperCase() + PLATFORM_NOTE.slice(1)}</span>}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
