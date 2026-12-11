import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Bell, Fingerprint, Link2, Paperclip, SquareCheck } from 'lucide-react'
import { AppMark } from './app-mark'
import { Reveal } from './reveal'
import { families } from '../lib/apps'

const principles = [
  {
    icon: Fingerprint,
    title: 'One account',
    text: 'Tunako ID is meant to be the single sign-in for every app, so a person is the same person everywhere.',
  },
  {
    icon: Bell,
    title: 'Shared events',
    text: 'Apps tell each other when something happens: a task can start from a message, and its due date can land in the calendar.',
  },
  {
    icon: Link2,
    title: 'Links, not copies',
    text: 'A mail attachment becomes a shared Drive link, and a file shared in a chat lives in Drive. One file, one place.',
  },
]

// The scene plays once, when it is half on screen: the attachment turns into a link, then the
// chat message turns into a task. Without JavaScript, or with reduced motion, the CSS shows the end state.
function useOnceVisible() {
  const ref = useRef<HTMLDivElement>(null)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const node = ref.current
    if (!node || seen) return
    if (typeof IntersectionObserver === 'undefined') {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setSeen(true)
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          // A short beat so the visitor sees the "before" first.
          window.setTimeout(() => setSeen(true), 700)
          io.disconnect()
        }
      },
      { threshold: 0.55 },
    )
    io.observe(node)
    return () => io.disconnect()
  }, [seen])
  return [ref, seen] as const
}

function Scene() {
  const [ref, linked] = useOnceVisible()
  const algue = families.algue.hex
  const sable = families.sable.hex
  return (
    <figure className="m-0">
      <div
        ref={ref}
        className={`linked-scene relative overflow-hidden rounded-panel border border-border bg-sunken p-4 sm:p-6 md:h-[680px] md:p-0 ${linked ? 'is-linked' : ''}`}
      >
        <div className="flex flex-col gap-6 md:block">
          {/* The mail */}
          <div className="relative rotate-[-1.8deg] rounded-[6px] border border-black/5 bg-paper p-5 text-paper-ink shadow-sheet md:absolute md:left-[4%] md:top-[5%] md:w-[72%]">
            <div className="flex items-center gap-2 border-b border-black/10 pb-3">
              <AppMark id="mail" className="h-6 w-6" />
              <span className="text-sm font-semibold">Tunako Mail</span>
            </div>
            <dl className="mt-3 space-y-0.5 text-[13px] text-paper-muted">
              <div className="flex gap-2">
                <dt className="w-14 shrink-0">To</dt>
                <dd className="text-paper-ink">Jonas</dd>
              </div>
              <div className="flex gap-2">
                <dt className="w-14 shrink-0">Subject</dt>
                <dd className="font-semibold text-paper-ink">The contract, for your signature</dd>
              </div>
            </dl>
            <p className="mt-4 text-[15px] leading-6">Hi Jonas, the contract is attached. Could you sign it this week?</p>
            <div className="mt-4 grid">
              {/* Before: a copy glued to the mail. */}
              <div className="chip-copy col-start-1 row-start-1 flex items-center gap-2 self-start justify-self-start rounded-[8px] border border-dashed border-black/35 bg-white px-3 py-2 text-sm">
                <Paperclip size={16} strokeWidth={2} aria-hidden="true" />
                <span className="font-medium">contract.pdf</span>
                <span className="text-[13px] text-paper-muted">a copy</span>
              </div>
              {/* After: one shared link. */}
              <div className="chip-link col-start-1 row-start-1 flex items-center gap-2 self-start justify-self-start rounded-[8px] border border-black/10 bg-white py-2 pl-2 pr-3 text-sm shadow-sm">
                <span aria-hidden="true" className="inline-flex h-7 w-7 items-center justify-center rounded-[7px]" style={{ backgroundColor: algue }}>
                  <AppMark id="drive" variant="glyph" className="h-5 w-5" />
                </span>
                <span className="font-medium">contract.pdf</span>
                <span className="inline-flex items-center gap-1 text-[13px] text-paper-muted">
                  <Link2 size={14} strokeWidth={2} aria-hidden="true" />
                  shared link in Tunako Drive
                </span>
              </div>
            </div>
          </div>

          {/* The chat and the task it turns into */}
          <div className="relative rotate-[1.4deg] rounded-[6px] border border-black/5 bg-paper p-5 text-paper-ink shadow-sheet md:absolute md:bottom-[4%] md:right-[4%] md:w-[68%]">
            <div className="flex items-center gap-2 border-b border-black/10 pb-3">
              <AppMark id="chat" className="h-6 w-6" />
              <span className="text-sm font-semibold">Tunako Chat</span>
            </div>
            <div className="mt-3 flex items-start gap-2.5">
              <span aria-hidden="true" className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-black/10 text-[13px] font-semibold">M</span>
              <p className="rounded-[10px] rounded-tl-[3px] bg-black/[0.06] px-3 py-2 text-[15px] leading-6">
                Can someone send Jonas the revised quote by Friday?
              </p>
            </div>
            <div className="mt-3 flex items-center gap-2 text-paper-muted">
              <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
              <span className="font-hand text-xl leading-5 text-paper-ink">becomes a task</span>
            </div>
            <div className="task-card mt-2 flex items-start gap-3 rounded-[8px] border border-black/10 bg-white p-3 shadow-sm">
              <span aria-hidden="true" className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[7px]" style={{ backgroundColor: sable }}>
                <AppMark id="tasks" variant="glyph" className="h-5 w-5" />
              </span>
              <div className="text-sm">
                <p className="flex items-center gap-1.5 font-semibold">
                  <SquareCheck size={16} strokeWidth={2} aria-hidden="true" />
                  Send Jonas the revised quote
                </p>
                <p className="mt-0.5 text-[13px] text-paper-muted">Due Friday, from a chat message, in Tunako Tasks</p>
              </div>
            </div>
          </div>
        </div>

        {/* The sticky note */}
        <div aria-hidden="true" className="font-hand mt-6 w-44 rotate-[3deg] bg-sticky p-4 text-[23px] leading-6 text-paper-ink shadow-sheet md:absolute md:right-[3%] md:top-[4%] md:mt-0 md:w-[26%]">
          same file, one place. no copies to chase.
        </div>
      </div>
      <figcaption className="mt-3 text-[13px] text-muted-foreground">
        Illustration of the planned behaviour, not a screenshot: nothing here runs yet.
      </figcaption>
    </figure>
  )
}

export function LinkedSection() {
  return (
    <section id="linked" aria-labelledby="linked-title" className="border-t border-border">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 sm:px-8 md:py-28 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <Reveal>
          <h2 id="linked-title" className="heading text-4xl leading-[1.1] sm:text-5xl">
            Linked, not copied
          </h2>
          <p className="mt-4 text-lg leading-8 text-ink-2">
            Most suites keep a copy of everything in every app. Tunako is designed the other way round: an app points at the thing
            instead of duplicating it. When Tunako Mail and Tunako Drive are both there, a mail attachment becomes a shared Drive
            link.
          </p>
          <ul className="mt-8 space-y-5">
            {principles.map((p) => (
              <li key={p.title} className="flex gap-4">
                <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-control border border-border bg-card text-foreground">
                  <p.icon size={20} strokeWidth={2} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-[15px] font-semibold">{p.title}</h3>
                  <p className="mt-0.5 text-[15px] text-ink-2">{p.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.1}>
          <Scene />
        </Reveal>
      </div>
    </section>
  )
}
