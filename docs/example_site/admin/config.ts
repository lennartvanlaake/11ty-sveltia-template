import type { CmsConfig } from "@sveltia/cms";
import { collections } from "./collections.ts";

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

  collections,
};

export default config;
