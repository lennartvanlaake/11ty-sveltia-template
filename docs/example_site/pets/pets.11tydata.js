/**
 * Directory data for pets/*.md.
 *
 * Every pet gets:
 * - the shared "pet" tag for collection listing
 * - a URL based on its filename
 * - an auto-computed layout based on the `type` field (cat/dog)
 */
export default {
  tags: ["pet"],
  permalink: (data) => `/pets/${data.page.fileSlug}/`,
  eleventyComputed: {
    layout: (data) => `layouts/${data.type ?? "pet"}.tsx`,
  },
};