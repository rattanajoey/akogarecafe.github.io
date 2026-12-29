const { mkdirSync, readFileSync, writeFileSync } = require("node:fs");
const { join } = require("node:path");
const archive = require("../content/cineclub-archive.json");

const build = join(__dirname, "../build");
const base = "/cineclub/archive/";
const site = "https://akogarecafe.com";
const club = "https://movieclub.akogarecafe.com";
const categories = { action: "Action", drama: "Drama", comedy: "Comedy", thriller: "Thriller" };
const monthPattern = /^\d{4}-(0[1-9]|1[0-2])$/;
const dateFormat = new Intl.DateTimeFormat("en-US", {
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});
const htmlEntities = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };

const escape = value => String(value).replace(/[&<>"']/g, character => htmlEntities[character]);
const monthLabel = id => dateFormat.format(new Date(`${id}-01T00:00:00Z`));
const monthPath = id => `${base}${id}/`;
const monthName = id => monthLabel(id).split(" ")[0];
const cover = "/cineclub-media/projection-room.webp";
const arrow = symbol => `<span aria-hidden="true">${symbol}</span>`;

function page({ title, description, pathname, body, isIndex = false }) {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="${escape(description)}">
  <meta name="theme-color" content="#f5efe5">
  <link rel="canonical" href="${site}${pathname}">
  <link rel="preload" href="/fonts/instrument-serif/latin.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="/cineclub-archive.css">
  <meta property="og:title" content="${escape(title)}">
  <meta property="og:description" content="${escape(description)}">
  <meta property="og:image" content="${site}${cover}">
  <title>${escape(title)} | Akogare Cafe</title>
</head>
<body class="cineclub-archive">
  <a class="archive-skip" href="#archive-main">Skip to content</a>
  <header class="archive-masthead archive-width">
    <div class="archive-identity">
      <a class="archive-parent" href="/">${arrow("←")} Akogare Cafe</a>
      <a class="archive-brand" href="${base}"${isIndex ? ' aria-current="page"' : ''}>CineClub Cafe</a>
    </div>
    <nav aria-label="Site navigation">
      ${isIndex ? '<a href="#lineups">Lineups</a>' : `<a href="${base}">Archive</a>`}
      <a href="/guides/cineclub/">Club guide</a>
      <a class="archive-app" href="${club}/">Open CineClub ${arrow("↗")}</a>
    </nav>
  </header>
  <main id="archive-main">
    ${body}
  </main>
  <footer class="archive-footer archive-width">
    <a class="archive-footer-brand" href="/">Akogare Cafe</a>
    <nav aria-label="Akogare Cafe pages">
      <a href="/#/shogi">Shogi</a>
      <a href="/#/music">Music</a>
      <a href="/#/portfolio">Portfolio</a>
      <a href="/#/about">About</a>
      <a href="/#/contact">Contact</a>
      <a href="/#/privacy">Privacy</a>
    </nav>
  </footer>
</body>
</html>
`;
}

function writePage(pathname, html) {
  const directory = join(build, pathname);
  mkdirSync(directory, { recursive: true });
  writeFileSync(join(directory, "index.html"), html);
}

if (!Array.isArray(archive) || !archive.length) {
  throw new Error("CineClub archive needs at least one lineup.");
}

const usedMonths = new Set();
for (const month of archive) {
  const { monthId, intro, films } = month;
  if (!monthPattern.test(monthId) || usedMonths.has(monthId) || !intro?.trim()) {
    throw new Error(`Invalid or duplicate archive month ${monthId}.`);
  }
  usedMonths.add(monthId);
  if (!Array.isArray(films) || films.length !== Object.keys(categories).length) {
    throw new Error(`Missing films for ${monthId}.`);
  }
  const usedCategories = new Set();
  for (const { category, title, year, context, question, reference } of films) {
    if (!Object.hasOwn(categories, category) || usedCategories.has(category) ||
        !title?.trim() || !/^\d{4}$/.test(year) || !context?.trim() || !question?.trim() ||
        (reference && new URL(reference).protocol !== "https:")) {
      throw new Error(`Invalid archive film ${title} in ${monthId}.`);
    }
    usedCategories.add(category);
  }
}

const months = [...archive].sort((first, second) => second.monthId.localeCompare(first.monthId));
const years = [...new Set(months.map(month => month.monthId.slice(0, 4)))];
const latest = months[0];
const earliest = months.at(-1);
const filmCount = months.reduce((count, month) => count + month.films.length, 0);
const indexSections = years.map(year => `
      <section class="archive-year" id="year-${year}" aria-labelledby="label-${year}">
        <h3 id="label-${year}">${year}</h3>
        <ul class="archive-lineup-list" role="list">
          ${months.filter(month => month.monthId.startsWith(year)).map(({ monthId, films }) => `
          <li>
            <a class="archive-lineup" href="${monthPath(monthId)}" aria-label="${monthLabel(monthId)} lineup" aria-describedby="films-${monthId}">
              <time datetime="${monthId}">${monthName(monthId)}</time>
              <ul class="archive-lineup-films" id="films-${monthId}" role="list">
                ${films.map(film => `<li>${escape(film.title)}</li>`).join("\n                ")}
              </ul>
              <span class="archive-row-arrow" aria-hidden="true">→</span>
            </a>
          </li>`).join("")}
        </ul>
      </section>`).join("");

writePage(base, page({
  title: "CineClub Cafe Film Archive",
  description: "Explore CineClub Cafe’s monthly film lineups, selection notes and discussion questions.",
  pathname: base,
  isIndex: true,
  body: `<header class="archive-cover archive-width">
      <div class="archive-cover-copy">
        <p class="archive-meta">${monthLabel(earliest.monthId)} – ${monthLabel(latest.monthId)}</p>
        <h1>Film <span>archive</span></h1>
        <p class="archive-cover-intro">Browse ${filmCount} club picks, with viewing notes and a discussion question for every film.</p>
        <a class="archive-button" href="${monthPath(latest.monthId)}">Open the ${monthName(latest.monthId)} lineup ${arrow("→")}</a>
      </div>
      <div class="archive-cover-art">
        <img src="${cover}" srcset="/cineclub-media/projection-room-small.webp 720w, ${cover} 1280w" sizes="(max-width: 45rem) 94vw, (max-width: 90rem) 54vw, 46rem" width="1280" height="960" alt="Red velvet seats in an independent cinema lit by a projector beam" fetchpriority="high">
      </div>
    </header>
    <div class="archive-index archive-width" id="lineups">
      <div class="archive-index-heading">
        <h2>Monthly lineups</h2>
        <nav aria-label="Jump to a year">
          ${years.map(year => `<a href="#year-${year}">${year} ${arrow("↓")}</a>`).join("")}
        </nav>
      </div>
      ${indexSections}
    </div>`,
}));

for (const [index, month] of months.entries()) {
  const { monthId, intro, films } = month;
  const name = monthLabel(monthId);
  const older = months[index + 1];
  const newer = months[index - 1];
  const filmSections = films.map(({ category, title, year, context, question, pickNote, reference }) => `
      <section class="archive-film" aria-labelledby="${category}">
        <div class="archive-film-heading">
          <p class="archive-meta">${categories[category]} · ${year}</p>
          <h2 id="${category}">${escape(title)}</h2>
        </div>
        <div class="archive-film-notes">
          ${pickNote ? `<p class="archive-pick-note"><strong>From the original pick</strong> ${escape(pickNote)}</p>` : ""}
          <p>${escape(context)}</p>
          <div class="archive-question">
            <h3>Discussion question</h3>
            <p>${escape(question)}</p>
          </div>
          ${reference ? `<a class="archive-reference" href="${escape(reference)}">Film reference for ${escape(title)} ${arrow("↗")}</a>` : ""}
        </div>
      </section>`).join("");
  writePage(monthPath(monthId), page({
    title: `${name} Film Lineup · CineClub Cafe`,
    description: `Viewing notes and discussion questions for ${films.map(film => film.title).join(", ")}.`,
    pathname: monthPath(monthId),
    body: `<header class="archive-issue archive-width">
      <div class="archive-issue-copy">
        <a class="archive-back" href="${base}">${arrow("←")} All lineups</a>
        <h1><time datetime="${monthId}">${name}</time></h1>
        <p>${escape(intro)}</p>
      </div>
      <nav class="archive-issue-contents" aria-label="In this lineup">
        <h2>In this lineup</h2>
        <ul role="list">
          ${films.map(({ category, title }) => `
          <li><a href="#${category}">${escape(title)} ${arrow("↓")}</a></li>`).join("")}
        </ul>
      </nav>
    </header>
    <div class="archive-film-list archive-width">${filmSections}
    </div>
    <nav class="archive-month-nav archive-width" aria-label="Lineup navigation">
      ${older ? `<a href="${monthPath(older.monthId)}">${arrow("←")} ${monthLabel(older.monthId)}</a>` : ""}
      <a class="archive-button" href="${club}/club/${monthId}">Open lineup in CineClub ${arrow("↗")}</a>
      ${newer ? `<a href="${monthPath(newer.monthId)}">${monthLabel(newer.monthId)} ${arrow("→")}</a>` : ""}
    </nav>`,
  }));
}

const sitemapFile = join(build, "sitemap.xml");
const sitemap = readFileSync(sitemapFile, "utf8");
if (!sitemap.includes("</urlset>")) {
  throw new Error("The site sitemap must contain a urlset.");
}
const entries = [base, ...months.map(month => monthPath(month.monthId))]
  .map(pathname => `  <url><loc>${site}${pathname}</loc></url>`)
  .join("\n");
writeFileSync(sitemapFile, sitemap.replace("</urlset>", `${entries}\n</urlset>`));
