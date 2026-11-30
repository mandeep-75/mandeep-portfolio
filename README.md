# Mandeep Singh — portfolio

Live: <https://mandeep-75.github.io/mandeep-portfolio/>

A single-page portfolio for Mandeep Singh, full-stack developer. The site uses a
warm, dark, editorial layout with scroll-driven CSS motion. There is no
framework, no bundler and no build step.

## Stack

- Semantic HTML, CSS and vanilla JavaScript.
- CSS scroll-driven animations with a small inline motion controller.
- Google Fonts: Oswald, Inter and JetBrains Mono.
- Local images and video only.

## Run locally

```bash
npm start
```

That runs `python3 -m http.server 5173`. Open <http://localhost:5173/>. Any
static file server works.

## Structure

| Path | Purpose |
| --- | --- |
| `index.html` | The whole site: markup, styles and motion scripts. |
| `pos/` | The POS design showcase: `index.html` gallery plus four product pages. |
| `assets/` | Project stills, service-card placeholders and the CoC Bot demo. |
| `CREDITS.md` | Font, image and video attribution. |
| `AGENTS.md` | Notes for people and AI agents editing the site. |
| `README.md` | This overview. |
| `package.json` | Convenience scripts only (`npm start`). No dependencies. |

There is no bundler, test runner or framework. Editing the site means editing
`index.html`.

## Editing

- Content lives in the `<section>` blocks in `index.html`.
- Styles are grouped by `<style data-part="...">` blocks in the head.
- The scroll and entrance motion is the inline script at the bottom. Keep the
  `data-*` attributes, section ids and `--len` values intact unless you are
  deliberately changing the motion.
- Selected Work shows the first four projects by default. The centered
  **See more** button expands the rest and becomes **See less**.
- Every animation has a `prefers-reduced-motion` path. Do not remove it.
- Images are local and referenced relatively, so the site works from a subpath
  such as `/mandeep-portfolio/`.

## Deploy

Push to `main` and let GitHub Pages serve the repository root, or upload the
folder to any static host. There is no build command and no SPA fallback to
configure.

## Credits

See [`CREDITS.md`](CREDITS.md). The service-card images are temporary Unsplash
placeholders and can be replaced with project stills later.
