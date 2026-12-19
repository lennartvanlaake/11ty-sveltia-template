# Client-side interactivity with Alpine.js

Alpine.js is included via a script tag in `<Head>` and available on every page. Use it for lightweight interactivity without a build step.

## Where Alpine attributes go

Alpine directives (`x-data`, `x-show`, `x-on`, `x-model`, `x-text`, `x-cloak`, etc.) belong in TSX layouts and components only — never in `.md` front matter or Markdown content.

Always add `x-cloak` to elements that should be hidden until Alpine initialises. The CSS rule `[x-cloak] { display: none !important; }` is already in `site.css`.

For a quick reference of available directives and patterns, see `docs/alpine.md`.

## Examples in this repo

Live examples of each pattern below can be found in `docs/example_site/` (layouts in `_includes/layouts/`, components in `_includes/components/`, search page in `pages/search.md`).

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