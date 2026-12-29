const { createElement: h } = require("react");
const { sections } = require("../Site/CafeChrome");

function CafeIntro() {
  return h("div", { className: "cafe-width" },
    h("section", { className: "cafe-cover", "aria-labelledby": "cafe-title" },
      h("h1", { id: "cafe-title" }, "Akogare ", h("span", null, "Cafe")),
      h("p", null, "Browse the film archive, practice Shogi, explore the record shelf, or see what’s being built.")
    ),
    h("section", { className: "cafe-directory", "aria-labelledby": "cafe-directory-title" },
      h("h2", { id: "cafe-directory-title" }, "Explore the Cafe"),
      h("ul", { role: "list" }, sections.map(({ href, label, description }) =>
        h("li", { key: href },
          h("a", { href },
            h("h3", null, label, h("span", { "aria-hidden": "true" }, "→")),
            h("p", null, description)
          )
        )
      ))
    )
  );
}

module.exports = CafeIntro;
