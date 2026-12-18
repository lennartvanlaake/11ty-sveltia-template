# Styling

Styles are inlined into `<head>` as `<style>` tags at build time. There are three tiers, each with a different scope.

## Tier 1: Global styles

`_includes/assets/css/site.css` — loaded by the `<Head>` component on every page. Use this for base element styles, custom properties, and layout grid.

## Tier 2: Layout styles

`_includes/layouts/<name>.css` — loaded by the corresponding layout TSX file. Scope styles to that page type by nesting under `[data-current="<section>"]` or a class on the layout's wrapper element.

## Tier 3: Component styles

`_includes/components/<name>.css` — loaded by whichever layout or component uses that component. Keep these self-contained so they can be dropped into any layout without side effects.

## Loading CSS in TSX

Use the `loadCss` helper from `_includes/lib/css.ts`:

```ts
import { loadCss } from "../lib/css";

// At module scope (read once per build):
const css = loadCss("_includes/layouts/<name>.css");

// Or inside a component for dev-mode reactivity:
const css = loadCss("_includes/assets/css/site.css");
```

## When to use each tier

| Tier | File location | Scope | Use for |
|---|---|---|---|
| Global | `_includes/assets/css/site.css` | Every page | Custom properties, reset, typography, nav, footer |
| Layout | `_includes/layouts/<name>.css` | One page type | Page-specific sections, hero, grids |
| Component | `_includes/components/<name>.css` | One component | Self-contained widgets (search, cards, maps) |

## Adding a new style

1. **Global** — add the rule to `_includes/assets/css/site.css`.
2. **Layout-specific** — create `_includes/layouts/<name>.css` and import it in the layout TSX via `loadCss`.
3. **Component-specific** — create `_includes/components/<name>.css` and import it where the component is used via `loadCss`.

CSS is re-read on every build. Restart `bun run serve` to pick up changes.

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
