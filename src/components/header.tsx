import { GithubIcon } from './github-icon'
import { ThemeToggle } from './theme-toggle'
import { GITHUB_ORG, asset } from '../lib/apps'

const nav = [
  { href: '#apps', label: 'Apps' },
  { href: '#linked', label: 'Linked' },
  { href: '#status', label: 'Status' },
]

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-1 px-5 py-2.5 sm:px-8">
        <a href="#top" aria-label="Tunako, back to the top" className="shrink-0 rounded-control">
          <img src={asset('logos/tunako-full.svg')} alt="Tunako" width="148" height="37" className="h-8 w-auto dark:hidden" />
          <img src={asset('logos/tunako-full-dark.svg')} alt="Tunako" width="148" height="37" className="hidden h-8 w-auto dark:block" />
        </a>
        <nav aria-label="Sections" className="order-3 -mx-2 flex w-full gap-1 sm:order-none sm:mx-0 sm:w-auto sm:flex-1">
          {nav.map((n) => (
            <a key={n.href} href={n.href} className="rounded-control px-3 py-2 text-[15px] font-medium text-ink-2 transition-colors hover:bg-sunken hover:text-foreground">
              {n.label}
            </a>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-1 sm:ml-0">
          <a href={GITHUB_ORG} aria-label="Tunako on GitHub" className="inline-flex h-10 w-10 items-center justify-center rounded-control text-ink-2 transition-colors hover:bg-sunken hover:text-foreground">
            <GithubIcon className="h-5 w-5" />
          </a>
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}
