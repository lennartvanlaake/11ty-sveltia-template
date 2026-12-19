import { html } from "jsx-async-runtime";
import type { NavEntry } from "../types";

type NavProps = {
  entries: NavEntry[];
  currentUrl: string;
};

export function Nav({ entries, currentUrl }: NavProps) {
  return (
    <nav aria-label="Main" x-data="{ open: false }">
      <span
        class="nav-toggle"
        x-on:click="open = !open"
        x-text="open ? '✕' : '☰'"
      >
      </span>
      <ul
        class="nav-links"
        x-bind:class="open ? 'nav-open' : ''"
      >
        {entries.map((entry) => (
          <li>
            <a
              href={entry.url}
              aria-current={entry.url === currentUrl ? "page" : undefined}
            >
              {entry.data.eleventyNavigation?.title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}