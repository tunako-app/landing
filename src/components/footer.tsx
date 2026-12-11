import { AppMark } from './app-mark'
import { GITHUB_ORG } from '../lib/apps'

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-12 sm:px-8 md:flex-row md:items-start md:justify-between">
        <div className="max-w-sm">
          <div className="flex items-center gap-3">
            <AppMark id="tunako" className="h-8 w-8" />
            <span className="text-lg font-bold tracking-tight">Tunako</span>
          </div>
          <p className="mt-3 text-sm text-muted-foreground">
            A planned suite of sixteen business apps, made by the team behind Invoicerr. Nothing to install yet.
          </p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-8 gap-y-2 text-sm">
          <a href="#apps" className="text-ink-2 hover:text-foreground hover:underline">Apps</a>
          <a href="#linked" className="text-ink-2 hover:text-foreground hover:underline">Linked</a>
          <a href="#status" className="text-ink-2 hover:text-foreground hover:underline">Status</a>
          <a href={GITHUB_ORG} className="text-ink-2 hover:text-foreground hover:underline">GitHub</a>
          <a href="https://invoicerr.app" className="text-ink-2 hover:text-foreground hover:underline">Invoicerr</a>
        </nav>
      </div>
      <div className="border-t border-border">
        <p className="mx-auto max-w-6xl px-5 py-5 text-[13px] text-muted-foreground sm:px-8">
          The Tunako name and logos are not licensed for reuse.
        </p>
      </div>
    </footer>
  )
}
