import { html } from "jsx-async-runtime";
import { Base } from "./base";
import type { PageData } from "../types";

export default function Cat(data: PageData) {
  return (
    <Base {...data} section="pet">
      <h1>{data.title ?? data.name}</h1>
      <p class="badge">Cat</p>
      {data.breed && <p>Breed: {data.breed}</p>}
      {data.indoorOnly && <p>Indoor only</p>}
      {data.napSpot && <p>Favorite napping spot: {data.napSpot}</p>}
      {html(data.content ?? "")}
    </Base>
  );
}