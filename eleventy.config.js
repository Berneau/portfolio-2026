import Image from "@11ty/eleventy-img";
import CleanCSS from "clean-css";
import path from "path";

// transforms the images at build time and loads returns the html for the image
const transformImage = async (options) => {
  const { src, widths, sizes, alt, priority = false, transitionName } = options;

  try {
    return Image(src, {
      widths,
      formats: ["avif", "webp", "jpeg"],
      returnType: "html",
      outputDir: "./_site/assets/images/",
      urlPath: "/assets/images/",
      htmlOptions: {
        imgAttributes: {
          alt,
          sizes,
          ...(!priority && { loading: "lazy", decoding: "async" }),
          ...(priority && { fetchPriority: "high" }),
          ...(transitionName && { style: `view-transition-name: ${transitionName}` })
        },
      }
    });
  } catch (error) {
    if (error.code === 'ENOENT') console.log(`Missing Image: ${error.path}`);
    else console.log(error);
  }
}

// Wide image with fetchprio high
const getHeroImage = async (src, alt, transitionName) =>
  transformImage({ src, alt, sizes: "(max-width: 2700px) 100vw, 1000px", widths: [1600, 2200, 2700, "auto"], priority: true, transitionName });

// Widths and default size for wide images
const getWideImage = async (src, alt, transitionName) =>
  transformImage({ src, alt, sizes: "(max-width: 1400px) 100vw, 1000px", widths: [1600, 2200, 2700, "auto"], transitionName });

// Default widths and sizes
const getImage = async (src, alt, transitionName) =>
  transformImage({ src, alt, sizes: "(max-width: 768px) 100vw, 600px", widths: [480, 768, 1200, 1920, "auto"], transitionName });

export default function (eleventyConfig) {
  // Watch CSS changes
  eleventyConfig.addWatchTarget("./src/css/");

  // Minify CSS
  eleventyConfig.addTransform("minify-css", (content, outputPath) => {
    if (outputPath && outputPath.endsWith(".css")) {
      return new CleanCSS({ level: 2 }).minify(content).styles;
    }
    return content;
  });

  // Copy assets, favicon & manifest
  eleventyConfig.addPassthroughCopy("./src/assets");
  eleventyConfig.addPassthroughCopy("./src/favicon.ico");
  eleventyConfig.addPassthroughCopy("./src/favicon.svg");
  eleventyConfig.addPassthroughCopy("./src/manifest.json");
  eleventyConfig.addPassthroughCopy("./src/robots.txt");
  eleventyConfig.addPassthroughCopy("./src/sitemap.xml");

  // Shortcodes for multi-column layout
  eleventyConfig.addShortcode('startrow', () => '<div class="row"><div class="column">');
  eleventyConfig.addShortcode('secondcolumn', () => '</div><div class="column">');
  eleventyConfig.addShortcode('endrow', () => '</div></div>');
  eleventyConfig.addShortcode('image', getImage);
  eleventyConfig.addShortcode('wideImage', getWideImage);
  eleventyConfig.addShortcode('heroImage', getHeroImage);

  return {
    dir: {
      input: "src",
      includes: "_includes",
      layouts: "_includes/layouts",
      output: "_site"
    }
  };
}