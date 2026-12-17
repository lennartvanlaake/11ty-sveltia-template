# Collection with a Markdown body

Use this pattern when each item has a Markdown body field (like blog posts). Follow the steps in `docs/collection.md` first, then apply these differences.

## Differences from base collection

### Directory data

The tag and folder name determine the URL prefix. Example for `posts`:

```js
// posts/posts.11tydata.js
export default {
  layout: "layouts/post.tsx",
  tags: ["post"],
  permalink: (data) => `/posts/${data.page.fileSlug}/`,
};
```

### Sample content

Include a `summary` and a `body` (Markdown content):

```md
---
title: Hello World
date: 2025-01-01
author: Jane Doe
summary: A short summary of the post.
image: /assets/img/photo.jpg
imageAltText: Descriptive alt text.
---

This is the post body. **Markdown** is supported.
```

### Type extensions

Add fields to `CollectionItem["data"]` and `PageData`. Example from posts:

```ts
// _includes/types.ts
title?: string;
summary?: string;
author?: string;
image?: string;
imageAltText?: string;
```

### Detail layout

Render the Markdown body with `html(data.content ?? "")` and use `PostList` or similar to link to related items.

### CMS collection

Include a `body` field with `widget: "markdown"` and any metadata fields like `date`, `author`, `summary`:

```yaml
  - name: "posts"
    label: "Posts"
    label_singular: "Post"
    folder: "posts"
    create: true
    slug: "{{slug}}"
    fields:
      - { label: "Title", name: "title", widget: "string" }
      - { label: "Publish Date", name: "date", widget: "datetime" }
      - { label: "Body", name: "body", widget: "markdown" }
```

## Verify

```sh
bun run build
bun run typecheck
bun test
```

Check that the body Markdown renders as HTML in the output.