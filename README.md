# PizenLabs

Official site for PizenLabs — an independent open-source engineering laboratory.
React + TypeScript + Tailwind, built with Vite and deployed to GitHub Pages.

```bash
npm install
npm run dev        # local dev server
npm run build      # production build into dist/ (plus 404.html + .nojekyll)
npm run preview    # serve dist/ locally
npm run lint       # eslint
npm run typecheck  # tsc --noEmit
```

`npm run build` runs `scripts/postbuild.mjs`, which copies the SPA shell to
`dist/404.html` so deep links resolve client-side and writes `dist/.nojekyll`.

## Creative direction

The site is built as an editorial field guide to the laboratory rather than a
conventional product landing page:

- **Type**: Instrument Serif for display statements and headings, Inter for
  body copy, JetBrains Mono for captions, indices, and marginalia.
- **Palette**: warm paper and deep forest in light mode; forest-ink and
  luminous sage in dark mode. Semantic tokens live in `src/index.css` and are
  exposed to Tailwind in `tailwind.config.js`. Never hardcode a color in a
  component.
- **Structure**: seven numbered home chapters (`CHAPTERS` in
  `src/lib/content.ts`) with an editorial masthead, a fixed chapter rail on
  wide screens, and a full-height contents index below 1440px.
- **Generative figure**: `SystemField.tsx` paints a deterministic capability
  network around an open centre. Motion pauses offscreen and in background
  tabs, respects reduced motion, and resolves colors from theme tokens.
- **Concept diagrams**: `ChallengeCurve.tsx`, `PrincipleGlyph.tsx`, and
  `ProjectGlyph.tsx` turn the philosophy and the three projects into
  explanatory drawings rather than decorative fill.

## Where things live

```
src/
  pages/                  PizenLabsHome, Philosophy, Articles, Article — route bodies
  components/
    PageShell.tsx         frame: skip link, ground, progress line, header, footer
    SiteHeader.tsx        masthead, running chapter, contents panel, chapter rail
    SiteFooter.tsx        colophon footer
    SystemField.tsx       generative cover canvas
    ChallengeCurve.tsx    conceptual capability/understanding chart
    PrincipleGlyph.tsx    five diagrams for the five principles
    ProjectGlyph.tsx      one diagram per project
    BrandMark.tsx         inline theme-aware mark
    ArticleCard.tsx       editorial row on /articles
    ArticleBody.tsx       block renderer for article bodies
    InlineText.tsx        shared inline strong/emphasis/code/link renderer
    CopyEmail.tsx         clipboard action with mailto fallback
    ThemeToggle.tsx       light/dark switch
    LabClock.tsx          UTC lab time in the footer
  lib/
    content.ts            all copy, links, projects, principles, chapters, posts
    philosophy.ts         the full philosophy document as structured sections
    icons.ts              single icon import surface + brand marks
    router.ts             pathname → route, kept in sync with History
    useActiveChapter.ts   scrollspy for the home chapters
    usePageMeta.ts        per-route title, description, canonical, og:*
    useMotion.ts          motion mode (full / calm)
    useReveal.ts          one IntersectionObserver for the page
    useScrollProgress.ts  rAF-coalesced progress line
    useTheme.ts           light/dark state, persistence, OS preference
  index.css               tokens, components, motion rules
  styles/fonts.css        @font-face declarations for self-hosted fonts
public/
  fonts/                  Instrument Serif, Inter, JetBrains Mono (latin subsets)
```

All copy lives in `src/lib/content.ts` and `src/lib/philosophy.ts`; wording
changes never require touching markup or styles.

## Themes and motion

Light and dark themes are both authored by hand, not inverted. The bootstrap
script in `index.html` sets the `dark` class and `data-motion` attribute before
first paint so there is no flash and reduced-motion is honored from the first
frame. `useTheme.ts` persists manual choices under `pizenlabs-theme` and follows
the OS until a choice is made. `useMotion.ts` follows
`prefers-reduced-motion: reduce` live and sets `data-motion="calm"`, which
collapses reveal transitions, completes the chart immediately, and freezes the
cover field to a static frame.

## Accessibility

- Semantic landmarks, skip link, visible focus styles, and keyboard-operable
  contents panel with Escape/Tab handling.
- All text tokens clear WCAG AA (4.5:1) against both page and raised surfaces
  in both themes; the ratios are documented next to the tokens.
- The canvas is `aria-hidden` and has a textual figure caption; the challenge
  chart carries `<title>` and `<desc>`.
- No-JS fallback in `index.html` states the lab's identity and links to the
  repositories and field notes.
