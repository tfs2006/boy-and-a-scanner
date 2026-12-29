module.exports = function (eleventyConfig) {
    // Pass through copy for static assets
    eleventyConfig.addPassthroughCopy("src/**/*.svg");
    eleventyConfig.addPassthroughCopy("src/**/*.png");
    eleventyConfig.addPassthroughCopy("src/**/*.pdf");
    eleventyConfig.addPassthroughCopy("src/**/*.jpg");
    eleventyConfig.addPassthroughCopy("src/**/*.jpeg");
    eleventyConfig.addPassthroughCopy("src/robots.txt");
    eleventyConfig.addPassthroughCopy("src/sitemap.xml");
    eleventyConfig.addPassthroughCopy("src/ads.txt");
    eleventyConfig.addPassthroughCopy("src/CNAME");
    eleventyConfig.addPassthroughCopy("src/google*.html");
    eleventyConfig.addPassthroughCopy("src/css"); // CSS
    eleventyConfig.addPassthroughCopy("src/baas-v1"); // BAAS V1 interactive 3D demo (single self-contained page, copied as-is)
    eleventyConfig.addPassthroughCopy("src/remote"); // SDS150 Community Remote (single self-contained page, copied as-is)
    eleventyConfig.addPassthroughCopy("src/knobs"); // Knob gallery (single self-contained page plus images, copied as-is)
    eleventyConfig.addPassthroughCopy("src/scanner-or-not"); // Scanner or Not game (single self-contained page, copied as-is)

    return {
        dir: {
            input: "src",
            output: "_site",
            includes: "_includes"
        }
    };
};
