# Agent notes — Mandeep Singh portfolio

A single-file static portfolio. **No framework, no bundler, no build step.**
Everything lives in `index.html`, with local images and video in `assets/`.

## Commands

```bash
npm start                     # http://localhost:5173/ (runs python3 -m http.server 5173)
```

There is no `pnpm build`, lint or test command. The correctness gate is the page
itself: load it, scroll it, and check the console and network panel.

## File map

| Path | Purpose |
| --- | --- |
| `index.html` | Markup, inline styles and inline motion scripts. |
| `assets/` | Project stills, service-card placeholders and `coc-bot.mp4`. |
| `package.json` | Convenience scripts only (`npm start`). No dependencies. |
| `LICENSE` | MIT licence, retained from the original template. |
| `CREDITS.md` | Attribution for the template, fonts and media. |
| `README.md` | Human-facing overview and deploy notes. |

## Rules

- **Keep every `data-*` attribute, section `id` and `--len` value** unless you
  are deliberately changing that section's motion. The scripts and CSS select on
  them.
- **Relative paths only.** The site is served from `/mandeep-portfolio/` on GitHub
  Pages; `/assets/...` would break.
- **No new dependencies.** No React, Vue, GSAP, framer-motion, three.js or
  WebGL. The motion is CSS scroll-driven animation plus the inline script.
- **Preserve the reduced-motion branch.** Content must be visible without
  animation. Never rely on an animation's end state.
- **Animate only `transform`, `opacity`, `clip-path`, `filter` and CSS custom
  properties** — never layout properties.
- **Images stay local.** Do not hotlink remote image URLs. Temporary
  service-card placeholders are downloaded locally and listed in `CREDITS.md`.
- **Do not invent facts, prices or employment history.** The copy is deliberately
  general; keep it honest.
- The contact email is `mandeep.dev1309@gmail.com`. Social links are GitHub,
  LinkedIn, X and YouTube; keep them consistent with the footer.

## Motion map

- `opening` — sticky first screen, typographic reveal, portrait placeholder and a word-by-word statement.
- `selection` — nine project rows with scroll-linked image reveals.
- `strands` — sixteen skills as large names.
- `premiere` — pinned featured-project reveal.
- `jury` — four service cards with image filters.
- `submit` — three-step process.
- `venues` — pinned horizontal focus panels.
- `faq` — native `<details>`.
- `passes` — one work option with a Remote/On-site switch.
- `contact` — four contact lines.
- `footer` — wordmark, links and socials.

## Before calling it done

1. Serve the folder and open it at 1440×900 and 390×844.
2. Check the console for errors and the network panel for 404s.
3. Scroll the whole page; confirm no horizontal overflow and no invisible text.
4. Toggle reduced motion and reload; the content must still be present.
5. Confirm the CoC demo link opens `assets/coc-bot.mp4`.
