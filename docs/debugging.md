# Debugging

Common issues and how to fix them.

## Build errors

### `Expected ">" but found "."`

Bun's TSX parser does not support dots in HTML attribute names (e.g. `x-on:click.outside`, `:key`). Workaround: use `html()` from `jsx-async-runtime` to render the attribute as a raw string:

```tsx
{html(`<ul x-show="open" x-cloak x-on:click.outside="open = false">`)}
{/* ... JSX children ... */}
{html("</ul>")}
```

### `html is not defined`

The `html` function from `jsx-async-runtime` must be imported in every file that uses it. Add:

```ts
import { html } from "jsx-async-runtime";
```

### Template not updating after changes

TSX templates are cached by content hash. If changes aren't reflected, the hash didn't change (e.g. only whitespace changed). Delete `.cache/tsx/` and rebuild:

```sh
rm -rf .cache/tsx
bun run build
```

## Content errors

### Page not found at expected URL

Check the `permalink` in the directory data file (`<name>/<name>.11tydata.js`). The URL pattern must match the folder structure.

### Listing page is empty

The listing layout reads `data.collections.<tag>`. Ensure:

1. The content files have `tags: ["<tag>"]` in their directory data.
2. The layout uses the correct collection name.
3. The types include the collection in `PageData["collections"]`.

### CMS fields don't save

CMS field names in `admin/config.ts` must match front matter field names exactly. Compare the `name:` value in the config with the key in the Markdown file.

### CMS collection not showing in editor

Each CMS collection must reference an existing folder. Verify the `folder:` path in `admin/config.ts` exists and matches the content directory.

### "No results found" on search page

The search page reads `data.collections.pages`. If the `pages` collection is not registered in `eleventy.config.js`, the search index will be empty.

## TypeScript errors

### Property 'X' does not exist on type 'PageData'

Add the missing field to `_includes/types.ts` in both `PageData` and `CollectionItem["data"]`.

### Property 'X' is possibly 'undefined'

Use optional chaining or a fallback:

```ts
data.steps?.map(...)           // skip if undefined
(data.steps ?? []).map(...)    // use empty array as fallback
```

## General

### Tests fail after CMS changes

`bun test` runs CMS config alignment checks and link-integrity checks on `_site/`. Common failures from the CMS side:

- Missing required fields in a collection.
- Invalid widget type.
- Mismatched `value_type` for number fields.

### `_site/` is out of date

Always rebuild after changes:

```sh
bun run build
```

Never edit `_site/` directly — it is overwritten on every build.