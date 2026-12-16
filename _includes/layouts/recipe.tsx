import { html } from "jsx-async-runtime";
import { BackLink } from "../components/back-link";
import { Base } from "./base";
import type { PageData } from "../types";

export default function Recipe(data: PageData) {
  return (
    <Base {...data} section="recipe">
      <article>
        <h1>{data.title}</h1>

        {data.description && <p>{data.description}</p>}

        {data.image && (
          <img
            src={data.image}
            alt={data.imageAltText || data.title}
            loading="lazy"
            decoding="async"
          />
        )}

        <p>
          <strong>Prep:</strong> {data.prepTime} &middot;{" "}
          <strong>Cook:</strong> {data.cookTime} &middot;{" "}
          <strong>Servings:</strong> {data.servings}
        </p>

        {data.ingredients && data.ingredients.length > 0 && (
          <>
            <h2>Ingredients</h2>
            <ul>
              {data.ingredients.map((ingredient) => (
                <li>
                  {ingredient.amount} {ingredient.item}
                </li>
              ))}
            </ul>
          </>
        )}

        {data.steps && data.steps.length > 0 && (
          <>
            <h2>Steps</h2>
            <ol>
              {data.steps.map((step) => (
                <li>{step}</li>
              ))}
            </ol>
          </>
        )}

        {html(data.content ?? "")}
      </article>

      <BackLink href="/recipes/" label="Recipes" />
    </Base>
  );
}