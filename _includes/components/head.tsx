import { html } from "jsx-async-runtime";
import { loadCss } from "../lib/css";
import type { SiteSettings } from "../types";

type HeadProps = {
  title?: string;
  description?: string;
  generator: string;
  settings: SiteSettings;
};

export function Head({ title, description, generator, settings }: HeadProps) {
  const css = loadCss("_includes/assets/css/site.css");

  return (
    <head>
      <meta charset="utf-8" />
      <meta name="generator" content={generator} />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>{title || settings.title}</title>
      <meta name="description" content={description || settings.description} />
      <style>{html(css)}</style>
      <script
        defer
        src="https://cdn.jsdelivr.net/npm/alpinejs@3.x.x/dist/cdn.min.js"
      ></script>
    </head>
  );
}
