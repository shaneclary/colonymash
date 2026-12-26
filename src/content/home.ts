// The words on the home page. They restate facts kept in site.ts, hours.ts, drinks.ts and amenities.ts.
// Nothing here is a new fact about the brewery: no prices, no tasting notes, no promises.
import { roomLine } from "./pages.ts";

export const home = {
  hero: {
    /** "Seltzery" is the brewery's own word, from its Instagram bio. */
    title: "Brewery & seltzery",
    place: "Atascadero, California",
    taps: (count: number) => `${count} taps`,
    primaryAction: "What's pouring",
    secondaryAction: "Get directions",
  },
  seltzer: {
    title: "Seltzer, in color",
    count: (count: number) => `${count} seltzers so far.`,
    action: "See every seltzer",
    /** Read out for the band of color, which is a picture of the list and not the list. */
    bandLabel: "Every seltzer, in color",
  },
  pouring: {
    title: "What's pouring",
    listAction: "The tap list",
    archiveAction: "Past releases",
  },
  beer: {
    title: "Beer, in black and white",
    count: (count: number) => `${count} beers so far, light to dark.`,
    toGoTitle: "Cans and kegs to go",
    toGo: "Ask for cans, packs or kegs. We confirm what is packaged, the price and the pickup.",
    toGoNote: "A request, not an order. Nothing is charged online.",
    action: "Ask about cans and kegs",
  },
  visit: {
    title: "Come by",
    room: roomLine,
    action: "Hours, directions and house rules",
  },
};
