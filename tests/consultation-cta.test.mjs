import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { site } from "../lib/content.ts";

const consultationHref = "https://cal.com/arjun-sharma/ai-search-seo-consultation";
const buttonText = "Book an AI Search & SEO consultation";

test("consultation URL is the Cal.com event and the button omits a price", () => {
  assert.equal(site.consultationUrl, consultationHref);

  const cta = readFileSync(
    new URL("../components/consultation-cta.tsx", import.meta.url),
    "utf8",
  );
  assert.match(cta, new RegExp(buttonText.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
  assert.match(cta, /target="_blank"/);
  assert.match(cta, /rel="noopener noreferrer"/);
  assert.match(cta, /site\.consultationUrl/);
  assert.doesNotMatch(cta, /\$\d|\b299\b|price/i);

  const page = readFileSync(new URL("../app/page.tsx", import.meta.url), "utf8");
  assert.match(page, /ConsultationCta/);
  assert.doesNotMatch(page, /\$\d|\b299\b/);
});
