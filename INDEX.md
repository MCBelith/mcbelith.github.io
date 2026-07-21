# Repository Index

This file is the entry point for understanding the project structure. Agents
MUST read it first, and keep it updated whenever the structure or indexed
content of this repository changes. It reflects only the files and directories
that exist in this repository.

Agent rules live in this repository's [`AGENTS.md`](AGENTS.md); site how-to
guidance lives in [`.agents/architecture/website.md`](.agents/architecture/website.md).

## Root Files

| Directory / File | Purpose |
|---|---|
| [`./`](./) | Repository root directory. |
| [`INDEX.md`](INDEX.md) | This project structure index. |
| [`README.md`](README.md) | Human-facing project overview. |
| [`AGENTS.md`](AGENTS.md) | Agent rules and workflow for this repository. |
| [`DESIGN.md`](DESIGN.md) | The shared "Silver Glass" design system reference. |
| [`.agents/`](.agents/) | Agent configuration for this repository. |
| [`.agents/architecture/website.md`](.agents/architecture/website.md) | Site structure and how-to guides. |

## Site — [`docs/`](docs/)

Served by GitHub Pages from the `/docs` folder. All theme assets are vendored
locally and linked with relative paths; the header/footer are injected at
runtime by `js/site.js`.

### Pages

| Directory / File | Purpose |
|---|---|
| [`docs/index.html`](docs/index.html) | Homepage (section `home`). |
| [`docs/mcpass/index.html`](docs/mcpass/index.html) | MCPass plugin documentation (section `mcpass`). |
| [`docs/logs/index.html`](docs/logs/index.html) | Change log landing, mirroring the latest release (section `logs`). |
| [`docs/logs/0/4/0/index.html`](docs/logs/0/4/0/index.html) | Permalink for the 0.4.0 release. |
| [`docs/logs/0/3/0/index.html`](docs/logs/0/3/0/index.html) | Permalink for the 0.3.0 release. |
| [`docs/logs/0/2/0/index.html`](docs/logs/0/2/0/index.html) | Permalink for the 0.2.0 release. |
| [`docs/logs/0/1/0/index.html`](docs/logs/0/1/0/index.html) | Permalink for the 0.1.0 release. |
| [`docs/logs/0/0/0/index.html`](docs/logs/0/0/0/index.html) | Permalink for the 0.0.0 initial release. |

### Theme — CSS

| Directory / File | Purpose |
|---|---|
| [`docs/css/main.css`](docs/css/main.css) | Root design tokens and base element styles. |
| [`docs/css/shared/layout.css`](docs/css/shared/layout.css) | Header, nav, footer, and breadcrumbs. |
| [`docs/css/shared/components.css`](docs/css/shared/components.css) | Cards, accordions, tables, badges, buttons, callouts. |
| [`docs/css/home/home.css`](docs/css/home/home.css) | Home page-specific layout. |
| [`docs/css/mcpass/mcpass.css`](docs/css/mcpass/mcpass.css) | MCPass page-specific layout. |
| [`docs/css/logs/logs.css`](docs/css/logs/logs.css) | Change log page-specific layout. |

### Scripts & partials

| Directory / File | Purpose |
|---|---|
| [`docs/js/site.js`](docs/js/site.js) | Runtime include loader: injects header/footer, wires nav, stamps year, adds favicon. |
| [`docs/partials/header.html`](docs/partials/header.html) | Shared sticky header/navigation fragment. |
| [`docs/partials/footer.html`](docs/partials/footer.html) | Shared footer fragment. |
