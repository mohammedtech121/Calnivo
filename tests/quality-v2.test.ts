import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { CALCULATOR_MAP } from "@/lib/calculators/registry";
import { EDITORIAL_GUIDES } from "@/lib/calculators/editorial";
import { parseRetirementAgeInput, computeRetirementDate } from "@/components/calculator/other/age";
import { format, parse } from "date-fns";
import { shouldIgnoreCalculatorKey } from "@/components/home/ScientificCalculator";

describe("Ticket 1 — remove nested footer buttons and hydration mismatch", () => {
  test("Logo renders a single Next.js Link home anchor with shrink-0 and focus styling", () => {
    const logo = readFileSync("src/components/layout/Logo.tsx", "utf8");
    expect(logo).toContain('import Link from "next/link"');
    expect(logo).toContain("<Link");
    expect(logo).toContain('href="/"');
    expect(logo).toContain('aria-label="Calnivo home"');
    expect(logo).toContain("shrink-0");
    expect(logo).toContain("focus-visible:ring-2");
    expect(logo).not.toContain("<button");
    expect(logo).toContain("setHome");
    expect(logo).toContain("export function LogoInFooter()");
    expect(logo).toMatch(/export function LogoInFooter\(\)\s*\{\s*return <Logo \/>;\s*\}/);
  });

  test("Footer does not wrap Logo in a button and keeps Privacy settings intact", () => {
    const footer = readFileSync("src/components/layout/Footer.tsx", "utf8");
    expect(footer).not.toContain("useCalcNav");
    expect(footer).not.toContain("setHome");
    expect(footer).not.toMatch(/<button[^>]*>(?:(?!<\/button>)[\s\S])*?<Logo/);
    expect(footer).toContain("transition-opacity hover:opacity-80");
    expect(footer).toContain("<Logo />");
    expect(footer).toContain("handlePrivacySettings");
    expect(footer).toContain("Privacy settings");
  });

  test("Header renders <Logo /> directly without [&>button]:shrink-0 or setHome", () => {
    const header = readFileSync("src/components/layout/Header.tsx", "utf8");
    expect(header).toContain("<Logo />");
    expect(header).not.toContain("<Logo onClick=");
    expect(header).not.toContain("setHome");
    expect(header).not.toContain("[&>button]:shrink-0");
  });
});

describe("Ticket 2 — calculator search uses Next.js links with container focus management", () => {
  test("Header search results render Link href=/calculators/<id> and clear/close on select", () => {
    const header = readFileSync("src/components/layout/Header.tsx", "utf8");
    expect(header).not.toContain("go(r.id)");
    expect(header).not.toContain("setTimeout(() => setFocused(false), 150)");
    expect(header).toContain("e.currentTarget.contains(e.relatedTarget");
    expect(header).toContain("href={\`/calculators/\${r.id}\`}");
    expect(header).toContain("setQuery(\"\");");
    expect(header).toContain("setFocused(false);");
  });

  test("Header search keeps responsive dropdown alignment classes intact", () => {
    const header = readFileSync("src/components/layout/Header.tsx", "utf8");
    const matches = header.match(/max-\[481px\]:left-auto max-\[481px\]:w-\[calc\(100vw-2rem\)\]/g) || [];
    expect(matches.length).toBe(2);
  });
});

describe("Ticket 3 — Age calculator leap-day wording and FAQ parity", () => {
  const expectedFormula =
    "Add the target age in whole years to the date of birth. For a February 29 birthday, this calculator uses March 1 in non-leap years. Keep a personal target age distinct from country-specific statutory pension ages (e.g., U.S. SSA full retirement age is 67 for births in 1960 or later).";
  const expectedFaqAnswer =
    "This calculator uses February 29 in leap years and March 1 in other years. Your pension provider may use a different rule.";

  test("age.tsx result note matches March 1 rule and preserves statutory disclaimer", () => {
    const ageSrc = readFileSync("src/components/calculator/other/age.tsx", "utf8");
    expect(ageSrc).not.toContain("Feb 29 birthdays in non-leap target years roll to Feb 28.");
    expect(ageSrc).toContain("For a February 29 birthday, the calculator uses March 1 in a non-leap target year.");
    expect(ageSrc).toContain("It does not\n              determine pension or Social Security eligibility");
  });

  test("registry formula, method.formula, and editorial answerFirstFormula stay synchronized", () => {
    expect(CALCULATOR_MAP.age.seo?.formula).toBe(expectedFormula);
    expect(CALCULATOR_MAP.age.seo?.method?.formula).toBe(expectedFormula);
    expect(EDITORIAL_GUIDES.age.answerFirstFormula).toBe(expectedFormula);
    expect(CALCULATOR_MAP.age.seo?.formula).not.toContain("optional months");
  });

  test("February 29 FAQ uses approved March 1 wording from shared editorial source", () => {
    const faq = EDITORIAL_GUIDES.age.faqs.find(
      (f) => f.q === "What happens if I was born on February 29?",
    );
    expect(faq).toBeDefined();
    expect(faq?.a).toBe(expectedFaqAnswer);
  });
});

describe("Ticket 4 — retirement target age accepts positive whole years only", () => {
  test("parseRetirementAgeInput rejects decimals, zero, negatives, blank, and non-numeric values", () => {
    for (const invalid of ["65.5", "65.0", "0", "-5", "", "   ", "abc", "1e2", "65."]) {
      const parsed = parseRetirementAgeInput(invalid);
      expect(parsed.value).toBeNull();
      expect(parsed.error).toBeTruthy();
    }
  });

  test("parseRetirementAgeInput accepts positive whole years", () => {
    expect(parseRetirementAgeInput("1")).toEqual({ value: 1, error: null });
    expect(parseRetirementAgeInput("64")).toEqual({ value: 64, error: null });
    expect(parseRetirementAgeInput(" 65 ")).toEqual({ value: 65, error: null });
  });

  test("computeRetirementDate preserves leap-day and normal whole-year dates and refuses decimals", () => {
    const feb29 = parse("1964-02-29", "yyyy-MM-dd", new Date());
    const nov14 = parse("1967-11-14", "yyyy-MM-dd", new Date());
    expect(format(computeRetirementDate(feb29, 64)!, "yyyy-MM-dd")).toBe("2028-02-29");
    expect(format(computeRetirementDate(feb29, 65)!, "yyyy-MM-dd")).toBe("2029-03-01");
    expect(format(computeRetirementDate(nov14, 65)!, "yyyy-MM-dd")).toBe("2032-11-14");
    expect(computeRetirementDate(feb29, 65.5)).toBeNull();
    expect(computeRetirementDate(feb29, 0)).toBeNull();
    expect(computeRetirementDate(feb29, -2)).toBeNull();
  });
});

describe("Ticket 5 — ScientificCalculator keyboard handler respects controls and modifiers", () => {
  test("ignores modifier keys and defaultPrevented events", () => {
    const body = { tagName: "BODY" } as unknown as EventTarget;
    expect(shouldIgnoreCalculatorKey({ ctrlKey: true, target: body })).toBe(true);
    expect(shouldIgnoreCalculatorKey({ metaKey: true, target: body })).toBe(true);
    expect(shouldIgnoreCalculatorKey({ altKey: true, target: body })).toBe(true);
    expect(shouldIgnoreCalculatorKey({ defaultPrevented: true, target: body })).toBe(true);
  });

  test("ignores interactive, form, link, button, and contenteditable targets", () => {
    for (const tagName of ["INPUT", "TEXTAREA", "SELECT", "A", "BUTTON", "SUMMARY"]) {
      expect(shouldIgnoreCalculatorKey({ target: { tagName } as unknown as EventTarget })).toBe(true);
    }
    expect(shouldIgnoreCalculatorKey({ target: { tagName: "DIV", isContentEditable: true } as unknown as EventTarget })).toBe(true);
    expect(shouldIgnoreCalculatorKey({ target: { tagName: "SPAN", closest: () => ({}) } as unknown as EventTarget })).toBe(true);
  });

  test("allows unmodified keys on non-interactive targets and uses exact digit regex", () => {
    expect(shouldIgnoreCalculatorKey({ target: { tagName: "BODY" } as unknown as EventTarget })).toBe(false);
    expect(shouldIgnoreCalculatorKey({ target: { tagName: "DIV", closest: () => null } as unknown as EventTarget })).toBe(false);
    const src = readFileSync("src/components/home/ScientificCalculator.tsx", "utf8");
    expect(src).toContain("/^[0-9.]$/");
    expect(src).not.toContain("/[0-9.]/");
  });
});

describe("Ticket 6 — remaining Age editorial, leap-day, and elapsed-days corrections", () => {
  test("batch-4.ts removes optional-month wording and specifies whole years & March 1 rule", () => {
    const ageGuide = EDITORIAL_GUIDES.age;
    const allText = [
      ageGuide.answerFirstFormula,
      ...ageGuide.sections.flatMap((s) => s.paragraphs),
      ...ageGuide.cases.map((c) => c.body),
      ...ageGuide.faqs.map((f) => f.a),
    ].join(" ");
    expect(allText).not.toContain("optionally months");
    expect(allText).not.toContain("optional months");
    expect(allText).not.toContain("65 years and 6 months");
    expect(allText).toContain("positive whole years only");
    expect(allText).toContain("maps the anniversary in a non-leap year to March 1");
    expect(allText).toContain("maps non-leap anniversaries to 1 March in both tabs");
  });

  test("registry.ts accurately describes March 1 leap-day behavior and exclusive elapsed days", () => {
    const ageMeta = CALCULATOR_MAP.age;
    const assumptions = ageMeta.seo?.method?.assumptions?.join(" ") ?? "";
    const limits = ageMeta.seo?.limits?.join(" ") ?? "";
    expect(assumptions).toContain("rolls over to Mar 1");
    expect(assumptions).not.toContain("treated as Feb 28");
    expect(limits).toContain("uses Mar 1 in non-leap years in both tabs");
    expect(limits).not.toContain("reads as 1 day, not 0");
    expect(limits).toContain("excluding the start date, so identical birth and age-at dates read as 0 days");
  });

  test("visible FAQ answer matches shared editorial source", () => {
    const faq = EDITORIAL_GUIDES.age.faqs.find(
      (f) => f.q === "What happens if I was born on February 29?",
    );
    expect(faq?.a).toBe(
      "This calculator uses February 29 in leap years and March 1 in other years. Your pension provider may use a different rule.",
    );
  });
});
