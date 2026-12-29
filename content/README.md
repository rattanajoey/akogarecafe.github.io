# CineClub Cafe film archive

Add published lineups to [cineclub-archive.json](cineclub-archive.json), using the [published CineClub lineups](https://movieclub.akogarecafe.com/api/club/published-slates) to verify the month and four club categories. Each entry includes a viewing note and a film-specific discussion question. The optional pick note summarizes a publicly shared recommendation from the original submission. Use a reference link for details drawn from a festival, distributor, or other primary source.

Running `npm run build` renders the archive index and dated lineup pages as HTML and adds their canonical URLs to the output sitemap.
