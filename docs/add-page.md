# Add a page

Add a new regular page, e.g. `/about/`, `/contact/`.

## Steps

### 1. Choose your layout

Example pages are available in `docs/example_site/pages/` for reference.

**Using the default layout** (most pages):

The directory data at `pages/pages.11tydata.js` supplies `layouts/page.tsx` automatically. No layout front matter needed.

**Using a custom layout** (pages with a unique design):

Set `layout` in front matter to reference any layout in `_includes/layouts/`:

```yaml
layout: layouts/broadcast.tsx
```

See `docs/templates.md` to create or inspect available layouts.

### 2. Create the Markdown file

Create `pages/<slug>.md` with front matter:

```md
---
title: Contact
description: Get in touch.
layout: layouts/custom.tsx    # omit to use the default layouts/page.tsx
eleventyNavigation:
  key: contact
  title: Contact
  order: 6
---

You can reach us at hello@example.com.
```

**Fields:**

- `title` — Page heading (required).
- `description` — Meta description (optional but recommended).
- `layout` — Override the default layout (optional). Value is a path relative to `_includes/`, e.g. `layouts/broadcast.tsx`.
- `eleventyNavigation` — Include only if the page should appear in the nav bar. Omit for pages like `/imprint/` that don't belong in the nav.
  - `order` — Position relative to other nav entries. Lower values come first.
- Body — Plain Markdown. Do not add template syntax or HTML.

For pages that need structured data beyond Markdown (carousels, team rosters, galleries), see [`polymorphism.md`](polymorphism.md).

### 3. Verify

```sh
bun run build
```

Check that `_site/<slug>/index.html` exists.