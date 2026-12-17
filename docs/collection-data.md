# Collection with structured data only

Use this pattern when each item has structured front matter but **no Markdown body** (like recipes). The body field is not shown in the CMS. Follow the steps in `docs/collection.md` first, then apply these differences.

## Differences from base collection

### Directory data

Use `slugify` from helpers when the URL derives from a front matter field instead of the filename:

```js
// recipes/recipes.11tydata.js
import { slugify } from "../_data/helpers.js";

export default {
  layout: "layouts/recipe.tsx",
  tags: ["recipe"],
  permalink: (data) => `/recipes/${slugify(data.title)}/`,
  eleventyComputed: {
    description: (data) => data.description ?? `A recipe for ${data.title}.`,
  },
};
```

### Sample content

No `body` in front matter. All data is in structured fields:

```md
---
title: Foo Bars
description: A short example.
ingredients:
  - item: Foo
    amount: 2 cups
  - item: Bar
    amount: 1 cup
steps:
  - Mix foo and bar in a bowl.
  - Pour into a baking dish.
  - Bake until golden.
prepTime: 5 min
cookTime: 20 min
servings: 12
---
```

### Types

Add a type for structured sub-objects and extend both `CollectionItem["data"]` and `PageData`:

```ts
// _includes/types.ts
export type Ingredient = {
  item: string;
  amount: string;
};

// In CollectionItem["data"] and PageData:
ingredients?: Ingredient[];
steps?: string[];
prepTime?: string;
cookTime?: string;
servings?: number;
```

### Detail layout

Render structured data directly from front matter fields. The `html(data.content ?? "")` call can still be present but will render nothing since the body is empty.

### CMS collection

Do **not** include a `body` field. Use `widget: "list"` for arrays and `value_type: "int"` for numbers:

```yaml
  - name: "recipes"
    label: "Recipes"
    label_singular: "Recipe"
    folder: "recipes"
    create: true
    slug: "{{fields.title}}"
    fields:
      - { label: "Title", name: "title", widget: "string" }
      - label: "Ingredients"
        name: "ingredients"
        widget: "list"
        fields:
          - { label: "Item", name: "item", widget: "string" }
          - { label: "Amount", name: "amount", widget: "string" }
      - {
          label: "Steps",
          name: "steps",
          widget: "list",
          field: { label: "Step", name: "step", widget: "text" },
        }
      - { label: "Servings", name: "servings", widget: "number", value_type: "int" }
```

## Verify

```sh
bun run build
bun run typecheck
bun test
```

Check that all structured fields render correctly on the detail page.