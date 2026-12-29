const { readFileSync, writeFileSync } = require("node:fs");
const { resolve } = require("node:path");
const React = require("react");
const { renderToStaticMarkup } = require("react-dom/server");
const CafeIntro = require("../src/components/Home/CafeIntro.cjs");

const page = resolve(__dirname, "../build/index.html");
const html = readFileSync(page, "utf8");
const mount = '<div id="root"></div>';
if (!html.includes(mount)) {
  throw new Error("Could not find the homepage mount point");
}

const intro = renderToStaticMarkup(React.createElement(CafeIntro));
writeFileSync(page, html.replace(mount, `<div id="root"><main class="cafe-reading">${intro}</main></div>`));
