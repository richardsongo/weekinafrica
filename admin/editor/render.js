/*
 * Page builder renderer.
 * Turns a page saved by the visual editor (admin/editor) into a standalone
 * HTML document. Runs in the browser (window.BuilderRender, used by the
 * editor's Export) and in Node (required by _data/builderPages.js at build).
 */
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.BuilderRender = factory();
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  // Breakpoints: desktop styles are the base, tablet and mobile override them.
  var MQ = { tablet: 991, mobile: 479 };

  var TAGS = {
    body: "div", section: "section", container: "div", div: "div", columns: "div",
    grid: "div", navbar: "nav", heading: "h2", text: "p", button: "a", link: "a",
    image: "img", list: "ul", quote: "blockquote", divider: "hr", spacer: "div",
    form: "form", input: "input", video: "div"
  };
  var TEXT = { heading: 1, text: 1, button: 1, link: 1, list: 1, quote: 1 };
  var FONTS = ["Inter", "Archivo", "Work Sans", "Space Grotesk", "DM Serif Display", "Playfair Display", "Lora"];

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function kebab(k) { return k.replace(/[A-Z]/g, function (m) { return "-" + m.toLowerCase(); }); }
  // Keep CSS values from closing the rule or the <style> element.
  function cssVal(v) { return String(v).replace(/[{}<>;]/g, ""); }
  function decl(o) {
    return Object.keys(o || {}).filter(function (k) { return o[k] !== "" && o[k] != null && /^[a-zA-Z]+$/.test(k); })
      .map(function (k) { return kebab(k) + ":" + cssVal(o[k]); }).join(";");
  }
  function safeUrl(u) {
    u = String(u || "").trim();
    return /^(https?:|mailto:|tel:|\/|#|\.\/|\.\.\/)/i.test(u) || !/^[a-z][a-z0-9+.-]*:/i.test(u) ? u : "#";
  }
  function youtube(u) { var m = /(?:v=|youtu\.be\/|embed\/)([\w-]{6,})/.exec(u || ""); return m ? m[1] : ""; }
  function cls(id) { return "e-" + String(id).replace(/[^\w-]/g, ""); }

  function renderNode(n, out, d) {
    var c = cls(n.id), pad = new Array(d + 1).join("  "), p = n.props || {}, st = n.styles || {};
    var b = decl(st.base); if (b) out.css.push("." + c + "{" + b + "}");
    ["tablet", "mobile"].forEach(function (bp) { var s = decl(st[bp]); if (s) out.mq[bp].push("." + c + "{" + s + "}"); });
    var tag = TAGS[n.type] || "div";
    if (n.type === "heading" && /^(h[1-6]|div)$/.test(p.level || "")) tag = p.level;
    if (n.type === "button" && !p.href) tag = "button";
    var a = ' class="' + c + '"';
    if (p.anchor) a += ' id="' + esc(p.anchor) + '"';
    if (tag === "a") a += ' href="' + esc(safeUrl(p.href)) + '"';
    if (n.type === "form" && p.action) a += ' action="' + esc(safeUrl(p.action)) + '" method="post"';
    if (n.type === "image") return pad + "<img" + a + ' src="' + esc(safeUrl(p.src)) + '" alt="' + esc(p.alt) + '" loading="lazy">';
    if (n.type === "input") return pad + "<input" + a + ' type="' + esc(p.itype || "text") + '" name="' + esc(p.name) + '" placeholder="' + esc(p.placeholder) + '">';
    if (n.type === "divider") return pad + "<hr" + a + ">";
    if (n.type === "video") {
      var id = youtube(p.src);
      return pad + "<div" + a + ">" + (id ? '<iframe src="https://www.youtube.com/embed/' + esc(id) + '" style="width:100%;height:100%;border:0" allowfullscreen title="Video"></iframe>' : "") + "</div>";
    }
    if (n.type === "list") return pad + "<ul" + a + ">" + String(p.text || "").split("\n").map(function (l) { return "<li>" + esc(l) + "</li>"; }).join("") + "</ul>";
    if (TEXT[n.type]) return pad + "<" + tag + a + ">" + esc(p.text).replace(/\n/g, "<br>") + "</" + tag + ">";
    return pad + "<" + tag + a + ">\n" + (n.children || []).map(function (x) { return renderNode(x, out, d + 1); }).join("\n") + "\n" + pad + "</" + tag + ">";
  }

  function renderPage(page, opts) {
    opts = opts || {};
    var out = { css: [], mq: { tablet: [], mobile: [] } };
    var body = renderNode(page.tree, out, 1);
    var json = JSON.stringify(page.tree);
    var fonts = FONTS.filter(function (f) { return json.indexOf(f) > -1; });
    var fontLink = fonts.length ? '  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?' + fonts.map(function (f) {
      return "family=" + f.replace(/ /g, "+") + (f === "DM Serif Display" ? "" : ":wght@400;500;600;700;800");
    }).join("&") + '&display=swap">\n' : "";
    var abs = opts.absolute ? function (s) { return s.replace(/url\("(\/[^"]+)"\)/g, function (m, u) { return 'url("' + opts.absolute + u + '")'; }); } : function (s) { return s; };
    return "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n" +
      '  <meta charset="utf-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1">\n' +
      "  <title>" + esc(page.title || page.name) + "</title>\n" +
      (page.desc ? '  <meta name="description" content="' + esc(page.desc) + '">\n' : "") +
      fontLink +
      "  <style>\n*{box-sizing:border-box}body{margin:0}img{max-width:100%}\n" + abs(out.css.join("\n")) +
      "\n@media (max-width:" + MQ.tablet + "px){\n" + abs(out.mq.tablet.join("\n")) + "\n}" +
      "\n@media (max-width:" + MQ.mobile + "px){\n" + abs(out.mq.mobile.join("\n")) + "\n}\n  </style>\n</head>\n<body>\n" +
      body + "\n</body>\n</html>\n";
  }

  return { renderPage: renderPage, MQ: MQ, esc: esc };
});
