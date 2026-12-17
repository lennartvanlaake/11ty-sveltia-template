# Eleventy + Sveltia Template

Static site template with TSX layouts, Markdown content, Sveltia CMS, and Alpine.js for interactivity.

Read ONLY the doc(s) relevant to your task. Do NOT read `docs/config.md`, `_includes/`, `eleventy.config.js`, `admin/`, or any source files unless your task directly involves changing them.

This is the `main` branch — ready to build from scratch. If you need example patterns as a reference, switch to the `examples` branch: `git switch examples`. See `docs/branches.md` for details.

## Doc reference

| Doc | What it covers |
|---|---|
| `docs/branches.md` | Differences between the `main` and `examples` branches |
| `docs/add-page.md` | Adding, editing, or deleting a regular page |
| `docs/assets.md` | Adding images and other static files |
| `docs/collection.md` | Creating a new content type from scratch |
| `docs/collection-body.md` | Variation: items with a Markdown body field |
| `docs/collection-data.md` | Variation: items with structured data only |
| `docs/collection-relation.md` | Variation: items referencing another collection |
| `docs/templates.md` | Adding or editing TSX layouts and components |
| `docs/frontend.md` | Adding client-side interactivity with Alpine.js |
| `docs/styling.md` | Adding or editing CSS |
| `docs/config.md` | Changing Eleventy build configuration |
| `docs/debugging.md` | Fixing broken builds, type errors, and other issues |

## Example task routing

| If the request is… | Read these docs |
|---|---|
| A new page that fits an existing layout (page, post, recipe, author) | `docs/add-page.md` |
| A new page with a custom layout | `docs/templates.md` + `docs/add-page.md` |
| A new page with a custom layout + interactivity | `docs/templates.md` + `docs/frontend.md` + `docs/add-page.md` |
| A new content type | `docs/collection.md` and one or more of `docs/collection-body.md`, `docs/collection-data.md`, `docs/collection-relation.md` |
| A new content type with a custom listing layout | `docs/collection.md` + relevant pattern doc + `docs/templates.md` |
| Update front matter on an existing page | `docs/add-page.md` (fields section) |
| Delete a page | `docs/add-page.md` (just remove the file) |
| Delete an entire content type | `docs/collection.md` (reverse the steps) |
| Add a field to an existing content type | relevant collection doc (types + CMS sections) |
| Change a CMS widget or label | relevant collection doc (CMS section) |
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