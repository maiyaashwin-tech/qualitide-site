# qualitidestudio.com

"Motion sold separately." The Qualitide website is a shop wall: every film is a toy in a clear pack, and the cursor that jumps out of the first pack does the rest of the work. Static files only, no libraries, nothing loads from a CDN.

- `index.html`: the page and its words. `page.css`: the look. `site.js`: everything that moves, and the brief form
- `films.js`: the films on the wall and the reels in the blister pack
- `a/`: the drawn things (cards, hook, tape measure) and `a/packs/`: each film's toy
- `still/`: the pictures of the still page, for visitors who switch motion off or whose computer has no graphics
- `terms.html`, `privacy.html` (look: `doc.css`), `404.html`, and `work.html`, which sends the address in older emails to the films
- `fonts/`: Archivo, SIL Open Font License (`fonts/LICENSE.txt`)
- `_headers` is read by Netlify and Cloudflare Pages only

## Add a film

1. `films/<id>.mp4` (720p), `films/<id>-loop.mp4` (a few silent seconds for the card), `posters/<id>.jpg`. `films/<id>-1080.mp4` is optional and plays on big sharp screens
2. One line in `films.js`: id, title, kind, card colour, ink colour. The card prints itself. Leave `toy` out and the pack gets the standard toy in the film's colour. `line` replaces the words "Launch film" at the bottom right of the card
3. The last hook always holds the empty pack "Yours", and the yellow sign "This hook is free. So is the storyboard." takes the hooks between it and the last film. Both lead to the brief, need no line, and move along by themselves when films are added

## Add a reel

`reels/<name>.mp4` and `reels/<name>.jpg`, then replace one of the eight lines in `REELS`.

## Rules

The brief form posts to the intake Apps Script (`INTAKE_URL` in `index.html`). Visitor counts: GoatCounter, no cookies. Prices and delivery times must match `studio/PRICES.md` in qualitide-intake: a launch film of 90 seconds is $2,000, monthly motion is $4,000 a month for 8 reels, and everything is ready 72 hours after the storyboard is approved.

The music in the films is licensed. Reply Nobody plays with voice and sound effects only, because its own cut uses a released song.
