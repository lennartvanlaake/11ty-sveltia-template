# Client-side interactivity with Alpine.js

Alpine.js is included via a script tag in `<Head>` and available on every page. Use it for lightweight interactivity without a build step.

## Where Alpine attributes go

Alpine directives (`x-data`, `x-show`, `x-on`, `x-model`, `x-text`, `x-cloak`, etc.) belong in TSX layouts and components only — never in `.md` front matter or Markdown content.

Always add `x-cloak` to elements that should be hidden until Alpine initialises. The CSS rule `[x-cloak] { display: none !important; }` is already in `site.css`.

For a quick reference of available directives and patterns, see `docs/alpine.md`.

## Examples in this repo

### Mobile nav toggle

`_includes/components/nav.tsx` — A hamburger icon toggles the nav list visibility.

```tsx
<nav x-data="{ open: false }">
  <span x-on:click="open = !open" x-text="open ? '✕' : '☰'"></span>
  <ul class="nav-links" x-bind:class="open ? 'nav-open' : ''">
    ...
  </ul>
</nav>
```

### Recipe step reveal

`_includes/layouts/recipe.tsx` — Each step is clickable to reveal hidden detail text.

```tsx
<li x-data="{ open: false }" x-on:click="open = !open">
  <span class="fold-triangle" x-text="open ? '▾' : '▸'"></span>
  <span x-show="!open" x-cloak>{step}</span>
  <div x-show="open" x-cloak>
    <p>{step}</p>
    <p class="step-detail">Hidden detail for step {i + 1}.</p>
  </div>
</li>
```

### Omni-search

`_includes/components/omni-search.tsx` and `pages/search.md` — Client-side search across all content types.

The search index is embedded as a JSON script tag, and Alpine filters results as the user types.

## Adding a new Alpine feature

1. Add `x-data="{ ... }"` to the root element that needs state.
2. Use `x-on:click`, `x-model`, or other directives to handle interactions.
3. Use `x-show` with `x-cloak` for conditional visibility.
4. Add any required CSS to `_includes/assets/css/site.css`.

## Verify

```sh
bun run build
bun run typecheck
```

Check that the interactive feature works in the browser.

## Using third-party libraries (non-Alpine)

For heavier client-side libraries (maps, charts, rich embeds), load the library only on the pages that need it by adding `<script>` and `<link>` tags directly in the layout TSX file. The library is not bundled — it loads from a CDN at runtime.

### Pattern

1. Load the library's CSS via a `<link rel="stylesheet">` tag in the layout TSX.
2. Load the library JS via a `<script src="...">` tag in the layout TSX.
3. Initialise the library in an inline `<script>` (no `DOMContentLoaded` needed — the script runs after the div and library are loaded).

```tsx
// _includes/layouts/<name>.tsx
import { html } from "jsx-async-runtime";
import { Base } from "./base";
import type { PageData } from "../types";

export default function Custom(data: PageData) {
  return (
    <Base {...data} section="custom">
      <link
        rel="stylesheet"
        href="https://unpkg.com/some-library@1.2.3/dist/library.css"
      />

      <div id="my-widget"></div>

      <script src="https://unpkg.com/some-library@1.2.3/dist/library.min.js"></script>
      <script>
        {html(`
          SomeLibrary.init("#my-widget", { option: "${data.someField}" });
        `)}
      </script>
    </Base>
  );
}
```

### Example: Leaflet map on author pages

`_includes/layouts/author.tsx` demonstrates this with a Leaflet map:

- **CSS**: `<link rel="stylesheet" href="...">` in the layout (not `@import` in CSS — see warning in `docs/styling.md`)
- **JS**: `<script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js">` in the layout
- **Init**: Inline script reads `data.latitude` / `data.longitude` from the author's front matter and creates a `L.map()` with a marker
- **Conditional**: The map only renders when the author has coordinates set

### When to use this vs Alpine

| Alpine | External library |
|---|---|
| Lightweight interactivity (toggles, filters, search) | Heavy feature (maps, charts, carousels, rich editors) |
| No extra network request | Library loaded from CDN on demand |
| State managed with `x-data` | State managed by library API |
| Works on every page (global Alpine CDN) | Loaded only on specific pages |