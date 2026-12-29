const { createElement: h } = require("react");
const { sections } = require("../Site/CafeChrome");

function CafeIntro() {
  return h("div", { className: "cafe-width" },
    h("section", { className: "cafe-cover", "aria-labelledby": "cafe-title" },
      h("div", { className: "cafe-cover-copy" },
        h("h1", { id: "cafe-title" }, "Akogare ", h("span", null, "Cafe")),
        h("p", null, "Joey Rattana’s home for film, Shogi, music and the things he builds.")
      ),
      h("img", {
        src: "/cafe-media/cafe-window.webp",
        srcSet: "/cafe-media/cafe-window-small.webp 720w, /cafe-media/cafe-window.webp 1296w",
        sizes: "(max-width: 720px) 92vw, (max-width: 1440px) 53vw, 49rem",
        width: 1296,
        height: 864,
        alt: "Coffee and a burgundy notebook beside a sunlit cafe window",
      })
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
