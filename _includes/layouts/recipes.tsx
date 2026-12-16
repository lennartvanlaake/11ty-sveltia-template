import { Base } from "./base";
import type { PageData } from "../types";

export default function Recipes(data: PageData) {
  return (
    <Base {...data} section="recipes">
      <h1>{data.title}</h1>

      <ul>
        {data.collections.recipe
          .sort((a, b) => (a.data.title ?? "").localeCompare(b.data.title ?? ""))
          .map((recipe) => (
            <li>
              {recipe.data.image && (
                <img
                  src={recipe.data.image}
                  alt={recipe.data.imageAltText || recipe.data.title}
                  loading="lazy"
                  decoding="async"
                  width="100"
                />
              )}
              <a href={recipe.url}>{recipe.data.title}</a>
              {recipe.data.description && ` — ${recipe.data.description}`}
            </li>
          ))}
      </ul>
    </Base>
  );
}