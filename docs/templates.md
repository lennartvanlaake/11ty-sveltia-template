# Templates (layouts and components)

Templates are TSX files that render to HTML at build time.

## Where templates live

| Directory | Purpose |
|---|---|
| `_includes/layouts/` | Full page layouts. Used as `layout: layouts/<name>.tsx` in front matter or directory data. |
| `_includes/components/` | Reusable UI pieces imported by layouts and other components. |

## Conventions

- Import `html` from `jsx-async-runtime` to render raw HTML or Markdown: `html(data.content ?? "")`.
- Use `{value}` for escaped text interpolation (JSX default). Use `html(content)` only for pre-rendered Markdown.
- Do not put template logic in `.md` files. Layout, URL, and tags belong in `*.11tydata.js`.
- Use TypeScript types from `_includes/types.ts`. Import `PageData` for layout props, `CollectionItem` for list items.
- Every layout receives the full `PageData` object. Spread it into `Base`: `<Base {...data} section="<name>">`.
- For third-party libraries (maps, charts), load the CSS via `@import` in a co-located `.css` file and the JS via `<script src="">` in the layout TSX (see `docs/frontend.md`).

## Adding a new layout

### 1. Create the layout file

```tsx
// _includes/layouts/custom.tsx
import { html } from "jsx-async-runtime";
import { Base } from "./base";
import type { PageData } from "../types";

export default function Custom(data: PageData) {
  return (
    <Base {...data} section="custom">
      <h1>{data.title}</h1>
      {html(data.content ?? "")}
    </Base>
  );
}
```

### 2. Reference it in front matter or directory data

```yaml
layout: layouts/custom.tsx
```

## Adding a new component

```tsx
// _includes/components/my-thing.tsx
type MyThingProps = {
  label: string;
};

export function MyThing({ label }: MyThingProps) {
  return <p>Hello, {label}</p>;
}
```

Import and use in layouts or other components:

```tsx
import { MyThing } from "../components/my-thing";
```

## Using the Base layout

The `Base` component wraps every page with the `<html>`, `<head>`, nav, and footer. Every layout should render its content inside `<Base>`:

```tsx
<Base {...data} section="blog">
  <!-- page content -->
</Base>
```

The `section` prop adds `data-current="<section>"` to the `<html>` element for CSS targeting.

## Verify

```sh
bun run build
bun run typecheck
```

Check that `_site/<path>/index.html` renders correctly.