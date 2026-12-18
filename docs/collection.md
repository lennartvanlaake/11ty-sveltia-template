# Add a new collection

Create a new content type, e.g. `pets`. All files listed below must stay in sync.

## Steps

### 1. Create the directory data file

Create `<name>/<name>.11tydata.js`:

```js
/// pets/pets.11tydata.js
export default {
  layout: "layouts/pet.tsx",
  tags: ["pets"],
  permalink: (data) => `/pets/${data.page.fileSlug}/`,
};
```

- `tags: ["<name>"]` creates `collections.<name>` automatically. No `eleventy.config.js` change needed for simple listing.
- If the slug should come from a front matter field instead of the filename, use `data.<field>` instead of `data.page.fileSlug`.

### 2. Extend the types

Edit `_includes/types.ts`:

- Add any new fields to `CollectionItem["data"]` (e.g. `species?: string;`).
- Add any new fields to `PageData` (same fields).
- Add `<name>: CollectionItem[];` to `PageData["collections"]`.

### 3. Create the layout 

For a detail page we create `_includes/layouts/<name>.tsx`. Example:

```tsx
import { html } from "jsx-async-runtime";
import { Base } from "./base";
import type { PageData } from "../types";

export default function Pet(data: PageData) {
  return (
    <Base {...data} section="Pet">
      <h1>{data.name}</h1>
      {data.species && <p>{data.species}</p>}
      {html(data.content ?? "")}
    </Base>
  );
}
```

### 4. Add data for a page

Create `<name>/<slug>.md`:

```md
---
name: Rover
species: Dog
---
Rover is a friendly dog.
```

### 4a. Add list-page (if needed)

If you created a listing layout, create `pages/<name>s.md`:

```md
---
title: Pets
description: All pets.
layout: layouts/pets.tsx
permalink: /pets/index.html
eleventyNavigation:
  key: pets
  title: Pets
  order: 5
---
```


Do not create a separate Sveltia file collection for this page. The existing `pages` collection already edits it via the layout override in front matter.

### 5. Add the Sveltia CMS collection

Add to `admin/config.ts` under `collections:`:

```ts
{
  name: "pets",
  label: "Pets",
  label_singular: "Pet",
  folder: "pets",
  create: true,
  slug: "{{fields.name}}",
  fields: [
    { label: "Name", name: "name", widget: "string" },
    { label: "Species", name: "species", widget: "string" },
    { label: "Body", name: "body", widget: "markdown" },
  ],
},
```


Only include `image` and `imageAltText` when the image actually exists in `assets/img/` or is a valid external URL.
Rules:

- IMPORTANT: CMS field names must match Markdown front matter names exactly.
- Do not add fields that are already supplied by `*.11tydata.js` (layout, tags, permalink).
- Use `slug: "{{fields.<field>}}"` when the collection has no `title` field. Slug goes into the url.


### 6. Add the collection to the alignment test

Add an entry to `expectedCollections` in `tests/cms/alignment.test.ts`:

```ts
{
  name: "pets",
  folder: "pets",
  fields: ["name", "species", "body"],
  layout: "layouts/pets.tsx",
  dataFile: "pets/pets.11tydata.js",
},
```

The test validates the folder, fields, layout file, and data file all exist
and match the CMS config. Without this entry the test will fail.


## Verify

```sh
bun run build
bun run typecheck
bun test
```

Check:

- `bun test` validates `admin/collections.ts`.
- Front matter field names and CMS field names match.
- Check if the pages are rendered in `_site` based on their slug (`_site/pets/rover.html`)

## More info

- see `list-collections.md` for creating list-based pages
- see `advaned-collections.md` for more complex flows
