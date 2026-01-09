import Image from "@11ty/eleventy-img";
import path from "path";

const getHeroImageStyle = async (fileName, page) => {
  const src = path.join(path.dirname(page.inputPath), fileName);
  
  let images;
  try {
    images = await Image(src, {
    widths: [1800, 2400, 3600],
    formats: ["webp"],
    outputDir: "./_site/assets/images/",
    urlPath: "/assets/images/"
  });
  } catch (error) {
    console.log(`Missing Featured Image!`);
    return '';
  }

  return `style="background-image: image-set(
    url('${images.webp[0].url}') 1x,
    url('${images.webp[1].url}') 2x,
    url('${images.webp[2].url}') 3x
  );"`;
}

const getImageBg = async (fileName, page) => {
  const src = path.join(path.dirname(page.inputPath), fileName);

  let images;
  try {
    images = await Image(src, {
    widths: [768, 1400, 2100],
    formats: ["webp"],
    outputDir: "./_site/assets/images/",
    urlPath: "/assets/images/"
  });
  } catch (error) {
    console.log(`Missing Background Image!`);
    return '';
  }

  return `style="background-image: image-set(
    url('${images.webp[0].url}') 1x,
    url('${images.webp[1].url}') 2x,
    url('${images.webp[2].url}') 3x
  );"`;
}

const getImage = async (src, alt, widths = [480, 768, 1200]) => {
  // Since nunjucks can't parse arrays in md files -
  // widths are passed as string and parsed here
  let parsedWidths;
  if (typeof widths === "string") {
    parsedWidths = widths
        .split(",")
        .map(n => Number(n.trim()))
        .filter(Boolean);
  }
  else parsedWidths = widths

  return Image(src, {
        widths: parsedWidths,
        formats: ["webp", "jpeg"],
        returnType: "html",
        outputDir: "./_site/assets/images/",
        urlPath: "/assets/images/",
        htmlOptions: {
          imgAttributes: {
            alt,
            sizes: "",
            loading: "lazy",
            decoding: "async",
          }
        }
      });
}

export default function (eleventyConfig) {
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