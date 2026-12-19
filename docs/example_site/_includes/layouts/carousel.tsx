import { Base } from "./base";
import type { PageData } from "../types";

type Slide = { image: string; alt: string; caption?: string };

export default function CarouselPage(data: PageData) {
  const slides: Slide[] = (data as any).slides ?? [];
  return (
    <Base {...data} section="carousel">
      <h1>{data.title}</h1>
      <div class="carousel">
        {slides.map((s) => (
          <figure>
            <img src={s.image} alt={s.alt} />
            {s.caption && <figcaption>{s.caption}</figcaption>}
          </figure>
        ))}
      </div>
    </Base>
  );
}