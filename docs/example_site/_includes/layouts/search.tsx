import { readFileSync } from "node:fs";
import { join } from "node:path";
import { OmniSearch } from "../components/omni-search";
import { Base } from "./base";
import type { PageData } from "../types";

const css = readFileSync(
  join(process.cwd(), "_includes/components/omni-search.css"),
  "utf8",
);

export default function Search(data: PageData) {
  return (
    <Base {...data} section="search">
      <style>{css}</style>
      <h1>{data.title}</h1>
      <OmniSearch
        recipes={data.collections.recipe}
        posts={data.collections.post}
        authors={data.collections.author}
        pages={data.collections.pages}
      />
    </Base>
  );
}