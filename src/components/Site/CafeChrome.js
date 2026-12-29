const { createElement: h } = require("react");

const sections = [
  { path: "/cineclub/archive/", href: "/cineclub/archive/", label: "Film Archive", description: "Explore CineClub’s monthly picks, film notes and discussion questions." },
  { path: "/shogi", href: "/#/shogi", label: "Shogi", description: "Learn how the pieces move on the interactive practice board." },
  { path: "/music", href: "/#/music", label: "Music", description: "Browse the record shelf and explore the collection." },
  { path: "/portfolio", href: "/#/portfolio", label: "Portfolio", description: "Explore software projects and engineering work." },
];

const infoPages = [
  { path: "/about", href: "/#/about", label: "About" },
  { path: "/contact", href: "/#/contact", label: "Contact" },
];

const socialLinks = {
  youtube: ["YouTube", "https://www.youtube.com/c/akogarecafe"],
  twitch: ["Twitch", "https://www.twitch.tv/akogarecafe"],
  instagram: ["Instagram", "https://www.instagram.com/akogarecafe"],
  x: ["X", "https://x.com/AkogareCafe_JR"],
  github: ["GitHub", "https://github.com/rattanajoey"],
  linktree: ["Linktree", "https://linktr.ee/akogarecafe"],
};

const footerGroups = [
  {
    label: "Guides",
    links: [
      ["Shogi practice guide", "/guides/shogi/"],
      ["How CineClub works", "/guides/cineclub/"],
      ["Open CineClub Cafe", "https://movieclub.akogarecafe.com/"],
    ],
  },
  { label: "Elsewhere", links: Object.values(socialLinks) },
  {
    label: "Site info",
    links: [
      ["Privacy", "/#/privacy"],
      ["Terms", "/#/terms"],
      ["Studio Analytics", "/dashboard/"],
    ],
  },
];

function CafeHeader({ path, related = false }) {
  const links = pages => pages.map(({ path: page, href, label }) => {
    const current = path === page ? (related ? "location" : "page")
      : (page.endsWith("/") && path?.startsWith(page)) ? "location" : undefined;
    return h("a", { key: page, href, "aria-current": current }, label);
  });

  return h("header", { className: "cafe-masthead" },
    h("div", { className: "cafe-width cafe-masthead-inner" },
      h("a", { className: "cafe-wordmark", href: "/", "aria-current": path === "/" ? "page" : undefined }, "Akogare Cafe"),
      h("nav", { className: "cafe-masthead-info", "aria-label": "About and contact" }, links(infoPages)),
      h("nav", { className: "cafe-masthead-primary", "aria-label": "Main navigation" }, links(sections))
    )
  );
}

function CafeFooter() {
  return h("footer", { className: "cafe-footer" },
    h("div", { className: "cafe-width cafe-footer-inner" },
      h("a", { className: "cafe-wordmark", href: "/" }, "Akogare Cafe"),
      ...footerGroups.map(({ label, links }) => h("nav", { key: label, "aria-label": label },
        h("p", null, label),
        h("ul", { role: "list" }, links.map(([name, href]) =>
          h("li", { key: href }, h("a", { href }, name))
        ))
      ))
    )
  );
}

module.exports = { CafeHeader, CafeFooter, sections, socialLinks };
