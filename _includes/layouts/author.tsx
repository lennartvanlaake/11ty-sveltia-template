import { readFileSync } from "node:fs";
import { join } from "node:path";
import { html } from "jsx-async-runtime";
import { BackLink } from "../components/back-link";
import { PostList } from "../components/post-list";
import { Base } from "./base";
import type { PageData } from "../types";

const css = readFileSync(
  join(process.cwd(), "_includes/layouts/author.css"),
  "utf8",
);

export default function Author(data: PageData) {
  const name = data.name ?? data.title ?? "";
  const lat = data.latitude;
  const lng = data.longitude;
  const hasCoords = lat != null && lng != null;

  return (
    <Base {...data} section="author">
      <style>{css}</style>

      <h1>{name}</h1>

      {data.image && (
        <img src={data.image} alt={name} loading="lazy" decoding="async" />
      )}

      {html(data.content ?? "")}

      {hasCoords && (
        <>
          <link
            rel="stylesheet"
            href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"
            crossorigin=""
          />
          <div id="author-map" class="author-map"></div>
          <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
          <script>
            {html(`
              var map = L.map('author-map').setView([${lat}, ${lng}], 5);
              L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
                maxZoom: 18,
                attribution: '&copy; <a href="https://openstreetmap.org/copyright">OpenStreetMap</a>'
              }).addTo(map);
              L.marker([${lat}, ${lng}]).addTo(map)
                .bindPopup('${name}');
            `)}
          </script>
        </>
      )}

      <p>All posts by {name}</p>

      <PostList
        posts={data.collections.myAuthors[name] ?? []}
        helpers={data.helpers}
      />

      <BackLink href="/authors/" label="Authors" />
    </Base>
  );
}