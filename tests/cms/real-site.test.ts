import { existsSync } from "node:fs";
import { join } from "node:path";
import { beforeAll, expect, test } from "bun:test";
import { buildRealSite, repoRoot } from "./helpers";

beforeAll(() => {
  buildRealSite();
});

test("Eleventy compiles the real site", () => {
  // Always expected
  const expectedFiles = [
    "index.html",
    "404.html",
    "admin/config.yml",
  ];

  // Optional pages — only check if source content exists
  for (const page of ["pages/blog.md", "pages/authors.md", "pages/recipes.md", "pages/search.md"]) {
    if (existsSync(join(repoRoot, page))) {
      const output = page
        .replace("pages/", "")
        .replace(".md", "/index.html")
        .replace("blog", "posts");
      expectedFiles.push(output);
    }
  }

  const missing = expectedFiles.filter(
    (file) => !existsSync(join(repoRoot, "_site", file)),
  );

  expect(missing).toEqual([]);
});
