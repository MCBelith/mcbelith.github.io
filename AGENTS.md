# Agent Instructions & Workflow — mcbelith.github.io

These rules govern automated work in **this repository only**
(`MCBelith/mcbelith.github.io`), the static documentation website. Do not
cross-reference another repository's agent rules.

## Iron Rules

* **Platform Specification:** The cloud hosting platform for this repository is
  **github.com** (served via GitHub Pages). It is recorded in the first section
  of `README.md`.
* **Project Hosting Validation:** The project hosting information must stay in
  the first section of `README.md` as clickable links, exactly in this format:
  ```markdown
  # Project Overview

  * **Platform:** [github.com](https://github.com)
  * **Organization:** [MCBelith](https://github.com/MCBelith)
  * **Repository:** [mcbelith.github.io](https://github.com/MCBelith/mcbelith.github.io)
  ```

## Strict Rules & Execution

* **Initialization (Read & Understand):**
  1. **Structure (`INDEX.md`):** Always read `INDEX.md` first to understand the
     site structure, and update it whenever pages or assets change.
  2. **Context (`README.md`):** Always read `README.md` for the site's goals and
     to verify the hosting information.
  3. **Architecture (`.agents/architecture/website.md`):** Follow it when adding
     or updating pages, theme files, or change logs.
* **Design system:** The visual language is the shared "Silver Glass" system in
  [`DESIGN.md`](DESIGN.md). All color, spacing, radius, and shadow decisions come
  from the CSS custom properties in `docs/css/main.css`. Never hard-code a hex in
  a component; reuse the tokens and the components in `docs/css/shared/`.
* **Self-contained:** No external fonts, scripts, stylesheets, CDNs, or runtime
  network calls. Everything ships in-repo; inline small assets as data URIs.
* **Execution & verification:** Serve the site over HTTP and click through the
  affected pages — the runtime-injected header/footer must load, links must
  resolve, and there must be no console errors:
  ```bash
  python3 -m http.server 8000 --directory docs
  ```
  Because the header/footer are fetched at runtime, always test over HTTP, never
  by opening files directly.
* **Dashes:** Use dashes (`-`) only in file/directory names and branch names.
* **Documents:** `README.md` contains only an overview. Site pages live under
  `docs/`; agent guidance lives in `.agents/`.

## Universal Repository Index Template

When creating or updating `INDEX.md`, follow the structure already in this
repository's `INDEX.md`: a **Root Files** table, a **Site (`docs/`)** section
listing pages, theme CSS, JS, and partials, and a **Documentation / Agent** table.
Every single file or directory listed gets its own row.

## Agent Directories

Agent files for this repository live under its own `.agents/` directory and must
not reference another repository's `.agents/`.
* `.agents/architecture/` — site structure and how-to guides (`website.md`).
* `.agents/skills/`, `.agents/tools/`, `.agents/knowledge/`, `.agents/personas/`,
  `.agents/ethics/` — reserved for future agent configuration.

## Git & Branching Workflow (STRICT)

* **No Master/Main:** Never work directly on `main` or `master`. GitHub Pages
  serves the site from the default branch's `/docs` folder.
* **Branch Naming & Validation:** Branches must follow `{type}/{primary-noun}`
  (e.g. `feat/website`). Allowed types: `feat`, `fix`, `docs`, `style`,
  `refactor`, `perf`, `test`, `build`, `ci`, `chore`, `revert`. Never use preset
  prefixes such as `claude/` or `codex/`; if such a branch is created, recreate
  it with a compliant name and delete the local non-compliant branch.
* **Commits:** Use Conventional Commits (`type[optional scope]: description`) in
  plain text with **no links** or issue IDs. Check the diff before committing.
* **Pull Requests:** Open only when asked. Provide a detailed report of
  added/modified/deleted pages. PR titles and descriptions contain **no links**.
