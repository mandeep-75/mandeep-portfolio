# Agent notes — Mandeep Singh portfolio

A single-file static portfolio. **No framework, no bundler, no build step.**
Markup, styles and motion scripts all live in `index.html`; media in `assets/`.

## Commands

```bash
npm start      # http://127.0.0.1:5173/
npm run dev    # identical
npm run serve  # identical
```

All three run `python3 -m http.server 5173 --bind 127.0.0.1`. There is no build,
lint, typecheck or test command, and no CI. The correctness gate is the page
itself: load it, scroll it, read the console.

## Deploy

GitHub Pages serves the **`gh-pages`** branch at `/` — not `main`. The two
branches are currently identical commits, so pushing only to `main` publishes
nothing. Push both.
Live: <https://mandeep-75.github.io/mandeep-portfolio/>

## File map

| Path | Purpose |
| --- | --- |
| `index.html` | Markup, inline styles and inline motion scripts. |
| `pos/` | POS design showcase route (`/pos/`): gallery `index.html`, `details.html` (PharmacyPOS), `grosery.html`, `clothing.html`, `restpos.html`, plus one folder of screenshots per product. Copied from the `pos-design-showcase` repo; links inside it are relative and flat. |
| `assets/` | Project stills, service-card placeholders and `coc-bot.mp4`. |
| `package.json` | Three identical `python3 -m http.server` scripts. No dependencies. |
| `LICENSE` | MIT licence, retained from the original template. |
| `CREDITS.md` | Attribution for the template, fonts and media. |
| `README.md` | Human-facing overview. Its "Deploy" section names the wrong branch. |

`.opencode/` is gitignored and only holds the OpenCode plugin dependency — it is
not part of the site. A stray `pnpm-lock.yaml` and an almost-empty `node_modules/`
are untracked leftovers from a `pnpm` run; there are no dependencies, so do not
`npm install` or commit them.

## Rules

- **Relative paths only.** The site is served from `/mandeep-portfolio/`; a
  leading `/assets/...` breaks it.
- **No new dependencies.** No React, Vue, GSAP, framer-motion, three.js or
  WebGL. The motion is CSS scroll-driven animation plus the inline scripts.
- **Animate only `transform`, `translate`, `scale`, `opacity`, `clip-path`,
  `filter` and CSS custom properties** — never layout properties.
- **Preserve every `prefers-reduced-motion` branch.** Content must be readable
  without motion; never rely on an animation's end state to reveal it.
- **Keep every `data-*` attribute, section `id` and `--len` value** unless you
  are deliberately changing that section's motion. The scripts and CSS select
  on them.
- **Images stay local.** Do not hotlink remote image URLs. The service-card
  images are temporary Unsplash placeholders, listed in `CREDITS.md`.
- **`pos/` is a self-contained sub-site.** It is a copied static showcase that
  mirrors the portfolio's dark editorial tokens with its own `pos.css` and inline
  reveal script. Its pages link to each other by bare filename
  (`details.html`), so keep them flat inside `pos/`; only `pos/index.html` links
  back out, via `../index.html`. Do not import the portfolio's `m-*` classes
  into it or vice versa.
- **Do not invent facts, prices or employment history.** The copy is
  deliberately general; keep it honest.
- Email is `mandeep.dev1309@gmail.com`. Socials are GitHub, LinkedIn, X and
  YouTube; keep the contact section and footer consistent.

## The motion system — read before touching animation

- **Everything is gated on `data-live`.** The `motion-gate` script sets it on
  `<html>` only when `prefers-reduced-motion: no-preference` **and**
  `CSS.supports('animation-timeline: view()')`. All scroll-driven CSS is scoped
  to `[data-live]`, and `motionKit` no-ops without it. A screenshot with nothing
  animating, or a "the animation is missing" report, is usually just this gate —
  check it before debugging anything else.
- **`motionKit.scene(id)` fails soft.** On a thrown error it sets that scene's
  `<style data-part="scene:ID">` to `media="not all"`, so the section silently
  renders static and logs `[motion-kit] scene <id> failed`. Always read the
  console: a static section is a bug, not a design.
- **Scene scripts mutate the DOM at runtime.** `scene-script:strands` appends a
  duplicate `.st__name.st__low` (`aria-hidden`) inside each strand, and
  `scene-script:venues` wraps `.vn__stage` in `.vn-stage-room` +
  `.vn-stage-room-space`. Rendered DOM ≠ source markup. Do not "clean up" the
  injected nodes or restructure those two sections.
- **`--len` is a hand-tuned width constant, not a character count.** Display
  titles size themselves as
  `calc((100vw - 2 * var(--space-1)) / (var(--len) * K))`. "Work with me" is 12
  characters and uses `--len:6`. Change a title's copy and you must re-tune
  `--len`, or the type overflows or underfills.
- **Collapse thresholds are duplicated.** "See more" is `is-collapsed` plus
  `:nth-child(n + 5)` on `#selection` (first 4 of 9 rows) and
  `:nth-child(n + 9)` on `#strands` inside `max-width: 760px` (first 8 of 16,
  plus a bottom border on `:nth-child(8)`). Each rule has a paired `<noscript>`
  override so the no-JS page shows everything. Change a count and update both.
- The opening name's vertical offset is `--opening-title-drop` on `#opening`.

## Section map

| Section | Contents |
| --- | --- |
| `opening` | Sticky first screen: name reveal, info row, portrait placeholder, word-by-word statement. |
| `selection` | 9 project rows, first 4 visible, scroll-linked image reveals. |
| `strands` | 16 skills as large names. |
| `premiere` | Pinned featured-project reveal. |
| `jury` | 4 service cards with image filters. |
| `submit` | Lead block plus 3 process steps. |
| `venues` | 3 pinned horizontal focus panels. |
| `faq` | 5 native `<details>`. |
| `passes` | 1 work ticket with a Remote/On-site switch. |
| `contact` | 4 lines: email, GitHub, LinkedIn, location. |
| `footer` | Wordmark, links and socials. |

## Before calling it done

1. `npm start`, then check 1440×900 and 390×844.
2. Console clean, network panel free of 404s.
3. Scroll the whole page: no horizontal overflow, no invisible text.
4. Emulate `prefers-reduced-motion: reduce` and reload — all content present.
5. The CoC "Watch demo" link opens `assets/coc-bot.mp4`.
