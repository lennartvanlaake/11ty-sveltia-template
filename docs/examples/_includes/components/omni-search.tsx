import { html } from "jsx-async-runtime";
import type { CollectionItem } from "../types";

type SearchItem = {
  title: string;
  url: string;
  description?: string;
  type: string;
};

type OmniSearchProps = {
  recipes: CollectionItem[];
  posts: CollectionItem[];
  authors: CollectionItem[];
  pages: CollectionItem[];
};

/**
 * Omni-search component using Alpine.js.
 *
 * Renders a search input that filters across all content types (pages, posts,
 * authors, recipes) client-side. The search index is embedded as a JSON
 * script tag and loaded into Alpine state on init.
 */
export function OmniSearch({
  recipes,
  posts,
  authors,
  pages,
}: OmniSearchProps) {
  const items: SearchItem[] = [
    ...pages.map((p) => ({
      title: p.data.title ?? "",
      url: p.url,
      description: p.data.description,
      type: "Page",
    })),
    ...posts.map((p) => ({
      title: p.data.title ?? "",
      url: p.url,
      description: p.data.description,
      type: "Post",
    })),
    ...authors.map((a) => ({
      title: a.data.name ?? a.data.title ?? "",
      url: a.url,
      description: a.data.description,
      type: "Author",
    })),
    ...recipes.map((r) => ({
      title: r.data.title ?? "",
      url: r.url,
      description: r.data.description,
      type: "Recipe",
    })),
  ];

  return (
    <div
      x-data="{ query: '', items: window.__searchIndex, results: [] }"
      x-init="results = []"
    >
      <label for="search-input" class="search-label">
        Search pages, posts, authors, and recipes
      </label>
      <input
        id="search-input"
        class="search-input"
        type="search"
        placeholder="Type to search…"
        x-model="query"
        x-on:input="results = query.length > 0
          ? items.filter(item =>
              item.title.toLowerCase().includes(query.toLowerCase()) ||
              (item.description && item.description.toLowerCase().includes(query.toLowerCase()))
            )
          : []"
      />

      <p x-show="query.length > 0 && results.length === 0" x-cloak>
        No results found.
      </p>

      <ul
        class="search-results"
        x-show="results.length > 0"
        x-cloak
      >
        {html(
          `<template x-for="(item, i) in results" :key="i">
          <li>
            <a x-bind:href="item.url">
              <strong x-text="item.title"></strong>
              <span class="search-type" x-text="item.type"></span>
              <span x-show="item.description" x-text="' — ' + item.description"></span>
            </a>
          </li>
        </template>`,
        )}
      </ul>

      <script>
        {html(`window.__searchIndex = ${JSON.stringify(items)};`)}
      </script>
    </div>
  );
}