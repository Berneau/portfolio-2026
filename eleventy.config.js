import { eleventyImageTransformPlugin } from "@11ty/eleventy-img";
import Image from "@11ty/eleventy-img";
import path from "path";

export default function (eleventyConfig) {
  eleventyConfig.addPlugin(eleventyImageTransformPlugin, {
    formats: ["webp"],
    htmlOptions: {
			imgAttributes: {
				loading: "lazy",
				decoding: "async",
			},
		}
  });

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

  eleventyConfig.addShortcode(
    "bgImage",
    async function (filename) {
      const projectDir = path.dirname(this.page.inputPath);

      const src = path.join(projectDir, filename);

      let stats;
      try {
        stats = await Image(src, {
        widths: [3600],
        formats: ["webp"],
        outputDir: "./_site/assets/images/",
        urlPath: "/assets/images/"
      });
      } catch (error) {
        console.log(`Missing Featured Image!`);
        return '';
      }

      const image = stats.webp[0];

      return `style="background-image: url('${image.url}');"`;
    }
  );

  return {
    dir: {
      input: "src",
      includes: "_includes",
      layouts: "_includes/layouts",
      output: "_site"
    }
  };
}