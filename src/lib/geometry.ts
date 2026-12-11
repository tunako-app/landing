// The Tunako mark geometry, ported from the brand repository's generators (tools/gen_logos.py and
// the app generator gen_apps.py), so the page can draw the SAME shapes inline and animate the one
// piece that slides. Nothing here is a new design:
//
// - Every mark is Invoicerr's rounded plane (side 320, radius 72, centred on 256,256 in a 512 box).
// - It is cut along two faults, 19.3 degrees off the axes. Pieces are rectangles in the rotated
//   frame, 24 units apart (G is half of that gap), so every cut is parallel to one of the faults.
// - One piece, the one that says what the app does, takes the app's colour and slides S = 28 units
//   along a fault.

export const PLANE =
  'M168 96H344A72 72 0 0 1 416 168V344A72 72 0 0 1 344 416H168A72 72 0 0 1 96 344V168A72 72 0 0 1 168 96Z'
export const ANG = 19.3
export const B = 1000 // far enough to be outside the plane in every direction
export const G = 12 // half of the 24-unit gap between pieces
export const S = 28 // slide of the app's piece
export const INK = '#0f1f2a'

/** A rectangle in the rotated frame: u0, u1, v0, v1. */
export type Rect = readonly [number, number, number, number]
/** One piece: its rectangles, whether it is the app's coloured piece, and its slide in the rotated frame. */
export interface Piece {
  rects: readonly Rect[]
  accent: boolean
  slide: readonly [number, number]
}

const R = (u0: number, u1: number, v0: number, v1: number): Rect => [u0, u1, v0, v1]
const P = (rects: Rect[], accent = false, slide: [number, number] = [0, 0]): Piece => ({ rects, accent, slide })

const homeGrid: Piece[] = []
for (const [a0, a1] of [[-B, -55 - G], [-55 + G, 55 - G], [55 + G, B]] as const) {
  for (const [b0, b1] of [[-B, -55 - G], [-55 + G, 55 - G], [55 + G, B]] as const) {
    if (a0 === -B && b0 === -B) continue
    homeGrid.push(P([R(a0, a1, b0, b1)]))
  }
}

/** The Tunako mark itself: four pieces, the top-right one (coral) slides. */
export const TUNAKO_PIECES: Piece[] = [
  P([R(-B, -G, -B, -G)]),
  P([R(G, B, -B, -G)], true, [0, -S]),
  P([R(-B, -G, G, B)]),
  P([R(G, B, G, B)]),
]

export const APP_PIECES: Record<string, Piece[]> = {
  chat: [P([R(-B, B, G, B)]), P([R(-B, B, -B, -G)], true, [-S, 0])],
  mail: [P([R(-B, B, -50 + G, B)]), P([R(-B, B, -B, -50 - G)], true, [0, -S])],
  ai: [
    P([R(-B, 44 - G, -B, -44 - G)]),
    P([R(44 + G, B, -B, 44 - G)]),
    P([R(-44 + G, B, 44 + G, B)]),
    P([R(-B, -44 - G, -44 + G, B)]),
    P([R(-44 + G, 44 - G, -44 + G, 44 - G)], true),
  ],
  docs: [
    P([R(-60 + G, B, -B, 40 - G)]),
    P([R(-60 + G, B, 40 + G, B)]),
    P([R(-B, -60 - G, -B, B)], true, [0, -S]),
  ],
  notes: [P([R(-B, 10 - G, -B, B), R(-B, B, -B, 10 - G)]), P([R(10 + G, B, 10 + G, B)], true, [0, S])],
  drive: [
    P([R(-B, B, -B, -55 - G)]),
    P([R(-B, B, 55 + G, B)]),
    P([R(-B, B, -55 + G, 55 - G)], true, [S, 0]),
  ],
  tasks: [
    P([R(-55 + G, B, -B, -G)]),
    P([R(-B, -55 - G, G, B)]),
    P([R(-55 + G, B, G, B)]),
    P([R(-B, -55 - G, -B, -G)], true, [-S, 0]),
  ],
  home: [...homeGrid, P([R(-B, -55 - G, -B, -55 - G)], true, [0, -S])],
  expenses: [P([R(-B, 55 - G, -B, B)]), P([R(55 + G, B, -B, B)], true, [0, S])],
  crm: [
    P([R(-B, -75 - G, -B, B)]),
    P([R(-75 + G, -G, -B, B)]),
    P([R(G, 75 - G, -B, B)]),
    P([R(75 + G, B, -B, B)], true, [0, -S]),
  ],
  forms: [
    P([R(-B, -40 - G, -B, -55 - G)]),
    P([R(-40 + G, B, -B, -55 - G)]),
    P([R(-B, -40 - G, -55 + G, 55 - G)]),
    P([R(-B, -40 - G, 55 + G, B)]),
    P([R(-40 + G, B, 55 + G, B)]),
    P([R(-40 + G, B, -55 + G, 55 - G)], true, [S, 0]),
  ],
  sign: [P([R(-B, B, -B, 70 - G)]), P([R(-B, B, 70 + G, B)], true, [S, 0])],
  people: [
    P([R(-B, -55 - G, -B, B)]),
    P([R(55 + G, B, -B, B)]),
    P([R(-55 + G, 55 - G, -B, B)], true, [0, -S]),
  ],
  vault: [
    P([R(-B, B, -B, -70 - G), R(-B, B, 70 + G, B), R(-B, -70 - G, -B, B), R(70 + G, B, -B, B)]),
    P([R(-70 + G, 70 - G, -70 + G, 70 - G)], true),
  ],
  id: [
    P([R(-30 + G, B, -B, B)]),
    P([R(-B, -30 - G, -B, -60 - G)]),
    P([R(-B, -30 - G, 60 + G, B)]),
    P([R(-B, -30 - G, -60 + G, 60 - G)], true, [-S, 0]),
  ],
  devices: [
    P([R(-B, 40 - G, -B, 50 - G)]),
    P([R(-B, B, 50 + G, B)]),
    P([R(40 + G, B, -B, 50 - G)], true, [0, -S]),
  ],
}

/** A slide in the rotated frame, as a shift on screen. */
export function screen(du: number, dv: number): [number, number] {
  const a = (ANG * Math.PI) / 180
  return [du * Math.cos(a) - dv * Math.sin(a), du * Math.sin(a) + dv * Math.cos(a)]
}

/** Bounds of the mark in plane units, counting the slide of a piece that moves (top, bottom, left, right). */
export function extent(pieces: readonly Piece[]) {
  const sh = pieces.map((p) => screen(p.slide[0], p.slide[1]))
  const lift = Math.max(0, ...sh.map(([, y]) => -y))
  const reach = Math.max(0, ...sh.map(([x]) => x))
  const drop = Math.max(0, ...sh.map(([, y]) => y))
  const left = Math.max(0, ...sh.map(([x]) => -x))
  return { top: 96 - lift, bottom: 416 + drop, left: 96 - left, right: 416 + reach }
}

/** The viewBox of an app's mark file: the extent plus 28 units of padding so a sliding piece stays inside. */
export function markViewBox(pieces: readonly Piece[]): string {
  const { top, bottom, left, right } = extent(pieces)
  const pad = 28
  const f = (n: number) => n.toFixed(1)
  return `${f(left - pad)} ${f(top - pad)} ${f(right - left + 2 * pad)} ${f(bottom - top + 2 * pad)}`
}
