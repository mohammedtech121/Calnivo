import { describe, expect, test } from "bun:test";
import { parseDateAmountInput } from "@/components/calculator/other/date";

describe("Ticket 13: Date Calculator Add/Subtract amount validation", () => {
  test("accepts zero and positive whole integers", () => {
    expect(parseDateAmountInput("0")).toEqual({ value: 0, error: null });
    expect(parseDateAmountInput("1")).toEqual({ value: 1, error: null });
    expect(parseDateAmountInput("30")).toEqual({ value: 30, error: null });
    expect(parseDateAmountInput(" 365 ")).toEqual({ value: 365, error: null });
  });

  test("rejects decimals without silent truncation", () => {
    for (const bad of ["2.9", "30.0", "0.5", ".5", "5."]) {
      const res = parseDateAmountInput(bad);
      expect(res.value).toBeNull();
      expect(res.error).toContain("whole number");
    }
  });

  test("rejects empty, negative, and malformed input", () => {
    for (const bad of ["", "   "]) {
      const res = parseDateAmountInput(bad);
      expect(res.value).toBeNull();
      expect(res.error).not.toBeNull();
    }

    const neg = parseDateAmountInput("-5");
    expect(neg.value).toBeNull();
    expect(neg.error).toContain("Direction");

    for (const bad of ["10abc", "abc", "1e2", "+10", "--5", "12 3", "99999999999999999999"]) {
      const res = parseDateAmountInput(bad);
      expect(res.value).toBeNull();
      expect(res.error).not.toBeNull();
    }
  });
});
