import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";

describe("Ticket 12: Standard Deviation single ResultActions bar", () => {
  test("renders ResultActions exactly once across all tabs", () => {
    const src = readFileSync(
      "src/components/calculator/math/standard-deviation.tsx",
      "utf8",
    );
    const matches = src.match(/<ResultActions\b/g) ?? [];
    expect(matches.length).toBe(1);
  });
});
