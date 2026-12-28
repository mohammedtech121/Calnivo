import { describe, expect, test } from "bun:test";
import { existsSync } from "node:fs";

describe("Ticket 11: Internal reports moved out of public/", () => {
  const reports = [
    "editorial-restoration-report.md",
    "master-fix-v2-reconciliation-report.md",
  ];

  test("internal markdown reports are not present in public/ and remain preserved in docs/", () => {
    for (const file of reports) {
      expect(existsSync(`public/${file}`)).toBe(false);
      expect(existsSync(`docs/${file}`)).toBe(true);
    }
  });
});
