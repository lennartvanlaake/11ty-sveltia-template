import { existsSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { expect, test } from "bun:test";
import type { CmsConfig } from "@sveltia/cms";
import cmsConfig from "../admin/config.ts";

type CmsCollection = NonNullable<CmsConfig["collections"]>[number];
const collections = cmsConfig.collections as CmsCollection[];

const repoRoot = fileURLToPath(new URL("..", import.meta.url));

/**
 * Declarative contract for every CMS collection.
 *
 * Add one entry per collection when creating a new content type.
 * The test below loops over this array and checks that all the
 * referenced files, layouts, and types exist.
 */
const expectedCollections = [
  {
    name: "pages",
    /** Folder-based entry collection */
    folder: "pages",
    /** Field names that should appear in the CMS config */
    fields: ["title", "layout", "description", "eleventyNavigation", "body", "slides"],
    /** Layout file referenced by the directory data file */
    layout: "layouts/page.tsx",
    /** Directory data file that sets layout, tags, permalink */
    dataFile: "pages/pages.11tydata.js",
  },
  {
    name: "pets",
    folder: "pets",
    fields: ["title", "type", "breed", "indoorOnly", "napSpot", "walkingDistance", "favoriteToy", "body"],
    layout: "layouts/cat.tsx", // any variant layout works for the test
    dataFile: "pets/pets.11tydata.js",
  },
  {
    name: "settings",
    /** File-based collection (singleton) */
    file: "_data/settings.json",
    fields: ["title", "description", "url"],
  },
] as const;

test("every expected collection exists in the CMS config", () => {
  const cmsNames = collections.map((c) => c.name);

  for (const expected of expectedCollections) {
    expect(cmsNames).toContain(expected.name);
  }
});

test("each collection has the expected fields", () => {
  for (const expected of expectedCollections) {
    const collection = collections.find(
      (c) => c.name === expected.name,
    )!;

    // Resolve fields from either folder-based or file-based collection.
    let cmsFields: { name?: string }[] = [];
    if ("folder" in expected && "folder" in collection) {
      cmsFields = collection.fields ?? [];
    } else if ("file" in expected && "files" in collection) {
      cmsFields = collection.files?.[0]?.fields ?? [];
    }

    const cmsFieldNames = cmsFields
      .filter((f): f is { name: string } => !!f.name)
      .map((f) => f.name);

    for (const fieldName of expected.fields) {
      expect(cmsFieldNames).toContain(fieldName);
    }

    expect(cmsFieldNames.length).toBe(expected.fields.length);
  }
});

test("folder-based collections have their content folder", () => {
  for (const expected of expectedCollections) {
    if (!("folder" in expected)) continue;
    expect(existsSync(join(repoRoot, expected.folder))).toBe(true);
  }
});

test("file-based collections have their data file", () => {
  for (const expected of expectedCollections) {
    if (!("file" in expected)) continue;
    expect(existsSync(join(repoRoot, expected.file))).toBe(true);
  }
});

test("folder-based collections have their directory data file", () => {
  for (const expected of expectedCollections) {
    if (!("dataFile" in expected)) continue;
    expect(existsSync(join(repoRoot, expected.dataFile))).toBe(true);
  }
});

test("folder-based collections have their layout file", () => {
  for (const expected of expectedCollections) {
    if (!("layout" in expected)) continue;
    expect(existsSync(join(repoRoot, "_includes", expected.layout))).toBe(true);
  }
});

test("collection names are unique", () => {
  const names = collections.map((c) => c.name);
  expect(new Set(names).size).toBe(names.length);
});

test("media folders exist on disk", () => {
  expect(cmsConfig.media_folder).toBeTruthy();
  expect(cmsConfig.public_folder).toBeTruthy();
  expect(existsSync(join(repoRoot, cmsConfig.media_folder!))).toBe(true);
  expect(cmsConfig.public_folder).toBe(
    `/${cmsConfig.media_folder!.replace(/^\/+/, "")}`,
  );
});
