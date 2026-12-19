# ArtStuTemp

ArtStuTemp is a static site template optimized for stupid language models. The structure, conventions, and tooling are chosen to minimize ambiguity — flat content hierarchy, typed layouts, constrained configuration — so weaker models produce correct, consistent output without hallucinating paths, imports, or syntax.

Built with [Eleventy](https://www.11ty.dev/), [TSX](https://github.com/mdubroff/jsx-async-runtime) layouts, [Sveltia CMS](https://github.com/sveltia/sveltia-cms), and [Alpine.js](https://alpinejs.dev/).

## Quick start

```bash
bun install
bun run build       # build site → _site/
bun run serve       # build + local server at localhost:8080
bun run typecheck   # TypeScript type checking
bun run test        # run tests
```

## Project structure

| Path | Purpose |
|---|---|
| `pages/` | Markdown content files (one file = one page) |
| `_includes/layouts/` | TSX layout components |
| `_includes/assets/` | CSS, images, other static assets |
| `admin/config.yml` | Sveltia CMS configuration |
| `docs/` | Detailed guides for common tasks |

## Adding content

- **New page** — Create a `.md` file in `pages/` with front matter. See [`docs/add-page.md`](docs/add-page.md).
- **New content type** — Create a directory, `.11tydata.js`, types, layout, and CMS entry. See [`docs/collection.md`](docs/collection.md).
- **New layout** — Add a `.tsx` file in `_includes/layouts/`. See [`docs/templates.md`](docs/templates.md).

## Scripts

| Command | What it does |
|---|---|
| `bun run build` | Build the site with Eleventy |
| `bun run serve` | Build + watch + local development server |
| `bun run typecheck` | TypeScript type checking (`tsc --noEmit`) |
| `bun run test` | Run tests (CMS config alignment, link validation) |
| `bun run check` | Build + test |
| `bun run debug` | Build with verbose debug output |

## License

MIT