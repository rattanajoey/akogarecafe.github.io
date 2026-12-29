const { readFileSync, writeFileSync } = require("node:fs");
const { resolve } = require("node:path");
const { createElement: h, Fragment } = require("react");
const { renderToStaticMarkup } = require("react-dom/server");
const CafeIntro = require("../src/components/Home/CafeIntro.js");
const { CafeHeader, CafeFooter } = require("../src/components/Site/CafeChrome.js");

const build = resolve(__dirname, "../build");
const page = resolve(build, "index.html");
const html = readFileSync(page, "utf8");
const mount = '<div id="root"></div>';
if (!html.includes(mount)) {
  throw new Error("Could not find the homepage mount point");
}

const markup = renderToStaticMarkup(h(Fragment, null,
  h("a", { className: "cafe-skip", href: "#main-content" }, "Skip to content"),
  h(CafeHeader, { path: "/" }),
  h("main", { className: "cafe-home", id: "main-content" }, h(CafeIntro)),
  h(CafeFooter)
));
writeFileSync(page, html.replace(mount, `<div id="root">${markup}</div>`));

for (const [name, path] of [["shogi", "/shogi"], ["cineclub", "/cineclub/archive/"]]) {
  const guide = resolve(build, "guides", name, "index.html");
  const guideHtml = readFileSync(guide, "utf8");
  writeFileSync(guide, guideHtml
    .replace("<!-- Cafe masthead -->", renderToStaticMarkup(h(CafeHeader, { path, related: true })))
    .replace("<!-- Cafe footer -->", renderToStaticMarkup(h(CafeFooter)))
  );
}
