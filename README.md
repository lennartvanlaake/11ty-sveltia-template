
# ArtStuTemp (Artificual Stupidity Template)

<img width="256" height="256" alt="weird horse" src="https://github.com/user-attachments/assets/78e90a89-7f16-4855-ad33-4a4bc139e48a" />


Writing proper frontend code is hard enough for semi-intelligent humans. It is even harder for stupid LLMs. Too many options and a lot of the are horrible. WordPress and friends are insecure, slow, expensive and annoying. React's use<whatever> makes my eyeballs hurt. 

ArtStuTemp seeks to give our dumb little assistants a fighting chance at making websites that are reasonable to maintain, decently structured and easy to host in a secure and cheap way. Yes, Claude Fable can probably do all of this in one prompt, but money is expensive. I'd like to give our little laptop-gremlins a chance at making semi-decent websites for your resume or your grandma's bridge club. 

Built with [Eleventy](https://www.11ty.dev/), [TSX](https://github.com/mdubroff/jsx-async-runtime) layouts, [Sveltia CMS](https://github.com/sveltia/sveltia-cms), and [Alpine.js](https://alpinejs.dev/).

- Sveltia: Git based CMS. Open source. Stable. Git based = free hosting
- TSX: Allows use of components while avoiding React complexities. Allows for strict type checks
- 11ty: Filesystem based = less config to take care off. Stable. Fast
- Alpine.jS: Quick and easy client-side JS. Small bundle. Flexible enough to make all sorts of fancy things.

Point your agent at AGENTS.md and give it a spin.

If you are curious about local AI and want to get up and running quickly, download a server (such as LmStudio[https://lmstudio.ai/download], llama.cpp[https://llama-cpp.com/] or llamafile [https://docs.mozilla.ai/llamafile]) and an agent harness (for instance Pi[https://pi.dev]) and link them (see for instance this[https://patloeber.com/gemma-4-pi-agent])

## Important

This repo will only work with `bun`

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

## AI usage

I have used DeepSeek Flash for many of the coding/refacotring tasks. Architectural choises are mine.

## License

MIT
