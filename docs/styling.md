# Styling

CSS lives in three tiers, each with a clear scope. No CSS preprocessor or bundler is needed — files are plain `.css` read at build time and inlined as `<style>` tags.

## Where styles live

| Path | Scope | Inlined on |
|---|---|---|
| `_includes/assets/css/site.css` | Global (reset, typography, layout, nav) | Every page |
| `_includes/layouts/<name>.css` | Per-layout (page-type-specific) | Pages using that layout |
| `_includes/components/<name>.css` | Per-component (reusable UI) | Pages using a layout that imports the component's CSS |
| Inline `<style>` in a TSX file | One-off (single use, no reuse) | That one page |

## Tier 1: global styles (`site.css`)

`site.css` is read by `_includes/components/head.tsx` on every build and inlined into the `<head>` of every page.

**Put here:** reset, typography, design tokens, nav, footer, shared utility classes.

**Do NOT put here:** styles that only apply to one page type or one component.

## Tier 2: per-layout styles (`_includes/layouts/<name>.css`)

Create a `.css` file next to the layout TSX file. Read it at build time and emit it as a `<style>` tag inside the layout:

```tsx
// _includes/layouts/<name>.tsx
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { html } from "jsx-async-runtime";
import { Base } from "./base";
import type { PageData } from "../types";

const css = readFileSync(
  join(process.cwd(), "_includes/layouts/<name>.css"),
  "utf8",
);

export default function Custom(data: PageData) {
  return (
    <Base {...data} section="custom">
      <style>{css}</style>
      {/* page content */}
    </Base>
  );
}
```

**Put here:** styles unique to this layout (e.g. recipe fold/reveal steps, post metadata layout).

## Tier 3: per-component styles (`_includes/components/<name>.css`)

Same pattern as layouts. Create a `.css` file next to the component, then import it in the layout that uses the component:

```tsx
// _includes/layouts/<name>.tsx
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { MyComponent } from "../components/my-component";

const css = readFileSync(
  join(process.cwd(), "_includes/components/my-component.css"),
  "utf8",
);

export default function Custom(data: PageData) {
  return (
    <Base {...data} section="custom">
      <style>{css}</style>
      <MyComponent />
    </Base>
  );
}
```

If a component is used by multiple layouts, either:
- Import its CSS in each consuming layout (the `<style>` is duplicated in each page's HTML — acceptable for small components).
- Move its styles to `site.css` if the component is truly global (like `nav`).

## Convention: class prefixes to avoid collisions

Since all styles are global (no CSS scoping), prefix component classes to prevent name clashes.

### Component prefix (BEM-like)

Name all classes for a component with the component name:

```css
/* _includes/components/post-list.css */
.post-list { display: grid; gap: 1rem; }
.post-list__item { background: var(--secondary); }
.post-list__title { font-size: 1.1rem; }
```

```tsx
export function PostList({ posts }) {
  return (
    <section class="post-list">
      {posts.map(post => (
        <article class="post-list__item">
          <h3 class="post-list__title">{post.data.title}</h3>
        </article>
      ))}
    </section>
  );
}
```

### Section attribute (`data-current`)

The `Base` layout passes `data-current="<section>"` on the `<html>` element. Use it for page-section-level overrides without adding classes:

```css
/* scoped to all pages with section="blog" */
[data-current="blog"] .post-list__title {
  font-family: serif;
}
```

The `section` value comes from the second argument to `<Base>` in each layout:
```tsx
<Base {...data} section="blog">  <!-- data-current="blog" -->
```

## Adding new styles

1. Decide the scope (global / layout / component).
2. Create or edit the appropriate `.css` file.
3. If creating a new `.css` file, add `readFileSync` import + `<style>` tag to the TSX file that owns it.
4. Run the build:

```sh
bun run build
```

If using `bun run serve`, restart the server to pick up CSS changes (CSS files are re-read on every build, but the dev server's file watcher may not detect new files).

## Design tokens

| Token | Default | Usage |
|---|---|---|
| `--primary` | `#2e51ed` | Links, accents, borders |
| `--secondary` | `#ffffff` | Card backgrounds |
| `--background` | `#f1f1f1` | Page background |
| `--text` | `#1b1b1b` | Body text |
| `--radius` | `0.25rem` | Border radius |

## Verify

```sh
bun run build
```

Check that the page renders with the updated styles in the browser.

## Files affected

- `_includes/assets/css/site.css` — global styles (always exists)
- `_includes/layouts/<name>.css` — new co-located layout CSS (if adding per-layout styles)
- `_includes/components/<name>.css` — new co-located component CSS (if adding per-component styles)
- The TSX file that owns the CSS — add `readFileSync` import and `<style>` tag

## Warning: do not use `@import` in co-located `<style>` tags

`@import url(...)` inside an inline `<style>` tag is unreliable when that `<style>` tag is rendered outside `<head>` (e.g. inside `<main>`). Some browsers ignore it because the stylesheet is not in the document head.

If you need to load an external CSS file (e.g. a library stylesheet), use a `<link rel="stylesheet">` tag directly in the TSX layout instead:

```tsx
<link
  rel="stylesheet"
  href="https://unpkg.com/some-library@1.2.3/dist/library.css"
/>
```

The `<link>` tag works anywhere in the HTML body and is the standard pattern for external library CSS (see `docs/frontend.md`).