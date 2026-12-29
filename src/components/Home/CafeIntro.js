const React = require("react");

function CafeIntro() {
  return React.createElement(
    "section",
    { className: "cafe-intro", "aria-labelledby": "cafe-title" },
    React.createElement("h1", { id: "cafe-title" }, "Akogare Cafe"),
    React.createElement(
      "p",
      null,
      "Joey Rattana’s home for Shogi, film, and independent projects. Practice piece movement on the Shogi board or join CineClub Cafe to watch and discuss four member-picked films each month."
    ),
    React.createElement(
      "nav",
      { "aria-label": "Explore Akogare Cafe" },
      React.createElement("a", { href: "/cineclub/archive/" }, "CineClub film archive"),
      React.createElement("a", { href: "/guides/shogi/" }, "Shogi practice guide"),
      React.createElement("a", { href: "/guides/cineclub/" }, "How CineClub Cafe works")
    )
  );
}

module.exports = CafeIntro;
