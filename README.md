# Tunako landing page

The one-page site for [Tunako](https://github.com/tunako-app), a planned suite of fifteen business apps by the
team behind [Invoicerr](https://invoicerr.app). The apps are planned: the page says so plainly and claims no
feature, date, price or customer.

Served at https://tunako-app.github.io/landing/.

## Stack

React 19, Vite, TypeScript, Tailwind CSS 4, Motion (animation) and lucide-react (icons). Fonts are self-hosted
through Fontsource: IBM Plex Sans, Newsreader and Caveat (the handwritten annotations only).

## Development

```bash
npm install
npm run dev      # http://localhost:5173/landing/
npm run build    # tsc -b && vite build, into dist/
npm run lint
npm run preview
```

`BASE_PATH` sets the Vite base (default `/landing/`); use `BASE_PATH=/` for a root domain.

## Where things come from

- `src/data/apps.json` is the single source of the app content (names, families, one-liners, what each app
  replaces, planned scope, logo captions). The page renders it as is.
- `public/logos/` holds logos copied from the brand repository (Tunako) and from Invoicerr. They are never
  redrawn or recoloured as images.
- `src/lib/geometry.ts` ports the mark geometry of the brand generators (`gen_logos.py`, `gen_apps.py`): one
  rounded plane, cut along two faults 19.3 degrees off the axes, one piece sliding 28 units. `<AppMark>` draws
  the same shapes inline so the coloured piece can move on hover and focus.
- `src/index.css` carries the brand tokens (light and dark), copied from the brand repository's `tokens`.
- `public/og.png` (1200x630) is the social image, rendered from an HTML page with Playwright.

Accessibility and motion: one `h1`, semantic landmarks, a 2 px `focus` ring, and `prefers-reduced-motion` shows
the final state everywhere (the hero opens already, the linked scene is already linked).

## Deployment

`.github/workflows/deploy.yml` builds on every push to `main`, pull request and manual run, and deploys to
GitHub Pages on everything except pull requests. In the repository's Settings > Pages, set the source to
"GitHub Actions".

The Tunako name and logos are not licensed for reuse.
