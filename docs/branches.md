# Branch strategy

This repo has two branches:

| Branch | Purpose |
|---|---|
| `main` | Full template with example content (posts, authors, recipes). Use this to explore the template or as a starting point. |
| `skeleton` | Cleaned-up starting point without example content. Use this when building a new site from scratch. |

## Switching branches

```sh
git switch skeleton
```

To switch back:

```sh
git switch main
```

## What's different on `skeleton`

The skeleton branch removes all example content but keeps the infrastructure intact.

### Removed

| Path | Reason |
|---|---|
| `posts/`, `authors/`, `recipes/` | Example content folders |
| `pages/blog.md`, `pages/authors.md`, `pages/recipes.md`, `pages/search.md`, `pages/about.md` | Example listing pages |
| `_includes/layouts/author.tsx`, `authors.tsx`, `blog.tsx`, `post.tsx`, `recipe.tsx`, `recipes.tsx` | Unused example layouts |
| `_includes/components/back-link.tsx`, `post-list.tsx`, `omni-search.tsx` | Unused example components |
| CMS collections for posts, authors, recipes | Removed from `admin/config.yml` |
| `pages`, `myAuthors` collections | Removed from `eleventy.config.js` |
| `assets/img/jane-doe.*` | Example images |

### Kept unchanged

| Path | Reason |
|---|---|
| `pages/home.md` | Minimal homepage (no body, no nav link) |
| `_includes/layouts/base.tsx`, `page.tsx` | Core page layout |
| `_includes/components/nav.tsx`, `footer.tsx`, `head.tsx` | Core components (all minimal, no content steering) |
| `_includes/types.ts` | Stripped to only used types |
| `_includes/assets/css/site.css` | Bare styles (no example-specific CSS) |
| `eleventy.config.js` | Build config (minus example collections) |
| `admin/config.yml` | CMS config (pages + settings only) |
| `docs/` | All documentation |

## Recovering examples

If you're on `skeleton` and need a reference, switch to `main` temporarily to inspect any file:

```sh
git switch main
cat posts/hello-world.md  # read an example
git switch skeleton       # switch back
```