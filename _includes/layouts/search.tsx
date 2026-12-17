import { OmniSearch } from "../components/omni-search";
import { Base } from "./base";
import type { PageData } from "../types";

export default function Search(data: PageData) {
  return (
    <Base {...data} section="search">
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