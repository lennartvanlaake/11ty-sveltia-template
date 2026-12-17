# Adding assets (images, files)

Static files (images, PDFs, etc.) go in `assets/` and are copied to `_site/` unchanged.

## Where assets live

| Path | Purpose |
|---|---|
| `assets/img/` | Images referenced by content and templates |
| `assets/` (root) | Any other static files |

Files placed inside `assets/` are copied to `_site/assets/` during build. The `addPassthroughCopy("assets/img")` in `eleventy.config.js` handles this.

## Adding an image

Place the file in `assets/img/`. Reference it in front matter or templates with the `/assets/img/` prefix:

```md
image: /assets/img/my-photo.jpg
```

Supported formats: any file that browsers can display (jpg, png, svg, webp, avif). SVGs work well for placeholders and icons.

## Using images in content

Images referenced in front matter are rendered by the layout template — they are **not** embedded in Markdown body text. The layout handles the `<img>` tag with appropriate attributes (loading, alt text).

If an image must appear inside Markdown body content, use standard Markdown syntax:

```md
![Alt text](/assets/img/photo.jpg)
```

## Adding other file types

Place any non-image file directly in `assets/`:

```
assets/files/report.pdf
```

Reference it with `/assets/files/report.pdf`. If you add a new subdirectory (e.g. `assets/files/`), you may need to add a passthrough copy rule in `eleventy.config.js`:

```js
eleventyConfig.addPassthroughCopy("assets/files");
```

## Verify

```sh
bun run build
```

Check that `_site/assets/<path>` exists.