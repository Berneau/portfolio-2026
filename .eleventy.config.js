export default function (eleventyConfig) {

  // Watch CSS changes
  // eleventyConfig.addWatchTarget("./src/css/");

  // eleventyConfig.addShortcode("columns", (cols, content) => {
  //   return `
  //     <div class="columns columns-${cols}">
  //       ${content}
  //     </div>
  //   `;
  // });

  return {
    dir: {
      input: "src",
      includes: "_includes",
      layouts: "_includes/layouts",
      output: "_site"
    }
  };
}