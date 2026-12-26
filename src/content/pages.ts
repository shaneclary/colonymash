// Titles and opening lines for the inner pages. Plain and short: say the fact, then stop.
// These restate facts kept elsewhere in src/content. Nothing here is a new fact about the brewery.

/** The room in one line. From the Visit page's seating answer and the last line of the story. */
export const roomLine = "A small room with long bars, built for talking. Everyone is welcome.";

export const pages = {
  onTap: {
    title: "What's pouring",
    lede: (taps: number) => `${taps} taps of beer and hard seltzer.`,
    toGoAction: "Ask about cans and kegs",
    archiveAction: "Past releases",
  },
  seltzer: {
    title: "Seltzer, in color",
    lede: (count: number) => `${count} seltzers so far.`,
    onTitle: "On tap now",
    allTitle: "Every seltzer",
    /** More seltzers than taps, so this is true whatever the list says. */
    allNote: "They are not all on at once.",
    allLink: "See what's pouring",
  },
  colony: {
    title: "The Colony",
    follow: {
      title: "Follow along",
      body: "We post news on Instagram. Text alerts are not on yet.",
      action: "Instagram",
      previewAction: "See the alerts preview",
    },
    rotation: {
      title: "The rotation",
      body: "The list changes with the kegs. Every past release is in the archive.",
      action: "What's pouring",
      archiveAction: "Past releases",
    },
    visitAction: "Plan a visit",
  },
};
