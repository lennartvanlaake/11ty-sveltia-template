import type { CmsConfig } from "@sveltia/cms";

type CollectionEntry = NonNullable<CmsConfig["collections"]>[number];

// Regular pages — Markdown files in pages/.
// Layout and URL come from pages/pages.11tydata.js.
const pages = {
  name: "pages",
  label: "Pages",
  label_singular: "Page",
  folder: "pages",
  create: true,
  slug: "{{slug}}",
  fields: [
    { label: "Title", name: "title", widget: "string" },
    {
      label: "Description",
      name: "description",
      widget: "text",
      required: false,
    },
    {
      label: "Navigation",
      name: "eleventyNavigation",
      widget: "object",
      required: false,
      fields: [
        { label: "Key", name: "key", widget: "string" },
        { label: "Title", name: "title", widget: "string" },
        { label: "Order", name: "order", widget: "number", default: 999 },
      ],
    },
    {
      label: "Body",
      name: "body",
      widget: "markdown",
      hint: "Plain Markdown. Do not add template syntax here.",
    },
  ],
} satisfies CollectionEntry;

// Site settings live in _data/settings.json.
const settings = {
  name: "settings",
  label: "Settings",
  icon: "settings",
  files: [
    {
      file: "_data/settings.json",
      label: "Site Settings",
      name: "site",
      fields: [
        { label: "Site Title", name: "title", widget: "string" },
        { label: "Site Description", name: "description", widget: "text" },
        { label: "Site URL", name: "url", widget: "string" },
      ],
    },
  ],
} satisfies CollectionEntry;

export const collections = [pages, settings];