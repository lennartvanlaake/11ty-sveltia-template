import { spawnSync } from "node:child_process";
import {
  cpSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { dump, JSON_SCHEMA, load } from "js-yaml";
import { slug } from "../../_data/helpers.js";
import type { CmsConfig } from "@sveltia/cms";
import cmsConfig from "../../admin/config.ts";
import { afterAll, beforeAll, expect, test } from "bun:test";

type CmsCollection = NonNullable<CmsConfig["collections"]>[number];
const collections = cmsConfig.collections as CmsCollection[];

const repoRoot = fileURLToPath(new URL("../..", import.meta.url));

function readHtml(siteDir: string, url: string): string {
  const clean = url.split("?")[0].split("#")[0];
  const relativePath = clean.replace(/^\//, "");
  const filePath =
    clean === "/" || clean.endsWith("/")
      ? join(siteDir, relativePath, "index.html")
      : join(siteDir, relativePath);

  if (!existsSync(filePath)) {
    throw new Error(`Missing built HTML for ${url}: ${filePath}`);
  }

  return readFileSync(filePath, "utf8");
}

function readMarkdown(filePath: string): {
  data: Record<string, unknown>;
  body: string;
} {
  const text = readFileSync(filePath, "utf8");
  const match = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);

  if (!match) {
    throw new Error(`Missing YAML front matter in ${filePath}`);
  }

  return {
    data: load(match[1], { schema: JSON_SCHEMA }) as Record<string, unknown>,
    body: match[2] ?? "",
  };
}

function writeMarkdown(
  filePath: string,
  data: Record<string, unknown>,
  body: string,
): void {
  mkdirSync(dirname(filePath), { recursive: true });
  const frontMatter = dump(data, { noRefs: true, lineWidth: 100 }).trimEnd();
  writeFileSync(filePath, `---\n${frontMatter}\n---\n\n${body.trim()}\n`, "utf8");
}

function writeJson(filePath: string, data: Record<string, unknown>): void {
  mkdirSync(dirname(filePath), { recursive: true });
  writeFileSync(filePath, JSON.stringify(data, null, 2) + "\n", "utf8");
}

function runBuild(cwd: string): void {
  const result = spawnSync(process.execPath, ["run", "build"], {
    cwd,
    encoding: "utf8",
  });

  if (result.status !== 0) {
    throw new Error(
      [
        `Eleventy build failed in ${cwd}`,
        "",
        "STDOUT:",
        result.stdout ?? "",
        "",
        "STDERR:",
        result.stderr ?? "",
      ].join("\n"),
    );
  }
}

type CmsField = {
  name?: string;
  widget?: string;
  fields?: CmsField[];
  [key: string]: unknown;
};

function findCollection(name: string): CmsCollection {
  const collection = collections.find((c) => c.name === name);
  if (!collection) throw new Error(`Missing CMS collection: ${name}`);
  return collection;
}

function fieldsFor(collection: CmsCollection): CmsField[] {
  if ("fields" in collection && collection.fields) return collection.fields;
  if ("files" in collection) {
    const file = collection.files?.[0];
    if (file) return file.fields;
  }
  throw new Error("Collection has no fields");
}

function generateValue(field: CmsField): unknown {
  if (field.fields) {
    return Object.fromEntries(
      field.fields
        .filter((child) => child.name)
        .map((child) => [child.name!, generateValue(child)]),
    );
  }

  switch (field.widget) {
    case "number":
      return 1;
    case "boolean":
      return true;
    case "list":
      return ["fixture"];
    case "datetime":
      return "2026-01-01";
    case "object":
    case "map":
    case "keyvalue":
      return {};
    case "hidden":
    case "compute":
      return undefined;
    default:
      return `fixture-${field.name ?? "value"}`;
  }
}

function valuesFor(
  fields: CmsField[],
  overrides: Record<string, unknown>,
): Record<string, unknown> {
  const values: Record<string, unknown> = {};

  for (const field of fields) {
    if (!field.name || field.name === "body") continue;
    if (field.name in overrides) {
      values[field.name] = overrides[field.name];
    } else {
      const value = generateValue(field);
      if (value !== undefined) values[field.name] = value;
    }
  }

  return values;
}

function makeTokens() {
  const id = crypto.randomUUID().slice(0, 8);
  return {
    id,
    pageTitle: `Fixture page ${id}`,
    pageDescription: `Fixture description ${id}`,
    pageBody: `Fixture page body ${id}`,
    homeTitle: `Fixture home ${id}`,
    homeBody: `Fixture home body ${id}`,
    settingsTitle: `Fixture site ${id}`,
    settingsDescription: `Fixture site description ${id}`,
    settingsUrl: "https://example.test",
  };
}

function createFixtureSite() {
  const tokens = makeTokens();
  const root = mkdtempSync(join(tmpdir(), "11ty-cms-flow-"));
  const cleanup = () => rmSync(root, { recursive: true, force: true });
  const pages: { url: string; title: string; body: string }[] = [];

  try {
    for (const name of ["_includes", "admin", "assets"]) {
      cpSync(join(repoRoot, name), join(root, name), { recursive: true });
    }

    mkdirSync(join(root, "_data"), { recursive: true });
    cpSync(join(repoRoot, "_data/helpers.js"), join(root, "_data/helpers.js"));
    cpSync(join(repoRoot, "eleventy.config.js"), join(root, "eleventy.config.js"));
    cpSync(join(repoRoot, "package.json"), join(root, "package.json"));
    cpSync(join(repoRoot, "tsconfig.json"), join(root, "tsconfig.json"));

    for (const dir of ["pages", "posts", "authors"]) {
      const dataFile = join(repoRoot, `${dir}/${dir}.11tydata.js`);
      if (existsSync(dataFile)) {
        mkdirSync(join(root, dir), { recursive: true });
        cpSync(dataFile, join(root, `${dir}/${dir}.11tydata.js`));
      }
    }

    symlinkSync(join(repoRoot, "node_modules"), join(root, "node_modules"), "dir");

    const pageFields = fieldsFor(findCollection("pages"));
    const settingsFields = fieldsFor(findCollection("settings"));

    // About page.
    writeMarkdown(
      join(root, "pages", "about.md"),
      valuesFor(pageFields, {
        title: tokens.pageTitle,
        description: tokens.pageDescription,
      }),
      tokens.pageBody,
    );
    pages.push({ url: "/about/", title: tokens.pageTitle, body: tokens.pageBody });

    // Home page.
    const homeData = valuesFor(pageFields, {
      title: tokens.homeTitle,
      description: tokens.pageDescription,
    });
    homeData.permalink = "/";
    writeMarkdown(join(root, "pages", "home.md"), homeData, tokens.homeBody);
    pages.push({ url: "/", title: tokens.homeTitle, body: tokens.homeBody });

    // Settings.
    writeJson(
      join(root, "_data", "settings.json"),
      valuesFor(settingsFields, {
        title: tokens.settingsTitle,
        description: tokens.settingsDescription,
        url: tokens.settingsUrl,
      }),
    );

    runBuild(root);

    return { siteDir: join(root, "_site"), tokens, pages, cleanup };
  } catch (error) {
    cleanup();
    throw error;
  }
}

let fixture: ReturnType<typeof createFixtureSite>;

beforeAll(() => {
  fixture = createFixtureSite();
});

afterAll(() => {
  fixture?.cleanup();
});

test("each created page renders its title and body", () => {
  for (const page of fixture.pages) {
    const html = readHtml(fixture.siteDir, page.url);
    expect(html).toContain(page.title);
    if (page.body) {
      expect(html).toContain(page.body);
    }
  }
});

test("settings CMS fields render on the homepage", () => {
  const html = readHtml(fixture.siteDir, "/");
  expect(html).toContain(fixture.tokens.settingsTitle);
});