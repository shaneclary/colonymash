# Colony Mash website

Site for Colony Mash Brewing Co. (Atascadero, CA). Next.js App Router, React, TypeScript, plain CSS, all pages
static. Shane Clary is building it for the owners, Erik Knapp and Ethan Krout.

## Rules

- **Color is seltzer.** Every seltzer wears its own color, on tap or not (full dot and solid edge when on tap,
  empty ring and dashed edge when not). Everything else, beer included, is black, white or grey. Do not add an
  accent color, a shadow, a gradient or a rounded card.
- **Purple leads.** The lead seltzer (`leadSeltzer` in `src/content/drinks.ts`, Purple Reign) gives the site its
  lead color: the wide middle stripe of the flight and the ground of the home page's seltzer section. It is still
  a seltzer color on seltzer things. It does not go on beer, the can, buttons or the header.
- **Black and white is the can.** Marble (`cm-marble`) belongs to black and white only: the home hero, a beer's
  page, the age gate, the not-found page. Words never sit on marble; they sit on a `cm-canlabel`, the black panel
  from the can. Seltzer is flat color, never marbled. Round things that are not a state belong to seltzer
  color only: the roundel (the skull on a black disc) and the fizz, the flat white bubbles that rise through the
  flight (`cm-spectrum`). Bubbles are flat rings and dots, never shaded.
- **Titles are in the mark voice** (`cm-mark-*`). A seltzer's name and a seltzer section's title use the wide voice
  (`cm-shout`). `cm-sign-md` and `cm-sign-sm` are for signs inside cards and pills. The mark, the marble and the
  mark typeface are stand-ins until the brewery sends its own files: see "The brand layer" in `README.md`.
- **No invented facts.** The site was built from public listings. Anything the owners have not confirmed gets an
  entry in `src/content/questions.ts` and a `<Confirm id="..." />` beside it. Do not add prices, tasting notes,
  events, policies or quotes that no source supports.
- **Content lives in `src/content`.** Components do not hold copy or facts.
- **Colors and type come from `design/tokens.json`.** Run `npm run tokens` after editing it. Never edit
  `src/app/tokens.css` by hand. No hex values in `site.css` or in components.
- **`src/app/components.css` is the style guide's component sheet.** Change a component there, and keep page
  layout in `site.css`.
- **Tests first for logic.** Each file in `src/lib` has a test beside it. Content guards are in
  `src/content/content.test.ts`. Files under `src/lib` and `src/content` import each other with the `.ts`
  extension so Node can run the tests directly.
- **Photos:** place, people and beer are shown in black and white (`treatment: "bw"`); seltzer is shown in color.
  Only the brewery's own photos, with a credit, and `rightsConfirmed` set honestly.
- **Do not push to `main`, deploy, or set `NEXT_PUBLIC_INDEXABLE` without Shane's OK.** `docs/LAUNCH.md` is the
  gate.

## Commands

```
npm run dev | npm test | npm run typecheck | npm run build | npm run tokens
```

## Voice

Plain and short. Say the fact, then stop. Times as "4–8 PM". ABV to one decimal. No exclamation marks, no
"craft", no "handcrafted", no puns on the skull.
