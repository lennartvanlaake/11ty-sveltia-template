
## Complex data

For a full reference example of structured data, see `docs/example_site/recipes/`
and `docs/example_site/_includes/layouts/recipe.tsx`. For polymorphic variants,
see [`polymorphism.md`](polymorphism.md).

**Directory data** — use `slugify` for URL from title:

```js
import { slugify } from "../_data/helpers.js";
export default {
  layout: "layouts/<name>.tsx",
  tags: ["<name>"],
  permalink: (data) => `/<name>/${slugify(data.title)}/`,
};
```

**Sample content** 

```md
---
title: Foo Bars
ingredients:
  - item: Foo
    amount: 2 cups
steps:
  - Mix and bake.
---
```

**Types** — add sub-types for structured data:

```ts
export type Ingredient = { item: string; amount: string; };
// In CollectionItem["data"] and PageData:
ingredients?: Ingredient[];
steps?: string[];
```

**CMS** — no `body` field; use `widget: "list"` for arrays:

```yaml
- { label: "Title", name: "title", widget: "string" }
- label: "Ingredients"
  name: "ingredients"
  widget: "list"
  fields:
    - { label: "Item", name: "item", widget: "string" }
    - { label: "Amount", name: "amount", widget: "string" }
- label: "Steps"
  name: "steps"
  widget: "list"
  field: { label: "Step", name: "step", widget: "text" }
```

**Layout** — render structured fields directly in TSX; `html(data.content ?? "")` renders nothing since body is empty.


## Relations (authors, categories)

For a full reference example of relations, see `docs/example_site/authors/` and `docs/example_site/posts/`.

Differences from the base steps above:

**Directory data** — use `slugify`, computed title from `name`:

```js
import { slugify } from "../_data/helpers.js";
export default {
  layout: "layouts/<name>.tsx",
  tags: ["<name>"],
  permalink: (data) => `/<name>/${slugify(data.name)}/`,
  eleventyComputed: {
    title: (data) => data.name,
    description: (data) => `Posts by ${data.name}.`,
  },
};
```

**Sample content** — use `name` instead of `title`:

```md
---
name: Jane Doe
---
Jane is a writer.
```

**Types** — add `name?: string;` to both `CollectionItem["data"]` and `PageData`.

**CMS** — use `name` as identifier, no `title` field:

```yaml
- { label: "Name", name: "name", widget: "string" }
- { label: "Bio", name: "body", widget: "markdown" }
```

**Referencing from another collection** — use `widget: "relation"`:

```yaml
- { label: "Author", name: "author", widget: "relation",
    collection: "authors", value_field: "name" }
```

**Grouping by relation** — add collection in `eleventy.config.js` to group items by the related field (see `docs/config.md` for the pattern).


For polymorphic collections (different fields per variant like cats/dogs) and
collections without per-item detail pages, see [`polymorphism.md`](polymorphism.md).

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
