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
