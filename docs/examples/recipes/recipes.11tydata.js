import { slugify } from "../_data/helpers.js";

export default {
  layout: "layouts/recipe.tsx",
  tags: ["recipe"],
  permalink: (data) => `/recipes/${slugify(data.title)}/`,
  eleventyComputed: {
    description: (data) => data.description ?? `A recipe for ${data.title}.`,
  },
};