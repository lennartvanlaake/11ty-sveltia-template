# Add a page

Add a new regular page, e.g. `/about/`, `/contact/`.

## Steps

### 1. Create the Markdown file

Create `pages/<slug>.md` with front matter:

```md
---
title: Contact
description: Get in touch.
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
- `eleventyNavigation` — Include only if the page should appear in the nav bar. Omit for pages like `/imprint/` that don't belong in the nav.
  - `order` — Position relative to other nav entries. Lower values come first.
- Body — Plain Markdown. Do not add template syntax or HTML.

### 2. Verify

```sh
bun run build
```

Check that `_site/<slug>/index.html` exists.

No other files need changes. The directory data at `pages/pages.11tydata.js` supplies the layout (`layouts/page.tsx`) and the URL pattern automatically.