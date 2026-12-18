import type { CmsConfig } from "@sveltia/cms";

// This config is provided to CMS.init() with load_config_file: false,
// so it replaces admin/config.yml entirely.
const config: CmsConfig = {
  load_config_file: false,

  // LOCAL workflow: no OAuth server needed.
  // Run `bun run serve`, open /admin/, choose "Work with Local Repository".
  // Replace these for live GitHub editing (see docs/backends).
  backend: {
    name: "github",
    repo: "your-github-user/your-repo",
    branch: "main",
  },

  // Uploaded images are stored here and served from here.
  media_folder: "assets/img",
  public_folder: "/assets/img",

  collections: [
    // Regular pages — Markdown files in pages/.
    // Layout and URL come from pages/pages.11tydata.js.
    {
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
    },

    // Site settings live in _data/settings.json.
    {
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
    },
  ],
};

export default config;