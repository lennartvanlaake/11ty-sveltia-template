# Eleventy build configuration

This file is only relevant when changing how the build process works. Do not read this unless your task directly involves modifying `eleventy.config.js`.

## File

`eleventy.config.js` — The Eleventy configuration file.

## What it does

- Compiles TSX templates via `bun build` and caches them by content hash.
- Bundles `admin/index.ts` (Sveltia CMS entry point) into `admin/index.js` before each build.
- Reads `_includes/assets/css/site.css` and inlines it into every page.
- Registers collections (`nav`, `pages`, `myAuthors`).
- Copies `admin/` and `assets/img/` as passthrough files.
- Disables live reload (conflicts with Sveltia CMS local workflow).

## Common changes

### Add a custom collection

See `docs/collection.md` step 8 for custom ordering.

### Change the path prefix

Edit the `pathPrefix` option if the site is deployed under a subpath.

### Modify passthrough copies

Add or remove `addPassthroughCopy` calls for static files.

## Verify after changes

```sh
bun run build
bun run typecheck
bun test
```