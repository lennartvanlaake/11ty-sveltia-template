# Polymorphism: different fields per variant

Two patterns for when content items of the same type need different data shapes.

## Page-level: layout as discriminator

Pages in `pages/` that need structured data a Markdown body can't express — a carousel with slides, a team page with member profiles, a gallery with image arrays.

### How it works

The `layout` field is the discriminator. Create a layout that reads front matter fields directly:

```tsx
// _includes/layouts/carousel.tsx
type Slide = { image: string; alt: string; caption?: string };

export default function CarouselPage(data: PageData) {
  const slides: Slide[] = (data as any).slides ?? [];
  return (
    <Base {...data} section="carousel">
      <h1>{data.title}</h1>
      {slides.map((s) => (
        <figure>
          <img src={s.image} alt={s.alt} />
          {s.caption && <figcaption>{s.caption}</figcaption>}
        </figure>
      ))}
    </Base>
  );
}
```

Create the page in `pages/` with all data in front matter:

```md
---
title: Gallery
layout: layouts/carousel.tsx
slides:
  - image: /assets/img/photo1.jpg
    alt: Sunset
    caption: Evening view
  - image: /assets/img/photo2.jpg
    alt: Mountains
---
```

The page stays in `pages/` and appears in `collections.pages` — only the layout changes.

### CMS: one collection, conditional fields

Add all variant fields to the single Pages CMS entry with `required: false` and use `condition` to show them only when the matching layout is selected:

```ts
fields: [
  { label: "Title", name: "title", widget: "string" },
  { label: "Layout", name: "layout", widget: "hidden", default: "layouts/page.tsx" },
  { label: "Body", name: "body", widget: "markdown", required: false },
  // Carousel — shown when layout is the carousel one:
  {
    label: "Slides", name: "slides", widget: "list", required: false,
    condition: { field: "layout", value: "layouts/carousel.tsx" },
    fields: [
      { label: "Image", name: "image", widget: "image" },
      { label: "Alt Text", name: "alt", widget: "string" },
      { label: "Caption", name: "caption", widget: "string", required: false },
    ],
  },
  // Team page — shown when layout is the team one:
  {
    label: "Members", name: "members", widget: "list", required: false,
    condition: { field: "layout", value: "layouts/team.tsx" },
    fields: [
      { label: "Name", name: "name", widget: "string" },
      { label: "Role", name: "role", widget: "string" },
    ],
  },
],
```

The `layout` field is `hidden` with a sensible default. An author creating a special page navigates to the file in the CMS and sets its layout — the editor then shows only the fields relevant to that layout.

### Rules

- Keep the page in `pages/` so it appears in `collections.pages`.
- Only the layout changes. Directory data (`pages/pages.11tydata.js`) still applies.
- Add fields to `_includes/types.ts` so they typecheck in layouts.

---

## Collection-level: business field as discriminator

When items share a collection tag but have different fields — e.g. cats and dogs are both "pets" but cats have `indoorOnly` and dogs have `walkingDistance`.

### How it works

**Directory data** — `pets/pets.11tydata.js` derives the layout from a `type` field:
```js
export default {
  tags: ["pet"],
  permalink: (data) => `/pets/${data.page.fileSlug}/`,
  eleventyComputed: {
    layout: (data) => `layouts/${data.type ?? "pet"}.tsx`,
  },
};
```

**Layout per variant** — separate layouts that each extend `Base`:
```tsx
// _includes/layouts/cat.tsx
export default function Cat(data: PageData) {
  return (
    <Base {...data} section="pet">
      <h1>{data.title ?? data.name}</h1>
      <p class="badge">Cat</p>
      {data.breed && <p>Breed: {data.breed}</p>}
      {data.indoorOnly && <p>Indoor only</p>}
      {html(data.content ?? "")}
    </Base>
  );
}
```

**CMS** — single collection, fields gated by a `type` select. The `layout` field stays hidden because it's derived:

```ts
{
  name: "pets",
  label: "Pets",
  label_singular: "Pet",
  folder: "pets",
  create: true,
  slug: "{{slug}}",
  fields: [
    { label: "Name", name: "name", widget: "string" },
    { label: "Type", name: "type", widget: "select", options: ["cat", "dog"] },
    { label: "Breed", name: "breed", widget: "string", required: false },
    // Cat-specific
    {
      label: "Indoor Only", name: "indoorOnly", widget: "boolean",
      condition: { field: "type", value: "cat" },
    },
    // Dog-specific
    {
      label: "Walking Distance", name: "walkingDistance", widget: "string",
      condition: { field: "type", value: "dog" },
    },
    { label: "Biography", name: "body", widget: "markdown", required: false },
  ],
}
```

The discriminator is `type`, not `layout`. Authors set `type: cat` or `type: dog` in the CMS — that drives the layout (via `eleventyComputed`) and which fields are visible (via `condition`).

### Rules

- Use `eleventyComputed` to derive layout from the discriminator field. Keeps `layout` hidden in CMS.
- Add the discriminator field + all variant fields to `_includes/types.ts`.
- Create one layout per variant value.
- The alignment test entry includes all variant fields.

---

## Collections without per-item detail pages

Some collections exist only to be listed on a parent page — e.g. a list of links, a pricing table. Items have no detail page of their own.

**Directory data** — omit `layout` and `permalink`:
```js
export default {
  tags: ["link"],
};
```

No detail page is rendered, but items are available in `collections.link` on listing pages:

```tsx
// _includes/layouts/links.tsx
export default function LinksPage(data: PageData) {
  return (
    <Base {...data} section="links">
      <ul>
        {data.collections.link.map((item) => (
          <li>
            <a href={item.data.url}>{item.data.label}</a>
          </li>
        ))}
      </ul>
    </Base>
  );
}
```

**CMS** — `slug` is still required by Sveltia; use `"{{slug}}"` and accept the auto-generated filename:
```ts
{
  name: "links",
  label: "Links",
  folder: "links",
  create: true,
  slug: "{{slug}}",
  fields: [
    { label: "Label", name: "label", widget: "string" },
    { label: "URL", name: "url", widget: "string" },
  ],
}
```

**Alignment test** — set `layout: null`:
```ts
{
  name: "links",
  folder: "links",
  fields: ["label", "url"],
  layout: null,
  dataFile: "links/links.11tydata.js",
},
```