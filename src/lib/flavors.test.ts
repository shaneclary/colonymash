// Flavor order and which ink goes on which flavor.
import { test } from "node:test";
import assert from "node:assert/strict";
import { byFlavorWheel, centeredOn, flavorWheel, inkOnFlavor } from "./flavors.ts";

test("the wheel has the twelve flavors from the style guide, red around to berry", () => {
  assert.deepEqual(flavorWheel, [
    "red", "pink", "coral", "orange", "mango", "yellow", "lime", "green", "aqua", "blue", "purple", "berry",
  ]);
});

test("byFlavorWheel sorts seltzers into a spectrum, with clear pours last", () => {
  const pours = [{ flavor: "purple" }, { flavor: "clear" }, { flavor: "red" }, { flavor: "green" }, { flavor: "orange" }] as const;
  assert.deepEqual([...pours].sort(byFlavorWheel).map((pour) => pour.flavor), ["red", "orange", "green", "purple", "clear"]);
});

test("only blue, purple and berry take light ink", () => {
  const light = flavorWheel.filter((flavor) => inkOnFlavor(flavor) === "light");
  assert.deepEqual(light, ["blue", "purple", "berry"]);
});

test("centeredOn turns a row around so the chosen item sits in the middle, keeping the order", () => {
  assert.deepEqual(centeredOn(["a", "b", "c", "d", "e"], "e"), ["c", "d", "e", "a", "b"]);
  assert.deepEqual(centeredOn(["a", "b", "c", "d", "e"], "c"), ["a", "b", "c", "d", "e"]);
  assert.deepEqual(centeredOn(["a", "b", "c", "d"], "a"), ["c", "d", "a", "b"]);
});

test("centeredOn leaves the row alone when the item is not in it", () => {
  assert.deepEqual(centeredOn(["a", "b", "c"], "z"), ["a", "b", "c"]);
  assert.deepEqual(centeredOn([], "z"), []);
});
