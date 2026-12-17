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
| `posts/` | Example blog post |
| `authors/` | Example author |
| `recipes/` | Example recipe |
| `pages/blog.md` | Blog listing page (no posts to list) |
| `pages/authors.md` | Authors listing page (no authors to list) |
| `pages/recipes.md` | Recipes listing page (no recipes to list) |
| `pages/search.md` | Search page (no content to search) |
| Corresponding nav entries | Removed from the listing pages' front matter |
| CMS collections for posts, authors, recipes | Removed from `admin/config.yml` |
| `pages` collection in `eleventy.config.js` | Only existed for search |
| `myAuthors` collection in `eleventy.config.js` | Only grouped posts by author |

### Kept unchanged

| Path | Reason |
|---|---|
| `pages/about.md` | Not example content; legitimate starting page |
| `pages/home.md` | Placeholder homepage you can adapt |
| `_includes/layouts/` | All layouts (needed for new content) |
| `_includes/components/` | All components (needed for new content) |
| `_includes/types.ts` | Type definitions (needed for new content) |
| `_includes/assets/css/site.css` | Styles |
| `eleventy.config.js` | Build config (minus example collections) |
| `admin/config.yml` | CMS config (minus example collections) |
| `docs/` | All documentation |
| `assets/img/` | Static assets directory |

## Recovering examples

If you're on `skeleton` and need a reference, switch to `main` temporarily to inspect any file:

```sh
git switch main
cat posts/hello-world.md  # read an example
git switch skeleton       # switch back
```