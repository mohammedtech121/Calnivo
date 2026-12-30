import { expect, test } from "bun:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import sitemap from "@/app/sitemap";
import { EDITORIAL_GUIDES } from "@/lib/calculators/editorial";
import { CALCULATOR_MAP } from "@/lib/calculators/registry";
import { NOINDEX_CALCULATOR_IDS } from "@/lib/calculators/indexability";
import BMR from "@/components/calculator/health/bmr";
import BodyFat from "@/components/calculator/health/body-fat";
import IdealWeight from "@/components/calculator/health/ideal-weight";
import { computeConceptionMetrics } from "@/components/calculator/health/pregnancy-date";

const displayed = (component: typeof BMR) =>
  renderToStaticMarkup(createElement(component)).replace(/<[^>]*>/g, " ").replace(/\s+/g, " ");

const references = {
  bmr: ["7435418", "1957828"],
  "body-fat": ["hprc-online", "ADA143890", "ADA146456"],
  "ideal-weight": ["PMC4841935", "cdc.gov"],
  "pregnancy-conception": ["merckmanuals", "medlineplus", "nhs.uk"],
};
test("the four adult and calendar guides have matching public metadata and references", () => {
  const entries = sitemap();
  expect(entries).toHaveLength(62);
  expect([...NOINDEX_CALCULATOR_IDS].sort()).toEqual(["concrete", "sales-tax"]);
  for (const [slug, refs] of Object.entries(references)) {
    const meta = CALCULATOR_MAP[slug];
    const seo = meta.seo!;
    const guide = EDITORIAL_GUIDES[slug];
    expect(meta.seoTitle).toBeTruthy();
    expect((meta.seoTitle + " | Calnivo").length).toBeLessThan(60);
    expect(meta.description.length).toBeLessThan(155);
    expect(seo.lastReviewed).toBe("2026-12-30");
    const links = (guide ?? seo).sources!;
    expect(links).toHaveLength(refs.length);
    refs.forEach((ref, i) => expect(links[i].url).toContain(ref));
    const rows = entries.filter(row => row.url === "https://calnivocalc.com/calculators/" + slug);
    expect(rows).toHaveLength(1);
    expect(rows[0].lastModified).toEqual(new Date(seo.lastReviewed!));
    if (guide) {
      expect(guide.seoTitle).toBe(meta.seoTitle);
      expect(guide.metaDescription).toBe(meta.description);
      expect(guide.answerFirstFormula).toBe(seo.formula);
      expect(guide.answerFirstExample).toBe(seo.example);
      expect(guide.faqs).toEqual(seo.faqs);
      expect(guide.lastReviewed).toBe(seo.lastReviewed);
    } else {
      expect(seo.resultGuide).toHaveLength(2);
      expect(seo.method?.formula).toBeTruthy();
      expect(seo.limits).toHaveLength(3);
    }
  }
});

test("BMR compares a resting estimate and a separate activity scenario", () => {
  const view = displayed(BMR);
  expect(view).toContain("1,732 kcal/day");
  expect(view).toContain("Estimated TDEE by activity");
  expect(view).not.toContain("Most accurate general formula");
  const lean = 77.5 * (1 - 20 / 100);
  const basal = 500 + 22 * lean;
  expect(lean).toBe(62);
  expect(basal).toBe(1864);
  expect(370 + 21.6 * lean).toBeCloseTo(1709.2);
  expect(basal * 1.55).toBeCloseTo(2889.2);
  const copy = JSON.stringify(EDITORIAL_GUIDES.bmr);
  for (const text of ["77.5 kg", "1,709.2", "1,864", "2,889", "154.8", "Clear", "140 lb"]) {
    expect(copy.toLowerCase()).toContain(text.toLowerCase());
  }
  expect(copy).not.toContain("2,703");
});

test("Navy estimates round once and are separate from the alternative method", () => {
  const view = displayed(BodyFat);
  expect(view).toContain("16.9 %");
  expect(view).not.toContain("Body fat category");
  const fraction = 495 / (1.0324 - 0.19077 * Math.log10(84 - 38) + 0.15456 * Math.log10(178)) - 450;
  expect(fraction).toBeCloseTo(15.6542, 4);
  expect(70 * fraction / 100).toBeCloseTo(11, 1);
  expect((3 - 2.7) * 11).toBeCloseTo(3.3);
  const copy = JSON.stringify(EDITORIAL_GUIDES["body-fat"]);
  for (const value of ["15.7%", "3.3 percentage points", "natural waist", "do not validate the alternative tab"]) {
    expect(copy).toContain(value);
  }
  expect(copy).not.toContain("15.6%–15.7%");
});

test("adult height formula example averages unrounded kilograms", () => {
  const view = displayed(IdealWeight);
  expect(view).toContain("Formula average 70 kg");
  expect(view).toContain("For adults age 20 and over");
  expect(view).not.toContain("Average ideal weight");
  const over = 69 - 60;
  const values = [48 + 2.7 * over, 50 + 2.3 * over, 52 + 1.9 * over, 56.2 + 1.41 * over];
  const mean = values.reduce((sum, v) => sum + v, 0) / values.length;
  expect(mean).toBeCloseTo(70.2475, 4);
  const seo = CALCULATOR_MAP["ideal-weight"].seo!;
  [...values, mean, 70.2].forEach(x => expect(seo.example).toContain(x.toFixed(x === mean ? 4 : x === values[3] ? 2 : 1)));
  expect(JSON.stringify(seo)).toContain("152.4 cm");
  expect(JSON.stringify(seo)).not.toContain("should aim");
});

test("birth mode shifts the calendar estimate by the exact change in input date", () => {
  const due = computeConceptionMetrics("2026-10-10", "due", "2026-01-05");
  const birth = computeConceptionMetrics("2026-10-03", "birth", "2026-12-30");
  expect(due).toMatchObject({status: "ok", conceptionIso: "2026-01-17", lmpIso: "2026-01-03",
    fertileStartIso: "2026-01-12", gestWeeks: 0, gestDayOfWeek: 2});
  expect(birth).toMatchObject({status: "ok", conceptionIso: "2026-01-10"});
  const copy = JSON.stringify(CALCULATOR_MAP["pregnancy-conception"].seo);
  for (const text of ["October 3", "January 10", "January 17", "cannot establish paternity"]) expect(copy).toContain(text);
  expect(copy).not.toContain("most likely");
});
