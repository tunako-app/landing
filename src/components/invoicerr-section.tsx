import { ArrowUpRight } from 'lucide-react'
import { Reveal } from './reveal'
import { asset } from '../lib/apps'
import { linkText } from '../lib/ui'

// Invoicerr stays its own brand: its own logo, its own colour (lagune), never repainted.
export function InvoicerrSection() {
  return (
    <section aria-labelledby="sister-title" className="border-t border-border">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
        <Reveal>
          <div className="relative grid items-center gap-6 overflow-hidden rounded-panel border border-border bg-card p-6 shadow-sheet sm:grid-cols-[auto_1fr] sm:gap-10 sm:p-8">
            {/* The logo sits on paper in both themes: its ink is dark and must not be recoloured. */}
            <div className="flex items-center justify-center rounded-[8px] bg-paper px-8 py-6">
              <img src={asset('logos/invoicerr-full.svg')} alt="Invoicerr" width="233" height="58" className="h-12 w-auto" />
            </div>
            <div>
              <h2 id="sister-title" className="heading text-3xl leading-9">
                Invoicerr, the sister product
              </h2>
              <p className="mt-2 max-w-xl text-[15px] leading-6 text-ink-2">
                Open-source invoicing, available today:{' '}
                <a href="https://invoicerr.app" className={`${linkText} font-semibold`}>
                  invoicerr.app
                </a>
                . It keeps its own name and its own look; Tunako comes from the same team.
              </p>
              <a href="https://invoicerr.app" className={`${linkText} mt-3 inline-flex items-center gap-1 text-[15px] font-medium`}>
                Visit invoicerr.app
                <ArrowUpRight size={16} strokeWidth={2} aria-hidden="true" />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
