import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { EDITORIAL_GUIDES } from "@/lib/calculators/editorial";

const ROOT = join(import.meta.dir, "..");
const read = (p: string) => readFileSync(join(ROOT, p), "utf8");

describe("Ticket 17: Editorial writer-instruction cleanup", () => {
  test("removed confirmed writer/developer instructions from hours and age guides", () => {
    const b4 = read("src/lib/calculators/editorial/batch-4.ts");
    const removedPhrases = [
      "If Calnivo does not implement time zones and daylight-saving rules",
      "If the tool has no date-aware time-zone support, it must not claim DST accuracy",
      "Only if it uses the shift date and an appropriate time-zone database.",
      "Do not present a single universal rule for every US employee. Add a jurisdiction note",
      "Do not attempt to infer the employee’s location from a browser setting.",
      "If Calnivo adds a U.S. Social Security module",
      "Do not use a universal dropdown that implies the same age applies to all countries",
      "Show the rule’s last reviewed date only after someone has actually checked",
      "For a useful page, add examples of different goals:",
      "do not present a “last reviewed” date unless a real reviewer has checked the source",
      "Do not create a material-saving output by automatically reducing volume when reinforcement is selected.",
    ];
    for (const phrase of removedPhrases) {
      expect(b4, `Should have removed: ${phrase}`).not.toContain(phrase);
    }
  });

  test("removed confirmed writer/developer instructions from batch-1, batch-2, batch-3", () => {
    const b1 = read("src/lib/calculators/editorial/batch-1.ts");
    const b2 = read("src/lib/calculators/editorial/batch-2.ts");
    const b3 = read("src/lib/calculators/editorial/batch-3.ts");

    expect(b1).not.toContain("Real-world cases the calculator should explain");
    expect(b1).not.toContain("Include an “outside this estimate” list that is genuinely tailored");
    expect(b1).not.toContain("we automatically choose the lower tax option");
    expect(b1).not.toContain("A transparent calculator displays its rule.");

    expect(b2).not.toContain("If Calnivo uses a legacy formula while current service standards have changed");
    expect(b2).not.toContain("The page can be made distinctive by showing a “plan vs actual” table");

    expect(b3).not.toContain("If Calnivo offers both equations, present them as separate options");
    expect(b3).not.toContain("remove copy that implies the other is available");
    expect(b3).not.toContain("This naming precision is more important to visitors than adding another broad paragraph");
    expect(b3).not.toContain("A cut-list article should explain that the measurement to mark");
    expect(b3).not.toContain("A trustworthy calculation must identify whether group SD inputs are sample or population values.");
  });

  test("preserves Ticket 3 and Ticket 6 Age leap-day and whole-year wording", () => {
    const age = EDITORIAL_GUIDES.age;
    expect(age).toBeDefined();
    const allText = [
      age.answerFirstFormula,
      ...age.sections.flatMap((s) => s.paragraphs),
      ...age.cases.map((c) => c.body),
      ...age.faqs.map((f) => f.a),
    ].join("\n");
    expect(allText).toContain("March 1");
    expect(allText).toContain("positive whole years only");
    expect(age.faqs[1].a).toContain("February 29 in leap years and March 1 in other years");
  });

  test("updated FAQs accurately describe live calculator behavior and feed FAQPage JSON-LD", () => {
    const hoursFaq = EDITORIAL_GUIDES.hours.faqs.find((f) =>
      f.q.includes("daylight saving time"),
    );
    expect(hoursFaq).toBeDefined();
    expect(hoursFaq?.a.startsWith("No.")).toBe(true);
    expect(hoursFaq?.a).toContain("wall-clock");

    const interestFaq = EDITORIAL_GUIDES.interest.faqs.find((f) =>
      f.a.includes("Actual/365 Fixed"),
    );
    expect(interestFaq?.a).toContain("Actual/365 Fixed");
    expect(interestFaq?.a).toContain("30/360");

    const sdFaq = EDITORIAL_GUIDES["standard-deviation"].faqs.find((f) =>
      f.a.includes("Sample or Population"),
    );
    expect(sdFaq).toBeDefined();

    const pageSrc = read("src/app/calculators/[id]/page.tsx");
    expect(pageSrc).toContain("const faqItems = editorial?.faqs ?? meta.seo?.faqs ?? [];");
    expect(pageSrc).toContain('"@type": "FAQPage"');
  });

  test("concrete replacement accurately names all five shape modes", () => {
    const concText = EDITORIAL_GUIDES.concrete.sections
      .flatMap((s) => s.paragraphs)
      .join("\n");
    expect(concText).toContain("slab, area, footing, square column, or hole / round column");
    expect(concText).toContain("does not reduce the estimated concrete volume");
  });
});
