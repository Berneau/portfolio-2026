import Image from "@11ty/eleventy-img";
import CleanCSS from "clean-css";
import path from "path";

const getImageBg = async(fileName, page, widths = [800, 1600, 2400]) => {
  const src = path.join(path.dirname(page.inputPath), fileName);
  
  let images;
  try {
    images = await Image(src, {
    widths,
    formats: ["avif", "webp", "jpeg"],
    outputDir: "./_site/assets/images/",
    urlPath: "/assets/images/"
  });
  } catch (error) {
    console.log(`Missing Image: ${fileName}`);
    return '';
  }

  const avif = images.avif;
  const webp = images.webp;
  const jpeg = images.jpeg;

  return `
    style="
      background-image: url('${jpeg[1].url}');
      background-image: image-set(
        url('${avif[1].url}') type('image/avif') 1x,
        url('${avif[2].url}') type('image/avif') 2x,
        url('${webp[1].url}') type('image/webp') 1x,
        url('${webp[2].url}') type('image/webp') 2x
      );
    "
  `;
}

const getHeroImageStyle = async (fileName, page) => getImageBg(fileName, page, [1800, 2400, 3600]);

const getImage = async (src, alt, sizes = "(max-width: 768px) 100vw, 600px") =>
    Image(src, {
      widths: [480, 768, 1200, 1600, 2000],
      formats: ["avif", "webp", "jpeg"],
      returnType: "html",
      outputDir: "./_site/assets/images/",
      urlPath: "/assets/images/",
      htmlOptions: {
        imgAttributes: {
          alt,
          sizes,
          loading: "lazy",
          decoding: "async",
        }
      }
    });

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

  // Shortcodes for multi-column layout
  eleventyConfig.addShortcode('startrow', () => '<div class="row"><div class="column">');
  eleventyConfig.addShortcode('secondcolumn', () => '</div><div class="column">');
  eleventyConfig.addShortcode('endrow', () => '</div></div>');
  eleventyConfig.addShortcode('heroImage', getHeroImageStyle);
  eleventyConfig.addShortcode('imageBg', getImageBg);
  eleventyConfig.addShortcode('image', getImage);

  return {
    dir: {
      input: "src",
      includes: "_includes",
      layouts: "_includes/layouts",
      output: "_site"
    }
  };
}