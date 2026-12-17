import { existsSync } from "node:fs";
import { join } from "node:path";
import { beforeAll, expect, test } from "bun:test";
import { buildRealSite, repoRoot } from "./helpers";

beforeAll(() => {
  buildRealSite();
});

test("Eleventy compiles the real site", () => {
  // Always expected.
  const expectedFiles = [
    "index.html",
    "404.html",
    "admin/config.yml",
  ];

  // Optional listing pages — check only if source content exists.
  const listings: Record<string, string> = {
    "pages/blog.md": "posts/index.html",
    "pages/authors.md": "authors/index.html",
    "pages/recipes.md": "recipes/index.html",
    "pages/search.md": "search/index.html",
  };

  for (const [source, output] of Object.entries(listings)) {
    if (existsSync(join(repoRoot, source))) {
      expectedFiles.push(output);
    }
  }

  const missing = expectedFiles.filter(
    (file) => !existsSync(join(repoRoot, "_site", file)),
  );

  expect(missing).toEqual([]);
});