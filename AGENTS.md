# Eleventy + Sveltia Template

Static site template with TSX layouts, Markdown content, Sveltia CMS, and Alpine.js for interactivity.

To keep context lean, read only what the task routing below specifies. When a doc references a source file (`_includes/types.ts`, `admin/config.yml`, `<name>.11tydata.js`), read the first 20-30 lines — they show the current state more precisely than prose descriptions.

This is the `main` branch — ready to build from scratch. If you need example patterns as a reference, switch to the `examples` branch: `git switch examples`. See `docs/branches.md` for details.

## Quick reference

| Task | Do |
|---|---|
| Add a page (default layout) | Create `pages/<slug>.md` with front matter (`title`, optional `eleventyNavigation`). No other files needed. See `docs/add-page.md`. |
| Add a page (custom layout) | Create `pages/<slug>.md` with `layout: layouts/<name>.tsx` in front matter. Create the layout first — see `docs/templates.md`. |
| Add nav entry | Add `eleventyNavigation: { key, title, order }` to any page's front matter. |
| Add a collection | Create `<name>/` dir + `.11tydata.js` + sample `.md` + extend `_includes/types.ts` + add layout + add CMS entry. See `docs/collection.md`. |
| Change styles | Edit `_includes/assets/css/site.css`. See `docs/styling.md`. |
| Add interactivity | Add Alpine.js attributes in TSX layouts. See `docs/frontend.md`. |

| After change | Run |
|---|---|
| Any `.md` content file | `bun run build` |
| Any `.tsx`, `.js`, `.yml` source file | `bun run build && bun run typecheck` |
| `admin/config.yml` | `bun run build && bun test` |

## Doc reference

| Doc | What it covers |
|---|---|
| [branches.md](docs/branches.md) | Differences between the `main` and `examples` branches |
| [add-page.md](docs/add-page.md) | Adding, editing, or deleting a regular page |
| [assets.md](docs/assets.md) | Adding images and other static files |
| [collection.md](docs/collection.md) | Creating a new content type from scratch |
| [collection.md](docs/collection.md) (variants section) | Variations: Markdown body, structured data only, relation |
| [templates.md](docs/templates.md) | Adding or editing TSX layouts and components |
| [frontend.md](docs/frontend.md) | Adding client-side interactivity with Alpine.js |
| [styling.md](docs/styling.md) | Adding or editing CSS |
| [config.md](docs/config.md) | Changing Eleventy build configuration |
| [debugging.md](docs/debugging.md) | Fixing broken builds, type errors, and other issues |

## Example task routing

| If the request is… | Read these docs |
|---|---|
| A new page that fits an existing layout (page, post, recipe, author) | `docs/add-page.md` |
| A new page with a custom layout | `docs/templates.md` + `docs/add-page.md` |
| A new page with a custom layout + interactivity | `docs/templates.md` + `docs/frontend.md` + `docs/add-page.md` |
| A new content type | `docs/collection.md` (base steps + the variant section that fits) |
| A new content type with a custom listing layout | `docs/collection.md` (base + variant section) + `docs/templates.md` |
| Update front matter on an existing page | `docs/add-page.md` (fields section) |
| Delete a page | `docs/add-page.md` (just remove the file) |
| Delete an entire content type | `docs/collection.md` (reverse the steps) |
| Add a field to an existing content type | `docs/collection.md` (variant section) + `_includes/types.ts` (first 35 lines) + `admin/config.yml` (first 75 lines) |
| Change a CMS widget or label | `docs/collection.md` (CMS section in base or variant) |
| Fix a broken build or type error | `docs/debugging.md` |
| Restyle the site | `docs/styling.md` |

## Verification

| After changing… | Run |
|---|---|
| Any content file (.md in pages/, posts/, etc.) | `bun run build` |
| Any layout, component, config, or type file | `bun run build && bun run typecheck` |
| CMS config (admin/config.yml) | `bun run build && bun test` |

## Rules

- Markdown is plain content. Never put Nunjucks, Liquid, TSX, or Alpine attributes in `.md` files.
- Layout, URL, and tags belong in `*.11tydata.js`, not in `.tsx` or front matter.
- Use `{value}` for escaped text; use `html(content)` only for pre-rendered Markdown.
- TSX here uses `jsx-async-runtime`, **not React**. Do not import React or use React-specific JSX (`onClick`, hooks, etc.).
- No client-side JavaScript unless requested. When interactivity is needed, use Alpine.js (already included).
- A new content type needs: directory data, types, layouts, listing page, CMS entry — all must stay in sync.
- Never edit `_site/`. It is overwritten on every build.
- CMS field names in `admin/config.yml` must match Markdown front matter names exactly.