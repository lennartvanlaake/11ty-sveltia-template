# Styling

All styles are in a single CSS file inlined into `<head>`.

## Where styles live

`_includes/assets/css/site.css` — The only CSS file. It is read at build time and inlined into every page via `<style>` in the `<Head>` component.

## Conventions

- Change CSS custom properties at the top of the file to adapt the template to a new brand.
- Use `--` custom properties for colours, spacing, and radii.
- Target elements by semantic HTML elements and attributes (`[aria-current]`, `[data-current]`) rather than adding classes when possible.
- Styles are global. Use specific selectors to avoid conflicts.

## Adding a new style

Add your rule to `_includes/assets/css/site.css`. Run the build afterwards:

```sh
bun run build
```

The CSS is re-read on every build, so changes take effect immediately. If using `bun run serve`, restart the server to pick up CSS changes.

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