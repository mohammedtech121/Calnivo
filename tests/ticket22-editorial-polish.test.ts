import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const ROOT = join(import.meta.dir, "..");
const read = (p: string) => readFileSync(join(ROOT, p), "utf8");

describe("Ticket 22: Remaining High/Medium editorial directive fixes (batch-1 & batch-2)", () => {
  test("removes ungrammatical and spec-style directives in batch-1.ts", () => {
    const b1 = read("src/lib/calculators/editorial/batch-1.ts");
    expect(b1).not.toContain("A transparent calculator lets a user enter an aggregate qualifying-receipts figure");
    expect(b1).not.toContain("A transparent calculator calls this mode “interest waived during grace”");
    expect(b1).not.toContain("A transparent calculator asks which pattern is being modelled");
    expect(b1).not.toContain("or explicitly restrict all entries to the same rate basis");
    expect(b1).toContain("does not include an interest-waived mode");
    expect(b1).toContain("Enter every loan on the same rate basis");
  });

  test("removes remaining ungrammatical sales-tax directives in batch-2.ts", () => {
    const b2 = read("src/lib/calculators/editorial/batch-2.ts");
    expect(b2).not.toContain("caps the discounted price at zero or reject the input");
    expect(b2).not.toContain("not infer it from a ZIP code unless it uses a maintained");
    expect(b2).toContain("clamps the discounted subtotal at zero when a fixed coupon exceeds the eligible price");
    expect(b2).toContain("does not look up rates or taxability by ZIP code");
  });
});
