import yaml from "js-yaml";
import markdownIt from "markdown-it";

const md = markdownIt({
  html: false,
  linkify: true,
  typographer: true,
});

export default function (eleventyConfig) {
  // Eleventy 3 reads JSON and JS from _data. These content files are YAML.
  eleventyConfig.addDataExtension("yml,yaml", (contents) => yaml.load(contents));
  eleventyConfig.addPassthroughCopy({ "src/assets": "assets" });

  eleventyConfig.addFilter("md", (value) => md.render(String(value ?? "")));
  eleventyConfig.addFilter("mdInline", (value) => md.renderInline(String(value ?? "")));

  return {
    dir: {
      input: "src",
      includes: "_includes",
      data: "_data",
      output: "_site",
    },
    htmlTemplateEngine: "njk",
    markdownTemplateEngine: "njk",
    templateFormats: ["njk", "html", "md"],
  };
}
