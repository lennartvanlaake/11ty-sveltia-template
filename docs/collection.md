# Add a new collection

Create a new content type, e.g. `pets`. All files listed below must stay in sync.

## Steps

### 1. Create the directory data file

Create `<name>/<name>.11tydata.js`:

```js
export default {
  layout: "layouts/<name>.tsx",
  tags: ["<name>"],
  permalink: (data) => `/<name>/${data.page.fileSlug}/`,
};
```

- `tags: ["<name>"]` creates `collections.<name>` automatically. No `eleventy.config.js` change needed for simple listing.
- If the slug should come from a front matter field instead of the filename, use `data.<field>` instead of `data.page.fileSlug`.

### 2. Create a sample content file

Create `<name>/<slug>.md`:

```md
---
name: Rover
species: Dog
---
Rover is a friendly dog.
```

Only include `image` and `imageAltText` when the image actually exists in `assets/img/` or is a valid external URL.

### 3. Extend the types

Edit `_includes/types.ts`:

- Add any new fields to `CollectionItem["data"]` (e.g. `species?: string;`).
- Add any new fields to `PageData` (same fields).
- Add `<name>: CollectionItem[];` to `PageData["collections"]`.

### 4. Create the detail layout (if required)

If each item should have its own page, create `_includes/layouts/<name>.tsx`:

```tsx
import { html } from "jsx-async-runtime";
import { BackLink } from "../components/back-link";
import { Base } from "./base";
import type { PageData } from "../types";

export default function Pet(data: PageData) {
  const name = data.name ?? data.title ?? "";

  return (
    <Base {...data} section="<name>">
      <h1>{name}</h1>
      {data.species && <p>{data.species}</p>}
      {data.image && (
        <img
          src={data.image}
          alt={data.imageAltText || name}
          loading="lazy"
          decoding="async"
        />
      )}
      {html(data.content ?? "")}
      <BackLink href="/<name>/" label="<Name>s" />
    </Base>
  );
}
```

### 5. Create the listing layout (if required)

If you need a page that lists all items, create `_includes/layouts/<name>s.tsx`:

```tsx
import { Base } from "./base";
import type { PageData } from "../types";

export default function Pets(data: PageData) {
  return (
    <Base {...data} section="<name>s">
      <h1>{data.title}</h1>
      <ul>
        {data.collections.<name>.map((item) => (
          <li>
            <a href={item.url}>{item.data.name}</a>
            {item.data.species && ` — ${item.data.species}`}
          </li>
        ))}
      </ul>
    </Base>
  );
}
```

### 6. Create the listing page (if required)

If you created a listing layout, create `pages/<name>s.md`:

```md
---
title: Pets
description: All pets.
layout: layouts/<name>s.tsx
permalink: /<name>/index.html
eleventyNavigation:
  key: <name>s
  title: Pets
  order: 5
---
```

Do not create a separate Sveltia file collection for this page. The existing `pages` collection already edits it via the layout override in front matter.

### 7. Add the Sveltia CMS collection

Append to `admin/config.yml` under `collections:`:

```yaml
  - name: "<name>s"
    label: "Pets"
    label_singular: "Pet"
    folder: "<name>s"
    create: true
    slug: "{{fields.name}}"
    fields:
      - { label: "Name", name: "name", widget: "string" }
      - { label: "Species", name: "species", widget: "string" }
      - {
          label: "Image",
          name: "image",
          widget: "image",
          required: false,
          hint: "Optional photo uploaded to assets/img.",
        }
      - {
          label: "Image Alt Text",
          name: "imageAltText",
          widget: "string",
          required: false,
        }
      - { label: "Body", name: "body", widget: "markdown" }
```

Rules:

- CMS field names must match Markdown front matter names exactly.
- `body` is the Markdown body content.
- Do not add fields that are already supplied by `*.11tydata.js` (layout, tags, permalink).
- Use `slug: "{{fields.<field>}}"` when the collection has no `title` field. `{{slug}}` can fall back to a random UUID.

### 8. Verify

```sh
bun run build
bun run typecheck
bun test
```

Check:

- `bun test` validates `admin/config.yml`.
- Front matter field names and CMS field names match.
- If you added a listing page, `_site/<name>/index.html` exists.
- If you added a detail page, `_site/<name>/<sample>/index.html` exists.

## Optional: custom ordering

If the default tag collection order is insufficient, add a collection in `eleventy.config.js`:

```js
eleventyConfig.addCollection("<name>sByField", (collection) =>
  collection
    .getFilteredByTag("<name>")
    .sort((a, b) => a.data.name.localeCompare(b.data.name)),
);
```

Then read `data.collections.<name>sByField` in the listing layout.