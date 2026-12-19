import type { CmsConfig } from "@sveltia/cms";

type CollectionEntry = NonNullable<CmsConfig["collections"]>[number];

// Blog posts — Markdown files in posts/.
// Layout, URL, and the internal "post" tag come from posts/posts.11tydata.js.
const posts = {
  name: "posts",
  label: "Posts",
  label_singular: "Post",
  folder: "posts",
  create: true,
  slug: "{{slug}}",
  fields: [
    { label: "Title", name: "title", widget: "string" },
    { label: "Publish Date", name: "date", widget: "datetime" },
    {
      label: "Author",
      name: "author",
      widget: "relation",
      collection: "authors",
      value_field: "name",
    },
    {
      label: "Summary",
      name: "summary",
      widget: "text",
      required: false,
      hint: "Optional one-sentence summary shown above the post body.",
    },
    {
      label: "Image",
      name: "image",
      widget: "image",
      required: false,
      hint: "Optional image uploaded to assets/img.",
    },
    {
      label: "Image Alt Text",
      name: "imageAltText",
      widget: "string",
      required: false,
      hint: "Describe the image for screen readers.",
    },
    { label: "Body", name: "body", widget: "markdown" },
  ],
} satisfies CollectionEntry;

// Regular pages — Markdown files in pages/.
// Layout and URL come from pages/pages.11tydata.js.
// One-off pages with different data shapes (carousels) use
// conditional fields gated by the layout field.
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
      label: "Layout",
      name: "layout",
      widget: "hidden",
      default: "layouts/page.tsx",
    },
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
      required: false,
    },
    // Carousel slides — shown when layout is layouts/carousel.tsx
    {
      label: "Slides",
      name: "slides",
      widget: "list",
      required: false,
      condition: { field: "layout", value: "layouts/carousel.tsx" },
      fields: [
        { label: "Image", name: "image", widget: "image" },
        { label: "Alt Text", name: "alt", widget: "string" },
        {
          label: "Caption",
          name: "caption",
          widget: "string",
          required: false,
        },
      ],
    },
  ],
} satisfies CollectionEntry;

// Authors — Markdown files in authors/.
// The post author field references this collection by display name.
const authors = {
  name: "authors",
  label: "Authors",
  label_singular: "Author",
  icon: "person",
  folder: "authors",
  create: true,
  slug: "{{slug}}",
  fields: [
    { label: "Name", name: "name", widget: "string" },
    {
      label: "Image",
      name: "image",
      widget: "image",
      required: false,
      hint: "Optional author photo.",
    },
    {
      label: "Latitude",
      name: "latitude",
      widget: "number",
      required: false,
      step: 0.0001,
      hint: "For showing the author's location on a map.",
    },
    {
      label: "Longitude",
      name: "longitude",
      widget: "number",
      required: false,
      step: 0.0001,
      hint: "For showing the author's location on a map.",
    },
    {
      label: "Description",
      name: "body",
      widget: "markdown",
      hint: "A short author bio.",
    },
  ],
} satisfies CollectionEntry;

// Recipes — Markdown files in recipes/ with structured front matter.
// No body field is shown — all data lives in YAML lists.
const recipes = {
  name: "recipes",
  label: "Recipes",
  label_singular: "Recipe",
  icon: "food",
  folder: "recipes",
  create: true,
  slug: "{{fields.title}}",
  fields: [
    { label: "Title", name: "title", widget: "string" },
    {
      label: "Description",
      name: "description",
      widget: "text",
      required: false,
    },
    {
      label: "Image",
      name: "image",
      widget: "image",
      required: false,
      hint: "Optional photo of the finished dish.",
    },
    {
      label: "Image Alt Text",
      name: "imageAltText",
      widget: "string",
      required: false,
    },
    {
      label: "Ingredients",
      name: "ingredients",
      widget: "list",
      fields: [
        { label: "Item", name: "item", widget: "string" },
        { label: "Amount", name: "amount", widget: "string" },
      ],
    },
    {
      label: "Steps",
      name: "steps",
      widget: "list",
      field: { label: "Step", name: "step", widget: "text" },
    },
    { label: "Prep Time", name: "prepTime", widget: "string" },
    { label: "Cook Time", name: "cookTime", widget: "string" },
    { label: "Servings", name: "servings", widget: "number", value_type: "int" },
  ],
} satisfies CollectionEntry;

// Pets — polymorphic collection with type-specific fields.
// Layout is derived from the `type` field via eleventyComputed.
const pets = {
  name: "pets",
  label: "Pets",
  label_singular: "Pet",
  folder: "pets",
  create: true,
  slug: "{{slug}}",
  fields: [
    { label: "Name", name: "title", widget: "string" },
    {
      label: "Type",
      name: "type",
      widget: "select",
      options: ["cat", "dog"],
    },
    { label: "Breed", name: "breed", widget: "string", required: false },
    // Cat-specific
    {
      label: "Indoor Only",
      name: "indoorOnly",
      widget: "boolean",
      condition: { field: "type", value: "cat" },
    },
    {
      label: "Favorite Nap Spot",
      name: "napSpot",
      widget: "string",
      required: false,
      condition: { field: "type", value: "cat" },
    },
    // Dog-specific
    {
      label: "Walking Distance",
      name: "walkingDistance",
      widget: "string",
      required: false,
      condition: { field: "type", value: "dog" },
    },
    {
      label: "Favorite Toy",
      name: "favoriteToy",
      widget: "string",
      required: false,
      condition: { field: "type", value: "dog" },
    },
    {
      label: "Biography",
      name: "body",
      widget: "markdown",
      required: false,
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

export const collections = [posts, pages, authors, recipes, pets, settings];