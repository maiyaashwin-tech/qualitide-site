# qualitidestudio.com

"Motion sold separately." The Qualitide website is a shop wall: every film is a toy in a clear pack, and the cursor that jumps out of the first pack does the rest of the work. Static files only, no libraries, nothing loads from a CDN.

- `index.html`: the page and its words. `page.css`: the look. `site.js`: everything that moves, and the brief form
- `films.js`: the films on the wall and the reels in the blister pack
- `prices.js`: every price, the rules that add them up, and the sliders. The pages, the brief and the numbers in the texts all ask this file
- `a/`: the drawn things (cards, hook, tape measure) and `a/packs/`: each film's toy
- `still/`: the pictures of the still page, for visitors who switch motion off or whose computer has no graphics
- `launch-films/`, `monthly-motion/`, `creative-films/`, `pricing/`, `films/` and one page for every film: the shelf pages, for people who come from a search. Look: `shelf.css`. Form and previews: `shelf.js`. Printed by `tools/build.mjs`, never edited by hand
- `board/`: the storyboard on the launch page. `faceup-<n>.webp` is the drawing, `faceup-<n>.mp4` the same seconds of the finished film behind it. The words are in `board` in `tools/content.mjs`
- `sitemap.xml`, `robots.txt`, `llms.txt`: printed too. `og/`: the pictures that show when a page is shared
- `terms.html`, `privacy.html` (look: `doc.css`), `404.html`, and `work.html`, which sends the address in older emails to the films
- `fonts/`: Archivo, SIL Open Font License (`fonts/LICENSE.txt`)
- `_headers` is read by Netlify and Cloudflare Pages only

## Add a film

1. `films/<id>.mp4` (720p), `films/<id>-loop.mp4` (a few silent seconds for the card), `posters/<id>.jpg`. `films/<id>-1080.mp4` is optional and plays on big sharp screens
2. One line in `films.js`: id, title, kind, card colour, ink colour, and the two lines on the shelf label under the pack: `use` (who it helps, it reads "For ...") and `odd` (what no other film has). The card prints itself. Leave `toy` out and the pack gets the standard toy in the film's colour. `line` replaces the words "Launch film" at the bottom right of the card
3. The last hook always holds the empty pack "Yours", and the yellow sign "This hook is free. So is the storyboard." takes the hooks between it and the last film. Both lead to the brief, need no line, and move along by themselves when films are added
4. Its own page: one entry in `tools/content.mjs` (what makes it different, what it is good for, what happens in it, one idea to steal, every word that is spoken, and `up`, the day it went online), then the two commands below. The build stops if a film on the wall has no page
5. A film without a page gets `page:false` in its line. It hangs on the home page wall and opens the player, and no other page names it

The toys of Koido, Faceup, Fanal, Bloomday, Clew, Placket and Mild are cut out of one sharp frame of each film. `a/packs/<toy>_t.webp` is the toy (740 x 746, see-through), `_f.webp` the folds of the plastic around it.

## Add a reel

1. Three files in `reels/`: `<id>.mp4`, the whole film with its music (1080 x 1920, at most 95 MB, because GitHub refuses 100); `<id>-loop.mp4`, about six silent seconds at 720 x 1280 that play by themselves (at most 4 MB); `<id>.webp`, the cover at 720 x 1280: `ffmpeg -i cover.jpg -vf scale=720:-2 -quality 70 reels/<id>.webp`. Both films need `-movflags +faststart`, so that they start before they are loaded
2. One line on top of `REELS` in `films.js`: id, title, one sentence about it, `use` (who it is for), `odd` (what no other reel has), the colour of the room it plays in, the ink on that colour. The first eight lines are in the pack, on the home page and on the monthly page. The shelf below it shows all of them
3. The two commands below. The shelf shows a new line without them, but search engines read the printed page

The whole film loads only when somebody presses a reel. Never put it where it plays by itself. GitHub asks for less than 1 GB for the whole site and about 100 GB of traffic a month: that is roughly 2,900 whole reels. If the site ever gets near that, the films move to a video host.

The music in the reels here is licensed for a business (the list is in the studio's private repo). The versions with famous songs are for social media only and never go on the site.

## Change a shelf page

The words are in `tools/content.mjs`. Then:

```
node tools/build.mjs    prints the pages, the sitemap, robots.txt and llms.txt
node tools/og.mjs       makes the sharing pictures again, only when a headline or a price on a card changed
node tools/check.mjs    says YES, or what is wrong
```

Nothing goes live on a NO. The check refuses titles that get cut off, two pages with the same title, dead links, pages with fewer than two ways in, prices that disagree with the terms, empty promises, unfinished sentences, our name without "Studio", a page that lost the form address or the counter, and missing files such as `CNAME`.

## Being found

One page for one question, answered in the first two sentences. Few pages, each worth reading. Only facts from this studio, or with a source and a date.

The line `google-site-verification` in `index.html` proves to Google Search Console that the site is ours. It stays in.

`526dcecf6e4490362c7f1ffb78e48e4e.txt` does the same for Bing and the search engines that share its news (IndexNow; the assistants that search with Bing find us there too). After a change to the pages, `node tools/tell.mjs` tells them which addresses to read again. Google reads the sitemap by itself.

Once a month, from Google Search Console: a page just below the first ten results gets better words, a page that is seen but not clicked gets a new title, a page nobody links to gets two links, two pages with the same question become one, and a question without a page gets one.

Never: swapped or bought links, pages by the hundred, hidden words, invented reviews, clients or numbers, promises about views.

## Where a brief came from

`Came` in `site.js` and the last part of `shelf.js` remember the website, search or campaign link that brought somebody here, and the page they landed on. It travels from page to page in the link (`?ref=` and `&via=`), never in a cookie, and arrives with the brief in `came_from` and at the end of `package`, like `Launch film, up to 60 seconds, $2,000 · like Koido · came from google.com > /launch-films/`.

GoatCounter counts the pages, the films played, the sliders moved, the films somebody wants one like, the briefs started, sent and failed, and the clicks on "Book 15 minutes". No cookies.

## Prices

| What | Price |
|---|---|
| Launch film, 16:9 and 9:16 | 30 s $1,200, 45 s $1,600, 60 s $2,000, 75 s $2,400, 90 s $2,800 |
| Every further film in the same look | $200 less |
| Monthly motion, reels of up to 40 seconds | 4 for $2,400, 8 for $4,000, 12 for $5,700 a month |
| A film and a month ordered together | $400 off the first month |
| Trial, 2 reels | $900, off the first month if they start within 30 days |
| Creative film | from $700, the exact price comes with the storyboard |
| 5 films, 16 reels a month, or more | they write to us |

They stand in `prices.js`, and everything on the pages counts with it. `terms.html` and the few fixed words in `index.html` (the starting positions of the sliders, the "from" prices and the data for search engines) are written by hand, and they must match `studio/PRICES.md` in qualitide-intake. Change all of them in one go, build, make the sharing pictures again, then run the check. Nothing is promised that is not in the terms.

The sliders start on the pack we would take: one film of 60 seconds, eight reels. A new stop for the reels needs a line in `SET` in `site.js` too, because the pack on the page is printed for it.

## Rules

Always "Qualitide Studio" in titles, descriptions, headers and footers. "Qualitide" alone is another company on Google. The labels printed on the packs may stay short.

The brief form posts to the intake Apps Script (`INTAKE_URL` in every page that has a form). Page addresses never change once they are live. A push to `main` is live within minutes, so one change is one commit, after Ashwin has seen the preview and said yes.

The music in the films is licensed. Reply Nobody plays with voice and sound effects only, because its own cut uses a released song.
