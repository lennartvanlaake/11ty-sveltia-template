# Global data (`_data/`)

Files in this directory are loaded automatically by Eleventy and merged into
every template's data context. No import needed — the filename becomes the key.

## Files

- **`settings.json`** — Site-wide metadata (title, description, url). These
  values are exposed as `data.settings` in templates and the `<Head>` component
  uses them for `<title>` and `<meta>` tags. Edit these to match your site.

- **`helpers.js`** — Utility functions (`slug`, `readableDate`, etc.) available
  as `data.helpers` in templates and `helpers` in `.11tydata.js` files.

- **`teams.js`** — Example global data: a static array of teams and members
  used by the Teams listing layout.

## When to use `_data/` vs. a collection

| Use `_data/` (global data file) | Use a collection (folder + `.11tydata.js`) |
|---|---|
| Read-only, lightweight data | Editable via CMS |
| No per-item detail pages needed | Each item gets its own page |
| Fewer than ~50 items | Any number of items |
| Data that doesn't need front matter | Each item has its own front matter |

**Rule of thumb:** If you want to edit the data in the CMS, make a collection.
If it's a lookup table, config, or static reference data, use `_data/` instead.