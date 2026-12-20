# Murtuza & Zahabiya — Wedding Invitation

## Run locally
On this computer PowerShell blocks `npm`, so use `npm.cmd`:

    npm.cmd run dev          # this computer only: http://127.0.0.1:5173
    npm.cmd run dev:phone    # also visible to phones on the same Wi-Fi
    npm.cmd run build        # production files in dist/

## Versions
The same invitation is published four times, each with only some of the functions:

| Address | Functions | Card date |
|---|---|---|
| `/` | all five, 26 to 28 January (Indore and Dhule) | 26 . 01 . 2027 to 28 . 01 . 2027 |
| `/dhule/` | Darees, Baraat & Nikah, Reception (27 and 28 January) | 27 . 01 . 2027 to 28 . 01 . 2027 |
| `/nikah/` | Baraat & Nikah, Reception (28 January) | 28 . 01 . 2027 |
| `/indore/` | Sharbat, Engagement (26 January) | 26 . 01 . 2027 |

Edit only the root `index.html`; all four are built from it. A part that only some versions show is wrapped in `<!-- for: full dhule --> … <!-- end -->`, naming the versions that keep it (`full` is the root one). Anything unwrapped is in all four. `dhule/`, `nikah/` and `indore/index.html` are placeholders; `vite.config.js` builds their pages. The wardrobe numbers (01, 02…) come from the stylesheet, so they follow whichever cards a version shows. To rename an address, rename its folder and its entry in `versions` in `vite.config.js`. RSVPs from every version go to the same Sheet.

## Where things are
- `index.html` — all wording, one labelled block per section.
- `src/styles/` — one stylesheet per section (`base`, `landing`, `entrance`, `card`, `events`, `wardrobe`, `note`, `rsvp`); `reduced-motion` loads last.
- `src/js/reveal.js` — scroll fades. Add class `rv` to anything that should fade in.
- `src/js/timeline.js` — the gold thread and travelling blossom.
- `src/js/landing.js` — the envelope opening; its timings are in `T` near the top. `src/js/wardrobe.js` — the settling wardrobe cards.
- `public/art/` — pictures used on the site.
- `art-tools/` — generates `public/art/` from `art-tools/source/`. Not part of the published site.

## Adding a section
1. Add a labelled block to `index.html`.
2. Add `src/styles/<section>.css` and import it in `src/main.js`, above `reduced-motion.css`.

## Wardrobe source
Use `art-tools/source/wardrobe-guidelines.webp` (22 Nov 2026). The older PNG on the original site still mentions and shows sarees, which were removed.

## Envelope
The opening uses four layers cut from the landing photo by `art-tools/envelope.js` (`buildEnvelope()`). They are drawn, invisibly, before the tap (`prime()`), because a layer that appears late would show the letter without its envelope. If `landing-background` changes, rebuild them and re-measure `E` in `src/js/landing.js`.

## Colours
`art-tools/ivory.js` recolours everything to the landing page's palette. Remove it from `art-tools/tools.html` and run `buildAll`'s two halves (`build()`, `buildWardrobe()`) for the earlier burgundy version.

## RSVP
`src/js/rsvp.js` posts to the original Google Apps Script. **The local site is connected to the real sheet**, so a test submission adds a real row. The copy of the script in the old project does not save Arrival Location or any "No" reply.

The arrival city is sent as `arrivalLocation` and the arrival transport as `transportMode`, the names the Apps Script has always required. The form also sends `departureCity`, `departureTransport`, and `arrivalTime` and `departureTime` as 24-hour `HH:MM`. The Apps Script ignores those four until it is updated to save them.
