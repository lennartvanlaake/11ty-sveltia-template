import { afterAll, beforeAll, expect, test } from "bun:test";
import { createFixtureSite, readHtml, type FixtureSite } from "./helpers";

let fixture!: FixtureSite;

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

test("settings CMS fields render", () => {
  const html = readHtml(fixture.siteDir, "/");
  expect(html).toContain(fixture.tokens.settingsTitle);
});