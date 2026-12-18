import { execFileSync } from "node:child_process";
import { randomUUID } from "node:crypto";
import { mkdirSync, rmSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { jsxToString } from "jsx-async-runtime";

const cacheDir = join(process.cwd(), ".cache", "tsx");
let buildVersion = 0;

/**
 * Serialize bun build calls to avoid races when Eleventy compiles
 * multiple TSX templates in parallel.
 */
let buildLock = Promise.resolve();

async function loadTemplate(inputPath) {
  // Wait for any in-flight bun build to finish
  await buildLock;

  const outfile = join(cacheDir, `${randomUUID()}.mjs`);
  const result = (async () => {
    execFileSync("bun", [
      "build",
      inputPath,
      "--target", "bun",
      "--format", "esm",
      "--outfile", outfile,
    ], { timeout: 30_000 });

    try {
      const mod = await import(pathToFileURL(outfile).href);
      return mod.default;
    } finally {
      rmSync(outfile, { force: true });
    }
  })();

  // Chain the lock so subsequent calls wait for this one
  buildLock = result.catch(() => {});
  return result;
}

/**
 * Build the CMS admin entry point from TypeScript.
 * Writes admin/index.js so Eleventy's passthrough copy picks it up.
 */
function buildCmsEntry() {
  const adminDir = join(process.cwd(), "admin");
  execFileSync("bun", [
    "build",
    join(adminDir, "index.ts"),
    "--target", "browser",
    "--format", "esm",
    "--outfile", join(adminDir, "index.js"),
    "--external", "react", // Sveltia bundles its own React
  ], { timeout: 30_000 });
}

/**
 * Eleventy configuration.
 *
 * This project deliberately keeps the build small:
 * - TSX is the only template language, rendered to strings by jsx-async-runtime.
 * - Markdown is plain content (no template syntax in content files).
 * - JavaScript data files and _data/helpers.js hold computed values.
 * - No minification, image pipeline, or client-side JavaScript.
 */
export default function (eleventyConfig) {
  mkdirSync(cacheDir, { recursive: true });

  eleventyConfig.on("beforeBuild", () => {
    buildVersion += 1;
    rmSync(cacheDir, { recursive: true, force: true });
    mkdirSync(cacheDir, { recursive: true });

    // Build CMS entry from TypeScript so the admin passthrough copy is up to date.
    buildCmsEntry();
  });

  /**
   * Compile TSX templates via `bun build`.
   *
   * Each template is bundled to a temporary file and imported fresh. The
   * temporary file is removed after import so no stale cache accumulates.
   */
  eleventyConfig.addExtension("tsx", {
    compile: async (_content, inputPath) => {
      let loadedFor = -1;
      let templatePromise;

      return async (data) => {
        if (loadedFor !== buildVersion) {
          loadedFor = buildVersion;
          templatePromise = loadTemplate(inputPath);
        }

        const template = await templatePromise;
        return jsxToString(template({ ...data, content: data.content }));
      };
    },
  });

  // Sveltia writes site settings as JSON; teach Eleventy to read .json data.
  // (Eleventy reads JSON automatically, but explicit is clearer.)

  // Merge directory data with front matter instead of replacing it.
  // https://www.11ty.dev/docs/data-deep-merge/
  eleventyConfig.setDataDeepMerge(true);

  /**
   * Flat navigation collection.
   *
   * Any page with `eleventyNavigation` in front matter is included.
   * Keep navigation flat; use the `order` field to sort items.
   */
  eleventyConfig.addCollection("nav", (collection) => {
    return collection
      .getAll()
      .filter((item) => item.data.eleventyNavigation)
      .sort((a, b) => {
        const aOrder = a.data.eleventyNavigation.order ?? 999;
        const bOrder = b.data.eleventyNavigation.order ?? 999;
        return aOrder - bOrder;
      });
  });

  // Copy static files unchanged. The CMS and uploaded media are not templates.
  // Exclude docs/ from Eleventy's input glob so docs aren't built as pages.
  eleventyConfig.ignores.add("docs/**");

  // Copy static files unchanged. The CMS and uploaded media are not templates.
  eleventyConfig.addPassthroughCopy("admin");
  eleventyConfig.addPassthroughCopy("assets/img");

  // Sveltia's local workflow conflicts with Eleventy live reload.
  eleventyConfig.setServerOptions({ liveReload: false });

  return {
    // Markdown files are content; TSX files are presentation.
    templateFormats: ["md", "tsx"],

    // Change this only if the site is deployed under a subpath.
    pathPrefix: "/",

    // Never process template syntax inside Markdown content.
    markdownTemplateEngine: false,
    htmlTemplateEngine: false,
    dataTemplateEngine: false,

    dir: {
      input: ".",
      includes: "_includes",
      data: "_data",
      output: "_site",
    },
  };
}