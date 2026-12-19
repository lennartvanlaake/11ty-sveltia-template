import {
  existsSync,
  readdirSync,
  readFileSync,
  statSync,
} from "node:fs";
import { extname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { expect, test } from "bun:test";

const siteRoot = fileURLToPath(new URL("../_site", import.meta.url));

const SKIP_SCHEMES = /^(https?:\/\/|mailto:|tel:|#|javascript:)/;

/**
 * Walk _site/ recursively and return paths of all .html files,
 * relative to siteRoot.
 */
function getAllHtmlFiles(dir: string, base = ""): string[] {
  const results: string[] = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    const rel = join(base, entry.name);
    if (entry.isDirectory()) {
      results.push(...getAllHtmlFiles(full, rel));
    } else if (entry.name.endsWith(".html")) {
      results.push(rel);
    }
  }
  return results;
}

/**
 * Normalise a path relative to siteRoot:
 *   /about/  -> /about/index.html
 *   /about   -> /about (try as-is first, then with /index.html)
 *
 * Returns null if the path can't be resolved.
 */
function resolveTarget(link: string, sourceDir: string): string | null {
  const abs = link.startsWith("/")
    ? join(siteRoot, link)
    : resolve(join(siteRoot, sourceDir), link);

  let normalised = abs;

  // If it looks like a dir without a trailing slash, try adding /index.html
  if (!extname(normalised)) {
    if (existsSync(normalised) && statSync(normalised).isDirectory()) {
      normalised = join(normalised, "index.html");
    }
  }

  // Try as-is, then with /index.html for dir-style links
  if (existsSync(normalised) && statSync(normalised).isFile()) {
    return normalised;
  }

  // If the path has no extension, try /index.html
  if (!extname(normalised)) {
    const withIndex = join(normalised, "index.html");
    if (existsSync(withIndex) && statSync(withIndex).isFile()) {
      return withIndex;
    }
  }

  return null;
}

/**
 * Extract every internal href/src from a single HTML file.
 * Returns resolved absolute file paths.
 */
function extractInternalLinks(
  html: string,
  sourceRel: string,
): string[] {
  const links: string[] = [];
  const sourceDir = sourceRel.includes("/")
    ? sourceRel.substring(0, sourceRel.lastIndexOf("/"))
    : ".";

  const hrefRe = /(?:href|src)=["']([^"']+)["']/gi;
  let match: RegExpExecArray | null;

  while ((match = hrefRe.exec(html)) !== null) {
    const raw = match[1].trim();
    if (SKIP_SCHEMES.test(raw)) continue;
    if (!raw) continue;

    const target = resolveTarget(raw, sourceDir);
    if (target) {
      links.push(target);
    }
  }

  return links;
}

test("every internal link resolves to an existing file in _site", () => {
  const files = getAllHtmlFiles(siteRoot);
  expect(files.length).toBeGreaterThan(0);

  const failures: { file: string; link: string }[] = [];

  for (const rel of files) {
    const html = readFileSync(join(siteRoot, rel), "utf-8");
    const hrefRe = /(?:href|src)=["']([^"']+)["']/gi;
    let match: RegExpExecArray | null;

    while ((match = hrefRe.exec(html)) !== null) {
      const raw = match[1].trim();
      if (SKIP_SCHEMES.test(raw)) continue;
      if (!raw) continue;

      const sourceDir = rel.includes("/")
        ? rel.substring(0, rel.lastIndexOf("/"))
        : ".";

      const target = resolveTarget(raw, sourceDir);
      if (!target) {
        failures.push({ file: rel, link: raw });
      }
    }
  }

  for (const f of failures) {
    expect.unreachable(
      `Broken link in ${f.file}: "${f.link}" does not resolve to a file in _site`,
    );
  }
});

test("every HTML page (except 404) is reachable from at least one other page's links", () => {
  const files = getAllHtmlFiles(siteRoot);
  const pages = new Set(files);
  const linked = new Set<string>();

  for (const rel of files) {
    const html = readFileSync(join(siteRoot, rel), "utf-8");
    const resolved = extractInternalLinks(html, rel);
    for (const abs of resolved) {
      // Store relative path from siteRoot
      linked.add(relative(siteRoot, abs));
    }
  }

  const unreachable: string[] = [];

  // Only check top-level pages — admin/* and assets/* are static copies,
  // not navigable pages, so they don't need to be linked.
  const pageFiles = files.filter((f) => !f.startsWith("admin/") && !f.startsWith("assets/"));

  for (const page of pageFiles) {
    if (page === "404.html") continue;
    if (!linked.has(page)) {
      unreachable.push(page);
    }
  }

  for (const page of unreachable) {
    expect.unreachable(
      `${page} is not linked from any other page in _site`,
    );
  }
});