// Where share images and canonical links are built from.
import { test } from "node:test";
import assert from "node:assert/strict";
import { metadataOrigin } from "./site-origin.ts";

const brewery = "https://www.colonymashbrewing.com";

test("a live site is built from the brewery's own address, wherever it is hosted", () => {
  assert.equal(
    metadataOrigin({ siteUrl: brewery, indexable: true, vercelEnv: "production", productionHost: "colonymash.vercel.app", deploymentHost: "colonymash-abc.vercel.app" }),
    brewery,
  );
});

test("the draft on its production address uses that address, so a pasted link shows its picture", () => {
  assert.equal(
    metadataOrigin({ siteUrl: brewery, indexable: false, vercelEnv: "production", productionHost: "colonymash.vercel.app", deploymentHost: "colonymash-abc.vercel.app" }),
    "https://colonymash.vercel.app",
  );
});

test("a draft preview uses the address of that one deployment", () => {
  assert.equal(
    metadataOrigin({ siteUrl: brewery, indexable: false, vercelEnv: "preview", productionHost: "colonymash.vercel.app", deploymentHost: "colonymash-abc.vercel.app" }),
    "https://colonymash-abc.vercel.app",
  );
});

test("off the host, or with nothing to go on, it falls back to the brewery's address", () => {
  assert.equal(metadataOrigin({ siteUrl: brewery, indexable: false }), brewery);
  assert.equal(metadataOrigin({ siteUrl: brewery, indexable: false, vercelEnv: "production" }), brewery);
  assert.equal(metadataOrigin({ siteUrl: brewery, indexable: false, vercelEnv: "preview", deploymentHost: "" }), brewery);
});
