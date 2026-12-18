# Branch strategy

This repo has two branches:

| Branch | Purpose |
|---|---|
| `main` | Clean starting point without example content. Use this when building a new site from scratch. |
| `examples` | Full template with example content (posts, authors, recipes, Alpine demos). Switch here to see patterns in action. |

## Switching branches

```sh
git switch examples
```

To switch back:

```sh
git switch main
```

## What's different on `main` (vs `examples`)

The main branch removes all example content but keeps the infrastructure intact.

### Removed

| Path | Reason |
|---|---|
| `posts/`, `authors/`, `recipes/` | Example content folders |
| `pages/blog.md`, `pages/authors.md`, `pages/recipes.md`, `pages/search.md`, `pages/about.md` | Example listing pages |
| `_includes/layouts/author.tsx`, `authors.tsx`, `blog.tsx`, `post.tsx`, `recipe.tsx`, `recipes.tsx` | Unused example layouts |
| `_includes/components/back-link.tsx`, `post-list.tsx`, `omni-search.tsx` | Unused example components |
| CMS collections for posts, authors, recipes | Removed from `admin/config.ts` |
| `pages`, `myAuthors` collections | Removed from `eleventy.config.js` |
| `assets/img/jane-doe.*` | Example images |

### Kept unchanged

| Path | Reason |
|---|---|
| `pages/home.md` | Minimal homepage (no body, no nav link) |
| `_includes/layouts/base.tsx`, `page.tsx` | Core page layout |
| `_includes/components/nav.tsx`, `footer.tsx`, `head.tsx` | Core components (all minimal, no content steering) |
| `_includes/types.ts` | Stripped to only used types |
| `_includes/assets/css/site.css` | Minimal defaults only |
| `eleventy.config.js` | Build config (minus example collections) |
| `admin/config.ts` | CMS config (pages + settings only) |
| `docs/` | All documentation |

## Recovering examples

If you need a reference, switch to `examples` temporarily:

```sh
git switch examples
cat posts/hello-world.md  # read an example
git switch main           # switch back
```

You can copy specific examples using
```sh
git restore --source examples <filename>
```



