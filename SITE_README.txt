QUALITIDE WEBSITE (v9, 10 December 2026)

Everything the site needs is in this folder: the page, fonts, films, music
and its own copies of three.js, cannon-es and Lenis. Nothing loads from a CDN.

PUT IT ONLINE
Upload the whole folder to any static host (Netlify, Vercel, Cloudflare Pages,
or your current host). index.html is the home page.

PREVIEW IT ON YOUR COMPUTER
Double-clicking index.html will not work: browsers block the 3D scene and the
music when a page is opened as a file. Serve the folder instead, for example
with Node installed:  npx serve .   then open the address it prints.

BEFORE IT REPLACES THE LIVE SITE
- The brief form is not connected yet. In index.html, INTAKE_URL='' is empty,
  so the form shows the visitor their brief to copy. Put the address your
  current site's form posts to between the quotes, and check the field names
  (name, email, product_url, need, ...) match what that endpoint expects.
- Terms and Privacy link to qualitidestudio.com/terms.html and privacy.html,
  so keep those pages on the domain.

LICENCES
Fonts: Mona Sans and Departure Mono, SIL Open Font License (fonts/LICENSE.txt).
Libraries: three.js, cannon-es, Lenis, MIT (vendor/*/LICENSE).
Music: site soundtrack "Luxury Life" by Kulakovka, via Pixabay, credited in the footer.
Film soundtracks (Pixabay Content License): Huddle Room "Deep House Sunset" (538759),
Deepdive "Minimal Techno" (407911), Prismkit "Pure French Electro" (193388),
Bloomday "Indie Pop Lifestyle Music" (348116).
