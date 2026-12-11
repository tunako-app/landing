import { useId } from 'react'
import { ANG, APP_PIECES, INK, PLANE, TUNAKO_PIECES, markViewBox, screen, type Piece } from '../lib/geometry'
import { appById, families } from '../lib/apps'

// The app marks and icons, drawn inline from the same geometry as the SVG files of the brand
// repository (same clip rects, same rotation, same colours), so the accent piece can move. At rest
// the piece sits exactly where the file puts it. Inside an element with the `mk-host` class, a hover
// or a focus slides it a little further along its fault (see index.css); a piece that does not
// slide (AI's spark, the vault's door) swells instead.

interface Props {
  /** An app id, or "tunako" for the suite's own mark. */
  id: string
  /** "mark" is the sign on the page ground; "icon" the sign on its own tile in the app colour; "glyph"
   *  the icon's ink sign alone, for a tile the caller draws itself (the hero's). */
  variant?: 'mark' | 'icon' | 'glyph'
  className?: string
  title?: string
}

const HOVER_EXTRA = 15

function Plane({ uid, pieces, ink, accent }: { uid: string; pieces: Piece[]; ink: string; accent: string }) {
  return (
    <>
      <defs>
        {pieces.map((p, i) => (
          <clipPath key={i} id={`${uid}-${i}`} transform={`translate(256 256) rotate(${ANG})`}>
            {p.rects.map(([u0, u1, v0, v1], j) => (
              <rect key={j} x={u0} y={v0} width={u1 - u0} height={v1 - v0} />
            ))}
          </clipPath>
        ))}
      </defs>
      {pieces.map((p, i) => {
        const [sx, sy] = screen(p.slide[0], p.slide[1])
        const moves = p.slide[0] !== 0 || p.slide[1] !== 0
        const body = <path d={PLANE} fill={p.accent ? accent : ink} clipPath={`url(#${uid}-${i})`} />
        if (!p.accent) return <g key={i}>{body}</g>
        // Unit vector of the slide, for the extra travel on hover.
        const len = Math.hypot(sx, sy) || 1
        const style = {
          '--rx': `${sx.toFixed(3)}px`,
          '--ry': `${sy.toFixed(3)}px`,
          '--hx': `${(sx + (sx / len) * HOVER_EXTRA).toFixed(3)}px`,
          '--hy': `${(sy + (sy / len) * HOVER_EXTRA).toFixed(3)}px`,
          '--hs': moves ? 1 : 1.16,
        } as React.CSSProperties
        return (
          <g key={i} className="mk-accent" style={style}>
            {body}
          </g>
        )
      })}
    </>
  )
}

export function AppMark({ id, variant = 'mark', className, title }: Props) {
  const uid = useId().replace(/:/g, '')
  const isSuite = id === 'tunako'
  const pieces = isSuite ? TUNAKO_PIECES : APP_PIECES[id]
  const accent = isSuite ? families.corail.hex : families[appById(id)!.family].hex
  const aria = title ? { role: 'img', 'aria-label': title } : { 'aria-hidden': true as const }

  if (variant === 'glyph') {
    return (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" fill="none" className={className} style={{ overflow: 'visible' }} {...aria}>
        <g transform="translate(37.5421 66.9855) scale(0.8236)">
          <Plane uid={uid} pieces={pieces} ink={INK} accent={INK} />
        </g>
      </svg>
    )
  }
  if (variant === 'icon') {
    return (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" fill="none" className={className} {...aria}>
        <rect width="512" height="512" rx="114.176" fill={accent} />
        <g transform="translate(37.5421 66.9855) scale(0.8236)">
          <Plane uid={uid} pieces={pieces} ink={INK} accent={INK} />
        </g>
      </svg>
    )
  }
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={isSuite ? '0 0 512 512' : markViewBox(pieces)}
      fill="none"
      className={className}
      style={{ overflow: 'visible' }}
      {...aria}
    >
      <Plane uid={uid} pieces={pieces} ink="var(--encre)" accent={accent} />
    </svg>
  )
}
