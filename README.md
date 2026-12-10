# qualitidestudio.com

The Qualitide website. Static files only, no build step.

- index.html: the homepage (v9, 10 Dec 2026, the 3D "dive" site; styles and scripts inline). Five films: Huddle Room, Deepdive, Prismkit, Bloomday and the Qualitide film (`studio`). See SITE_README.txt
- media/: the films (<id>-1080.mp4, <id>-720.mp4, <id>-loop.mp4 for the 3D scene, <id>.jpg posters), site music and favicons; fonts/ and vendor/ (three.js, cannon-es, Lenis) are local copies
- work.html and web/: the previous site's films page and films, kept so old links keep working
- work.html: the films page (all samples, filters, lightbox)
- terms.html, privacy.html: legal pages linked from the footer and the brief form
- web/: the films (*.mp4) and their posters (*.jpg); reel_m.mp4 is the lighter hero film for phones
- _headers: caching for the films (Netlify and Cloudflare Pages both read it)

Hosting: build command empty, output / publish directory "/".
The free storyboard form posts to the intake Apps Script (INTAKE_URL in index.html). Visitor counts: GoatCounter (cookie-free), code `qualitide`.
Prices must match `studio/PRICES.md` in qualitide-intake (monthly: 4 = $900, 6 = $1,290, 8 = $1,640, +$190 a reel up to 24; reels up to 20 s).

Unzipping: the site comes in 5 zips. Unzip all of them into the same folder (say "yes" to merging the web folder); you then have index.html plus web/ with 11 films and 11 posters.
