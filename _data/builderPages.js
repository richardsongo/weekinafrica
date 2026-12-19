// Pages made with the visual page editor (/admin/editor/).
// Each one is saved as builder/<slug>.json and rendered to /<slug>/ by builder.njk.
const fs = require("fs");
const path = require("path");
const { renderPage } = require("../admin/editor/render.js");

const dir = path.join(__dirname, "..", "builder");
// Slugs already used by the rest of the site.
const reserved = new Set(["", "about", "blog", "contact", "policy", "posts", "tags", "admin", "static", "builder", "404"]);

module.exports = () => {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir)
    .filter(f => f.endsWith(".json"))
    .map(f => {
      try {
        const page = JSON.parse(fs.readFileSync(path.join(dir, f), "utf8"));
        const slug = String(page.slug || "").toLowerCase().replace(/[^a-z0-9-]/g, "");
        if (!page.tree || reserved.has(slug)) {
          console.warn(`[builder] skipped ${f}: ${page.tree ? `slug "${slug}" is reserved` : "no content"}`);
          return null;
        }
        return { slug, html: renderPage(page) };
      } catch (e) {
        console.warn(`[builder] skipped ${f}: ${e.message}`);
        return null;
      }
    })
    .filter(Boolean);
};
