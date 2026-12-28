import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";

describe("Ticket 14: Consent banner accessibility labels", () => {
  test("accessible labels disclose both analytics and advertising", () => {
    const src = readFileSync("src/components/layout/ConsentBanner.tsx", "utf8");
    expect(src).toContain('aria-label="Cookie consent — analytics and advertising choice"');
    expect(src).toContain('aria-label="Reject optional analytics and advertising"');
    expect(src).toContain('aria-label="Accept analytics and advertising"');
    expect(src).not.toContain('aria-label="Cookie consent — analytics choice"');
    expect(src).not.toContain('aria-label="Reject optional analytics"');
    expect(src).not.toContain('aria-label="Accept analytics"');
  });
});
