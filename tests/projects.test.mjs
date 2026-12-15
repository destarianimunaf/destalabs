import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";

const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const section = html.match(/<section[^>]* id="karya"[^>]*>([\s\S]*?)<\/section>/)[1];
const cards = [...section.matchAll(/<article class="project">([\s\S]*?)<\/article>/g)];

test("the portfolio count and card numbers match the project grid", () => {
  assert.equal(Number(section.match(/<span class="count">(\d+)<\/span>/)[1]), cards.length);
  cards.forEach(([, card], index) => {
    assert.equal(Number(card.match(/<div class="project-meta label"><span>(\d+) \//)[1]), index + 1);
  });
});

test("each portfolio card links to the expected live app and has a local preview", () => {
  const destinations = [
    ["https://simpatik-kemenkum.pages.dev"],
    ["https://iqroqu.pages.dev"],
    ["https://jawara-pos.pages.dev/demo#pos", "https://jawara-pos.pages.dev"],
    ["https://jawara-drama.pages.dev/musik"],
    ["https://kumika.pages.dev"],
    ["https://destarianimunaf.github.io/LittleCoders/"],
    ["https://destarianimunaf.github.io/BankSoal/"],
    ["https://destarianimunaf.github.io/EducaFund/"],
  ];
  assert.equal(cards.length, destinations.length);
  cards.forEach(([, card], index) => {
    const [cover, title = cover] = destinations[index];
    assert.equal(card.match(/<a class="project-cover" href="([^"]+)"/)[1], cover);
    assert.equal(card.match(/<h3><a href="([^"]+)"/)[1], title);
    for (const [link] of card.matchAll(/<a\b[^>]+>/g)) {
      assert.match(link, /target="_blank"/);
      assert.match(link, /rel="noopener noreferrer"/);
    }
    const preview = card.match(/<img src="(assets\/[^"]+\.webp)" alt="[^"]+"/)[1];
    assert.ok(existsSync(new URL(`../${preview}`, import.meta.url)), preview);
  });
});
