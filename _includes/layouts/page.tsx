import { html } from "jsx-async-runtime";
import { loadCss } from "../lib/css";
import { Base } from "./base";
import type { PageData } from "../types";

const css = loadCss("_includes/layouts/page.css");

export default function Page(data: PageData) {
  return (
    <Base {...data} section="page">
      <style>{css}</style>
      <h1>{data.title}</h1>
      {html(data.content ?? "")}
    </Base>
  );
}
