import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";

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
