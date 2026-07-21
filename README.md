# MCBelith Documentation Website

## Project Overview

* **Platform:** [github.com](https://github.com)
* **Organization:** [MCBelith](https://github.com/MCBelith)
* **Repository:** [mcbelith.github.io](https://github.com/MCBelith/mcbelith.github.io)

The static documentation website for MCBelith's Minecraft plugins, currently
documenting the **[MCPass](https://github.com/MCBelith/mcpass)** plugin. Built
with the self-contained **Silver Glass** design system (see
[`DESIGN.md`](DESIGN.md)) — white, silver, and transparent glassmorphism, with no
external fonts, scripts, or network calls.

## 🌐 Hosting

The site is served by **GitHub Pages** from the `docs/` folder of the default
branch (Settings → Pages → branch, folder `/docs`). Every page links the theme
CSS with relative paths and injects the shared header/footer at runtime, so the
whole site is self-contained.

## 🗂️ Structure

- `docs/index.html` — homepage.
- `docs/mcpass/index.html` — MCPass plugin documentation.
- `docs/css/` — the Silver Glass theme (`main.css` tokens, `shared/` layout and
  components, and per-section stylesheets).
- `docs/js/site.js` — the runtime include loader that injects the header/footer.
- `docs/partials/` — the shared `header.html` and `footer.html` fragments.

See [`INDEX.md`](INDEX.md) for the full structure and
[`.agents/architecture/website.md`](.agents/architecture/website.md) for how to
add or update pages.

## 🧪 Local preview

Because the header and footer are fetched at runtime, always serve over HTTP:

```bash
python3 -m http.server 8000 --directory docs
# then open http://localhost:8000/
```
