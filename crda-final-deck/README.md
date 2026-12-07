# Final presentation

Week 12, 11 December 2026. 14 slides: title, 12 content slides, references.

- **Read it:** [`docs/crda-final-slides.pdf`](docs/crda-final-slides.pdf) and [`docs/speaker-notes.md`](docs/speaker-notes.md).
- **Run it** (Node 20 or newer): `npm ci`, then `npm run dev`. Press `S` for speaker view.

## When new results arrive

```
npm run collect        # re-reads ../results and updates every number
npm test               # numbers match the raw files; slide wording still holds
npm run build && npm run pdf && npm run notes
npm run test:browser   # nothing runs off a slide
```

`npm run pdf` and `npm run test:browser` need a Chromium browser. Run `npx playwright install chromium`, or point `CHROME_PATH` at an installed Chrome (on a Mac: `CHROME_PATH="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"`). On our Mac the test "14 slides, offline, no console errors" fails with a 404 console error. It failed the same way before our last changes and we have not found the cause.

If the last unit test fails, the new results contradict a sentence on a slide: reword it.

## Where things are

| What | File |
|---|---|
| Speakers, draft mark (`DRAFT`, now `false`), items to confirm | `src/config/deck.config.ts` |
| Slide text | `src/slides/` |
| Speaker notes | `src/content/notes.ts` |
| References (ACM style, numbered automatically) | `src/content/references.ts` |
| Paper values (from the authors' saved results, MIT licence) | `data/paper.json` |

## Status (7 December 2026)

- All 30 new results are in and the deck numbers are re-read from them (`npm run collect`). `DRAFT` is `false`.
- **Still open** (`npm run validate:ready` lists it): everyone checks their line on "Who did what", then set `rolesAgreed` to `true` in `src/config/deck.config.ts`.
- The slides and notes are written to be read aloud, but each speaker should still put their own slides and notes in their own words.
- Rehearse with a stopwatch: the notes are modelled at about 12:27 and the slot is 12 to 15 minutes.

(Dataset licences were checked on 4 December 2026: see [`../results/dataset_licences.md`](../results/dataset_licences.md).)
