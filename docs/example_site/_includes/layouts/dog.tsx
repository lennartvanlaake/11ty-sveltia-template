import { html } from "jsx-async-runtime";
import { Base } from "./base";
import type { PageData } from "../types";

export default function Dog(data: PageData) {
  return (
    <Base {...data} section="pet">
      <h1>{data.title ?? data.name}</h1>
      <p class="badge">Dog</p>
      {data.breed && <p>Breed: {data.breed}</p>}
      {data.walkingDistance && <p>Walking distance: {data.walkingDistance}</p>}
      {data.favoriteToy && <p>Favorite toy: {data.favoriteToy}</p>}
      {html(data.content ?? "")}
    </Base>
  );
}