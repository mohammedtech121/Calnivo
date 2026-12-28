import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const ROOT = join(import.meta.dir, "..");
const read = (p: string) => readFileSync(join(ROOT, p), "utf8");

describe("Ticket 18: Approved contextual internal links", () => {
  test("Link 1: longer-loan blog links once to /calculators/auto-loan under How to compare your own loans", () => {
    const src = read("src/app/blog/longer-loan-lower-rate-which-costs-less/page.tsx");
    const matches = src.match(/href="\/calculators\/auto-loan"/g) ?? [];
    expect(matches.length).toBe(1);
    const headingIdx = src.indexOf("How to compare your own loans");
    const linkIdx = src.indexOf('href="/calculators/auto-loan"');
    const disclaimerIdx = src.indexOf("Important disclaimer");
    expect(headingIdx).toBeGreaterThan(-1);
    expect(linkIdx).toBeGreaterThan(headingIdx);
    expect(linkIdx).toBeLessThan(disclaimerIdx);
    expect(src).toContain("vehicle loan calculator");
    expect(src).toContain("include a down payment, trade-in and sales tax before you compare terms.");
  });

  test("Link 2: /calculators/salary links once to /calculators/hours following the hourly rate example", () => {
    const src = read("src/components/calculator/CalculatorSeoContent.tsx");
    const matches = src.match(/href="\/calculators\/hours"/g) ?? [];
    expect(matches.length).toBe(1);
    const exampleIdx = src.indexOf("{seo.example}");
    const guardIdx = src.indexOf('meta.id === "salary"');
    const linkIdx = src.indexOf('href="/calculators/hours"');
    expect(exampleIdx).toBeGreaterThan(-1);
    expect(guardIdx).toBeGreaterThan(exampleIdx);
    expect(linkIdx).toBeGreaterThan(guardIdx);
    expect(src).toContain("work hours calculator");
    expect(src).toContain("For weeks with changing shifts, total your paid time in the");
    expect(src).toContain("before estimating gross pay.");
  });

  test("Link 3: tax brackets blog links once to /calculators/salary before the federal tax calculator link", () => {
    const src = read("src/app/blog/how-federal-tax-brackets-work/page.tsx");
    const matches = src.match(/href="\/calculators\/salary"/g) ?? [];
    expect(matches.length).toBe(1);
    const headingIdx = src.indexOf("How to compute your own federal tax");
    const salaryLinkIdx = src.indexOf('href="/calculators/salary"');
    const taxLinkIdx = src.indexOf('href="/calculators/income-tax"', headingIdx);
    expect(headingIdx).toBeGreaterThan(-1);
    expect(salaryLinkIdx).toBeGreaterThan(headingIdx);
    expect(salaryLinkIdx).toBeLessThan(taxLinkIdx);
    expect(src).toContain("salary calculator");
    expect(src).toContain("to estimate annual gross wages. Taxable income can differ after deductions.");
  });
});
