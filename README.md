# krishna-portfolio

Personal portfolio site — Krishna Yadav, Founding AI Engineer.
Next.js 16 (App Router, Turbopack), React 19, plain CSS variables, no Tailwind.
Fully static: the whole site prerenders to HTML at build time.

## Develop

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
```

## Editing content

**All copy lives in [`src/lib/content.ts`](src/lib/content.ts)** — profile, highlights,
experience, research, publications, skills, awards, education. Edit that file; the
component in `src/components/PortfolioPage.tsx` only renders it.

Experience bullets support `**bold**` markers, rendered by the `RichText` helper.

### Things you may want to change

| What | Where |
|---|---|
| Résumé PDF | Source is `resume/krishna-yadav-cv.tex`. Run `npm run cv` to rebuild and copy it into `public/` (needs a LaTeX toolchain). |
| Portrait | Replace `public/krishna.png` (square, ~400×400) |
| Phone number | Not published by default — add a field to `PROFILE` and render it next to `location` if you want it public |
| Canonical URL for OG tags | `NEXT_PUBLIC_SITE_URL` env var, or the fallback in `src/app/layout.tsx` |
| Theme palette | `src/app/globals.css` — `:root` is light, `[data-theme="dark"]` is dark |

## Deploying to Vercel

The repo is Vercel-ready; no `vercel.json` is needed — the framework is auto-detected.

```bash
npx vercel          # preview deploy
npx vercel --prod   # production
```

Or push to GitHub and import the repo at [vercel.com/new](https://vercel.com/new).
Set `NEXT_PUBLIC_SITE_URL` to your real domain in Vercel's project settings so
Open Graph image URLs resolve absolutely.

## Theme

Dark mode is applied before first paint by a small inline script in `layout.tsx`
(so there is no flash of the wrong palette), honouring `prefers-color-scheme` on a
first visit and `localStorage` after that. The header toggle flips it.
