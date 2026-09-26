import assert from "node:assert/strict";
import { describe, it } from "node:test";
import sitemap from "../app/sitemap";
import {
  cropHrefForRotationName,
  cropPagePaths,
  cropPages,
  cropPageSlugs,
  getCropPage,
} from "./crops";
import { categories, siteUrl } from "./site";

describe("crop pages", () => {
  it("publishes only the four Priority-1 wholesale routes", () => {
    assert.deepEqual([...cropPageSlugs], [
      "callaloo",
      "scotch-bonnet-peppers",
      "cassava-yuca",
      "calabaza",
    ]);
    assert.deepEqual(
      cropPages.map((crop) => crop.slug),
      [...cropPageSlugs],
    );
    assert.deepEqual(cropPagePaths, [
      "/produce/callaloo",
      "/produce/scotch-bonnet-peppers",
      "/produce/cassava-yuca",
      "/produce/calabaza",
    ]);
  });

  it("ties each page to a published rotation name and its typical season", () => {
    const expectedNames = {
      callaloo: "Callaloo",
      "scotch-bonnet-peppers": "Scotch bonnet pepper",
      "cassava-yuca": "Cassava (yuca)",
      calabaza: "Calabaza",
    } as const;

    for (const crop of cropPages) {
      assert.equal(crop.rotationName, expectedNames[crop.slug]);
      const category = categories.find((entry) => entry.crops.includes(crop.rotationName));
      assert.ok(category, crop.rotationName);
      assert.equal(crop.categoryId, category.id);
      const season = crop.sections.find((section) => section.id === "season");
      assert.ok(season);
      assert.match(season.body, new RegExp(category.season));
      assert.match(season.body, /typical/i);
    }
  });

  it("keeps callaloo as Caribbean amaranth and cassava as yuca", () => {
    const callaloo = getCropPage("callaloo");
    const cassava = getCropPage("cassava-yuca");
    const calabaza = getCropPage("calabaza");
    assert.ok(callaloo);
    assert.ok(cassava);
    assert.ok(calabaza);
    assert.match(callaloo.lede, /Caribbean amaranth/);
    assert.match(cassava.heading, /Cassava \(yuca\)/);
    assert.match(calabaza.lede, /West Indian pumpkin/);
  });

  it("does not invent prices, packs, competitor marks, or a Hendry farm", () => {
    const text = cropPages
      .flatMap((crop) => [crop.lede, crop.description, ...crop.sections.map((section) => section.body)])
      .join("\n");

    assert.doesNotMatch(text, /\$\d/);
    assert.doesNotMatch(text, /yucca/i);
    assert.doesNotMatch(text, /slimcado/i);
    assert.doesNotMatch(text, /caribbean red/i);
    assert.doesNotMatch(text, /labelle/i);
    assert.doesNotMatch(text, /hendry/i);
    assert.doesNotMatch(text, /largest/i);
    assert.doesNotMatch(text, /#1/);
    assert.doesNotMatch(text, /\bMOQ\b/i);
    assert.doesNotMatch(text, /acreage/i);

    for (const crop of cropPages) {
      assert.equal("price" in crop, false);
      assert.equal("sku" in crop, false);
    }
  });

  it("links rotation names that have pages and leaves the rest unlinked", () => {
    assert.equal(cropHrefForRotationName("Callaloo"), "/produce/callaloo");
    assert.equal(cropHrefForRotationName("Scotch bonnet pepper"), "/produce/scotch-bonnet-peppers");
    assert.equal(cropHrefForRotationName("Cassava (yuca)"), "/produce/cassava-yuca");
    assert.equal(cropHrefForRotationName("Calabaza"), "/produce/calabaza");
    assert.equal(cropHrefForRotationName("Okra"), undefined);
    assert.equal(cropHrefForRotationName("Avocado"), undefined);
  });
});

describe("sitemap", () => {
  it("includes the four crop urls with the other indexed pages", () => {
    const urls = sitemap().map((entry) => entry.url);
    assert.ok(urls.includes(siteUrl));
    assert.ok(urls.includes(new URL("/produce", siteUrl).toString()));
    for (const path of cropPagePaths) {
      assert.ok(urls.includes(new URL(path, siteUrl).toString()), path);
    }
  });
});
