// Guards on the content files: the mistakes that are easy to make when editing them by hand.
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { flavorWheel } from "../lib/flavors.ts";
import { dayOrder } from "../lib/status.ts";
import { amenities } from "./amenities.ts";
import { booking } from "./booking.ts";
import { allBeers, allSeltzers, drinks, drinksOnTap, findDrink, formatAbv, rotationPending, seltzersPouring } from "./drinks.ts";
import { home } from "./home.ts";
import { hoursExceptions, weeklyHours } from "./hours.ts";
import { notice } from "./notice.ts";
import { pages, roomLine } from "./pages.ts";
import { photoList } from "./photos.ts";
import { questions } from "./questions.ts";
import { nav, routes, site } from "./site.ts";

const questionIds = new Set<string>(questions.map((question) => question.id));
const publicFile = (path: string) => new URL(`../../public${path}`, import.meta.url);

/** Every string in a block of copy. A line that takes a number is called with one. */
function linesOf(copy: unknown): string[] {
  if (typeof copy === "string") return [copy];
  if (typeof copy === "function") return linesOf(copy(12));
  if (copy && typeof copy === "object") return Object.values(copy).flatMap(linesOf);
  return [];
}

test("the stylesheets only point at brand files and fonts that are in public/", () => {
  const sheets = ["tokens.css", "components.css", "site.css"].map((name) => readFileSync(new URL(`../app/${name}`, import.meta.url), "utf8"));
  const paths = sheets.flatMap((css) => [...css.matchAll(/url\("(\/[^"]+)"\)/g)].map((match) => match[1]));
  for (const wanted of ["/images/mark-lockup.svg", "/images/mark-skull.svg", "/images/marble-01-dark.webp", "/images/marble-01-light.webp"]) {
    assert.ok(paths.includes(wanted), `${wanted} is missing from the stylesheets`);
  }
  for (const path of paths) assert.ok(existsSync(publicFile(path)), `${path} is not in public/`);
});

// Two things measured in Safari's engine (WebKit) on the brand build. Each one cost the page its mark or left it loading.
test("no stylesheet keeps a url() in a custom property: in Safari the mark then fails to paint on some pages", () => {
  for (const name of ["components.css", "site.css"]) {
    const css = readFileSync(new URL(`../app/${name}`, import.meta.url), "utf8");
    assert.doesNotMatch(css, /--[\w-]+\s*:\s*url\(/, `${name} holds a url() in a variable`);
  }
});

test("only one font is preloaded: with two, Safari never finishes its font loading on later pages", () => {
  const layout = readFileSync(new URL("../app/layout.tsx", import.meta.url), "utf8");
  const preloads = layout.match(/<link rel="preload"[^>]*as="font"/g) ?? [];
  assert.equal(preloads.length, 1);
});

test("page copy keeps the voice: no exclamation marks, no \"craft\", nothing long", () => {
  const lines = [...linesOf(home), ...linesOf(pages), ...linesOf(rotationPending), roomLine];
  assert.ok(lines.length > 20);
  for (const line of lines) {
    assert.doesNotMatch(line, /!/, line);
    assert.doesNotMatch(line, /\b(hand)?craft(ed)?\b/i, line);
    assert.ok(line.length <= 100, `too long for this site: ${line}`);
  }
});

test("every drink has its own web address", () => {
  const slugs = drinks.map((drink) => drink.slug);
  assert.equal(new Set(slugs).size, slugs.length);
  for (const slug of slugs) assert.match(slug, /^[a-z0-9]+(-[a-z0-9]+)*$/, slug);
  assert.equal(findDrink("slo-blue-razz")?.name, "Slo Blue Razz");
  assert.equal(findDrink("no-such-drink"), undefined);
});

test("the tap list never holds more drinks than there are taps", () => {
  assert.ok(drinksOnTap.length <= site.tapCount, `${drinksOnTap.length} drinks on ${site.tapCount} taps`);
});

test("every seltzer has a color from the wheel, or is marked clear", () => {
  const allowed = new Set<string>([...flavorWheel, "clear"]);
  for (const seltzer of allSeltzers) assert.ok(allowed.has(seltzer.flavor), `${seltzer.name}: ${seltzer.flavor}`);
});

test("every beer shade is 1 to 6, and beers are listed light to dark", () => {
  for (const beer of allBeers) {
    if (beer.shade !== undefined) assert.ok(beer.shade >= 1 && beer.shade <= 6, beer.name);
  }
  const shades = allBeers.map((beer) => beer.shade ?? 7);
  assert.deepEqual(shades, [...shades].sort((first, second) => first - second));
});

test("a kicked seltzer is on the list but not pouring", () => {
  for (const seltzer of seltzersPouring) assert.equal(seltzer.kickedAt, undefined);
  for (const drink of drinks) if (drink.kickedAt) assert.ok(drink.onTap, `${drink.name} is kicked but not on the list`);
});

test("ABV always shows one decimal", () => {
  assert.equal(formatAbv(6), "6.0%");
  assert.equal(formatAbv(10.5), "10.5%");
  for (const drink of drinks) assert.ok(drink.abv > 0 && drink.abv < 20, drink.name);
});

test("open days open before they close, in 24-hour HH:MM", () => {
  const days = [...dayOrder.map((day) => weeklyHours[day]), ...hoursExceptions.map((exception) => exception.hours)];
  for (const hours of days) {
    if (hours.kind !== "open") continue;
    assert.match(hours.opens, /^([01]\d|2[0-3]):[0-5]\d$/);
    assert.match(hours.closes, /^([01]\d|2[0-4]):[0-5]\d$/);
    assert.ok(hours.opens < hours.closes, `${hours.opens} to ${hours.closes}`);
  }
});

test("hours exceptions are dated YYYY-MM-DD and say why", () => {
  for (const exception of hoursExceptions) {
    assert.match(exception.date, /^\d{4}-\d{2}-\d{2}$/);
    assert.ok(exception.reason.trim().length > 0, exception.date);
  }
});

test("every Confirm tag points at a question that exists", () => {
  for (const amenity of amenities) if (amenity.question) assert.ok(questionIds.has(amenity.question), amenity.term);
  for (const fact of booking.facts) if (fact.question) assert.ok(questionIds.has(fact.question), fact.label);
  assert.equal(questionIds.size, questions.length, "two questions share an id");
});

test("an amenity with no answer yet is tied to a question", () => {
  for (const amenity of amenities) {
    if (amenity.kind === "unknown") assert.ok(amenity.question, `${amenity.term} has no answer and no question`);
    else assert.ok(amenity.answer && amenity.detail, `${amenity.term} needs an answer and a sentence`);
  }
});

test("a photo that is in place has its file, its size, alt text and a credit", () => {
  for (const photo of photoList) {
    if (!photo.src) continue;
    assert.ok(existsSync(publicFile(photo.src)), `${photo.src} is not in public/`);
    assert.ok(photo.width && photo.height, `${photo.src} needs width and height`);
    assert.ok(photo.alt && photo.alt.length > 20, `${photo.src} needs alt text`);
    assert.ok(photo.credit, `${photo.src} needs a credit`);
  }
  const ids = photoList.map((photo) => photo.id);
  assert.equal(new Set(ids).size, ids.length);
});

test("a notice always has an expiry", () => {
  if (notice) assert.ok(!Number.isNaN(Date.parse(notice.expires)), "notice.expires is not a date");
});

test("header links go to real routes and the site address has no trailing slash", () => {
  const known = new Set<string>(Object.values(routes));
  for (const link of nav) assert.ok(known.has(link.href), link.href);
  assert.doesNotMatch(site.url, /\/$/);
});
