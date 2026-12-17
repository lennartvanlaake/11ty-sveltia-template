# Collection that references another collection

Use this pattern when a content type references items from another collection (like authors referenced by posts). Follow the steps in `docs/collection.md` first, then apply these differences.

## Differences from base collection

### Directory data

Use `slugify` from helpers for human-name-based URLs. Set a computed `title` and `description`:

```js
// authors/authors.11tydata.js
import { slugify } from "../_data/helpers.js";

export default {
  layout: "layouts/author.tsx",
  tags: ["author"],
  permalink: (data) => `/authors/${slugify(data.name)}/`,
  eleventyComputed: {
    title: (data) => data.name,
    description: (data) => `Posts by ${data.name}.`,
  },
};
```

### Sample content

Use `name` instead of `title` as the display identifier:

```md
---
name: Jane Doe
---
Jane is a writer.
```

### Type extensions

Add the `name` field to `CollectionItem["data"]` and `PageData`:

```ts
// _includes/types.ts
name?: string;
```

### CMS collection

Use `name` as the display field. Do not include a `title` field:

```yaml
  - name: "authors"
    label: "Authors"
    label_singular: "Author"
    folder: "authors"
    create: true
    slug: "{{slug}}"
    fields:
      - { label: "Name", name: "name", widget: "string" }
      - {
          label: "Description",
          name: "body",
          widget: "markdown",
        }
```

### Referencing from another collection

In the collection that references this one (e.g. `posts`), use `widget: "relation"`:

```yaml
  - fields:
      - {
          label: "Author",
          name: "author",
          widget: "relation",
          collection: "authors",
          value_field: "name",
        }
```

The referencing field name in front matter (`author`) must match the field name in the reference collection (`name`).

### Grouping by relation in Eleventy

Add a collection in `eleventy.config.js` to group items by the related field:

```js
eleventyConfig.addCollection("myAuthors", (collection) => {
  const posts = collection.getFilteredByGlob("posts/*.md");
  return posts.reduce((authors, post) => {
    const author = post.data.author;
    if (!author) return authors;
    if (!authors[author]) authors[author] = [];
    authors[author].push(post);
    return authors;
  }, {});
});
```

Then in the detail layout, access `data.collections.myAuthors[data.name]` to list related items.

## Verify

```sh
bun run build
bun run typecheck
bun test
```

Check that:

- The referenced collection page exists and renders.
- The referencing collection's items correctly show the relationship.
- The CMS relation widget shows the correct options.