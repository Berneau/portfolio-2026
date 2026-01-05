import { eleventyImageTransformPlugin } from "@11ty/eleventy-img";

export default function (eleventyConfig) {
  eleventyConfig.addPlugin(eleventyImageTransformPlugin);

  // Watch CSS changes & copy CSS
  eleventyConfig.addWatchTarget("./src/css/");
  eleventyConfig.addPassthroughCopy("./src/main-css.njk");

  // Copy assets
  eleventyConfig.addPassthroughCopy("./src/assets");

  // Copy favicon & manifest
  eleventyConfig.addPassthroughCopy("./src/favicon.ico");
  eleventyConfig.addPassthroughCopy("./src/favicon.svg");
  eleventyConfig.addPassthroughCopy("./src/manifest.json");

  // Shortcodes for multi-column layout
  eleventyConfig.addShortcode('startrow', () => '<div class="row"><div class="column">');
  eleventyConfig.addShortcode('secondcolumn', () => '</div><div class="column">');
  eleventyConfig.addShortcode('endrow', () => '</div></div>');

  return {
    dir: {
      input: "src",
      includes: "_includes",
      layouts: "_includes/layouts",
      output: "_site"
    }
  };
}