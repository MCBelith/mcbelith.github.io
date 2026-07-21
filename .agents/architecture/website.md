# Website structure — mcbelith.github.io

This repository's own site structure and how-to guides.

## Website repository structure

Every site in the MCBelith ecosystem shares this repository layout. `{org}` is
this repository's organization/name and `{section}` is a page folder (for
example `home`, `mcpass`, `logs`).

```
{org}.github.io/
├── AGENTS.md                         # agent rules for this repository
├── DESIGN.md                         # shared "Silver Glass" design system
├── INDEX.md                          # repository structure index
├── README.md                         # human-facing project overview
└── docs/                             # served by GitHub Pages (Settings → Pages → branch master, folder /docs)
    ├── index.html                    # homepage
    ├── {section}/index.html          # one folder per page/section
    ├── css/                          # this site's OWN styles
    │   ├── main.css                  #   root tokens + base element styles
    │   ├── shared/layout.css         #   header, nav, footer, breadcrumbs
    │   ├── shared/components.css      #   cards, accordions, tables, badges, buttons, callouts
    │   └── {section}/{section}.css   #   per-section stylesheet (custom only)
    ├── js/                           # page scripts (site.js include loader)
    │   └── site.js
    └── partials/                     # shared header/footer fragments
        ├── header.html
        └── footer.html
```

### Shared theme — vendored locally

The visual language (design tokens, layout, and components) is the shared
"Silver Glass" design system, documented in this repository's own `DESIGN.md`
(a copy kept in sync with the `DESIGN.md` shipped alongside the MCBelith plugin
repositories, such as `MCBelith/mcpass`). Each site vendors its own copy of the
theme locally so it has no runtime dependency on another repository:

* The theme files live under `docs/css/` in this repository: `main.css` (root
  tokens), `shared/layout.css` and `shared/components.css` (cross-page styles),
  and one folder per section (`docs/css/{section}/`).
* Every page links these local files with **relative** paths. Never import a
  stylesheet or script over the network (`https://mcbelith.github.io/...` or raw
  content URLs).
* Add a local `docs/css/{section}/{section}.css` for this site's own custom,
  per-page styling.

---

## How to add or update content

### Add a new page

1. Create `docs/{section}/index.html`.
2. Set the correct relative root in `<head>`:
   `window.SITE_ROOT = "<relative-path-back-to-docs>/"` (e.g. `"../"` one level
   deep, `"../../"` two levels deep) and `window.PAGE_SECTION = "<section>"`.
3. Link `css/main.css`, `css/shared/layout.css`, `css/shared/components.css`,
   and a per-section stylesheet `css/{section}/{section}.css`, all prefixed with
   the same relative root.
4. Add `<div id="site-header"></div>` at the top of `<body>` and
   `<div id="site-footer"></div>` before the `site.js` script.
5. If it is a top-level section, add a nav link in
   `docs/partials/header.html` using the `{{ROOT}}` token and a matching
   `data-section` value, and a footer link if appropriate.
6. Update [`INDEX.md`](../../INDEX.md).

### Data-driven pages

Pages that document plugin data (for example the pass configuration or command
reference) must stay in step with the plugin they describe. When the plugin's
`config.yml`, commands, or public API change in `MCBelith/mcpass`, update the
matching section page here in the same change so the docs never drift from the
released plugin. Describe only user- and integrator-facing behaviour — never
internal implementation details.

---

## How to create a change log

Logs use a **versioned directory structure** so every published build gets a
permanent URL: `docs/logs/{major}/{minor}/{patch}/index.html` (for example
`docs/logs/0/0/0/`, `docs/logs/0/1/0/`, `docs/logs/1/0/0/`).

`docs/logs/index.html` always mirrors the **latest** release; each versioned
page is the permalink for that specific version. To publish a new log for
version `X.Y.Z`:

1. **Create the versioned page** `docs/logs/X/Y/Z/index.html`.
   * A page four levels deep sets `window.SITE_ROOT = "../../../../"` and links
     the stylesheets (`css/main.css`, `css/shared/layout.css`,
     `css/shared/components.css`, `css/logs/logs.css`) with that same prefix. Use
     `window.PAGE_SECTION = "logs"`.
   * Fill in the version, date, and change sections. Use the
     `log-tag--new` / `log-tag--improve` / `log-tag--note` labels for
     Added / Changed / Notes.
2. **Update the right-side version navigation** (`.logs-nav`) so it lists every
   version, newest first. Give the newest entry `class="is-current"` on its own
   page and the `Latest` pill; remove the `Latest` pill from the previous
   newest.
3. **Refresh `docs/logs/index.html`** to show the new version's content as the
   latest entry, mark it `badge--ok "Latest"`, and update its version list to
   include the new version (pointing at `X/Y/Z/index.html`).
4. **Content rule:** describe *what changed for users and integrators* —
   features, fixes, config, and public-API changes only. Never paste internal
   implementation details.
5. Update [`INDEX.md`](../../INDEX.md) with the new log path.

> Semantic Versioning: `Major.Minor.Patch`. Keep the directory numbers in sync
> with the plugin's released version.

---

## Verifying changes

Serve the site locally and click through the affected pages — header/footer must
load, links must resolve, and there should be no console errors:

```bash
python3 -m http.server 8000 --directory docs
# then open http://localhost:8000/
```

Because the header/footer are fetched at runtime, always test over HTTP (the
command above), not by opening files directly.
