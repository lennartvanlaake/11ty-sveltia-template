import { readFileSync } from "node:fs";
import { join } from "node:path";
import { html } from "jsx-async-runtime";
import { BackLink } from "../components/back-link";
import { Base } from "./base";
import type { PageData } from "../types";

const css = readFileSync(
  join(process.cwd(), "_includes/layouts/recipe.css"),
  "utf8",
);

export default function Recipe(data: PageData) {
  const hasSteps = data.steps && data.steps.length > 0;

  return (
    <Base {...data} section="recipe">
      <style>{css}</style>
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

        {hasSteps && (
          <>
            <h2>Steps</h2>
            <ol>
              {(data.steps ?? []).map((step, i) => (
                <li
                  x-data="{ open: false }"
                  x-on:click="open = !open"
                >
                  <span
                    class="fold-triangle"
                    x-text="open ? '▾' : '▸'"
                  >
                  </span>{" "}
                  <span x-show="!open" x-cloak>{step}</span>
                  <div x-show="open" x-cloak>
                    <p>{step}</p>
                    <p class="step-detail">
                      This is a hidden detail for step {i + 1}.
                    </p>
                  </div>
                </li>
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