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

function page({ title, description, pathname, body, month }) {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="${escape(description)}">
  <meta name="theme-color" content="#1a1a1a">
  <link rel="canonical" href="${site}${pathname}">
  <link rel="stylesheet" href="/cafe-reading.css">
  <link rel="stylesheet" href="/cineclub-archive.css">
  <title>${escape(title)} | Akogare Cafe</title>
</head>
<body class="cafe-reading cineclub-archive">
  <nav class="archive-nav" aria-label="Site navigation">
    <a href="/">Akogare Cafe</a>
    ${month ? `<a href="${base}">CineClub archive</a>` : '<a href="/guides/cineclub/">How CineClub works</a>'}
    <a href="${club}/">CineClub Cafe app</a>
  </nav>
  <main>
    ${body}
  </main>
  <footer class="archive-footer">
    <nav aria-label="Cafe information">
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
const indexSections = years.map(year => `
    <section class="archive-year" aria-labelledby="year-${year}">
      <h2 id="year-${year}">${year}</h2>
      <ul class="archive-index-grid">
        ${months.filter(month => month.monthId.startsWith(year)).map(({ monthId, films }) => `
        <li class="archive-index-card">
          <h3><a href="${monthPath(monthId)}"><time datetime="${monthId}">${monthLabel(monthId)}</time></a></h3>
          <ul>
            ${films.map(film => `<li>${escape(film.title)}</li>`).join("\n            ")}
          </ul>
        </li>`).join("")}
      </ul>
    </section>`).join("");

writePage(base, page({
  title: "CineClub Cafe Film Archive",
  description: "Explore CineClub Cafe’s monthly film lineups, selection notes and discussion questions.",
  pathname: base,
  body: `<header class="archive-hero">
      <h1>CineClub Cafe Film Archive</h1>
      <p>Browse the club’s four monthly picks. Each lineup comes with viewing notes, original recommendations where available, and a question for each film.</p>
    </header>
    ${indexSections}`,
}));

for (const [index, month] of months.entries()) {
  const { monthId, intro, films } = month;
  const name = monthLabel(monthId);
  const older = months[index + 1];
  const newer = months[index - 1];
  const filmCards = films.map(({ category, title, year, context, question, pickNote, reference }) => `
      <section class="archive-film" aria-labelledby="${category}">
        <p class="archive-film-meta">${categories[category]} · ${year}</p>
        <h2 id="${category}">${escape(title)}</h2>
        ${pickNote ? `<p class="archive-pick-note"><strong>From the original pick</strong> ${escape(pickNote)}</p>` : ""}
        <p>${escape(context)}</p>
        <h3>Discussion question</h3>
        <p>${escape(question)}</p>
        ${reference ? `<p class="archive-reference"><a href="${escape(reference)}">Film reference for ${escape(title)}</a></p>` : ""}
      </section>`).join("");
  writePage(monthPath(monthId), page({
    title: `${name} Film Lineup · CineClub Cafe`,
    description: `Viewing notes and discussion questions for ${films.map(film => film.title).join(", ")}.`,
    pathname: monthPath(monthId),
    month,
    body: `<header class="archive-hero">
      <h1>${name} lineup</h1>
      <p>${escape(intro)}</p>
    </header>
    <div class="archive-film-grid">${filmCards}
    </div>
    <nav class="archive-month-nav" aria-label="Lineup navigation">
      ${older ? `<a href="${monthPath(older.monthId)}">Earlier · ${monthLabel(older.monthId)}</a>` : ""}
      <a href="${club}/club/${monthId}">Open ${name} in CineClub Cafe</a>
      ${newer ? `<a href="${monthPath(newer.monthId)}">Later · ${monthLabel(newer.monthId)}</a>` : ""}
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
