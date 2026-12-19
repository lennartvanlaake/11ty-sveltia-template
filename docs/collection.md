# Add a new collection

Create a new content type, e.g. `pets`. All files listed below must stay in sync.

For working examples of each collection type, see `docs/example_site/` — it contains a complete set of posts, recipes (structured data), and authors (relation).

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

If you want a page that lists all items in this collection (e.g. `/pets/`),
see [`list-collections.md`](list-collections.md).

### 5. Add the Sveltia CMS collection

Add to `admin/collections.ts` under `collections:`:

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

- IMPORTANT: CMS field names must match Markdown front matter names exactly.
- Do not add fields that are already supplied by `*.11tydata.js` (layout, tags, permalink).
- Use `slug: "{{slug}}"` (filename-derived) when filenames are meaningful identifiers.   Use `slug: "{{fields.<field>}}"` when a front matter field (e.g. `name`) should drive the URL. Slug goes into the permalink.

### 6. Add the collection to the alignment test

Add an entry to `expectedCollections` in `tests/alignment.test.ts`:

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

For more complex collection setups — relations, file-based collections,
polymorphic variants, or collections without detail pages — see
[`advanced-collections.md`](advanced-collections.md) and
[`polymorphism.md`](polymorphism.md).

## Verify

```sh
bun run build
bun run typecheck
bun test
```

Check:

- `bun test` validates CMS config alignment **and** checks for broken links in the built site.
- Front matter field names and CMS field names match.
- Check if the pages are rendered in `_site` based on their slug (`_site/pets/rover.html`)


