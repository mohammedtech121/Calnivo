"use client";

import { useState } from "react";
import {
  CalcCard,
  Field,
  TextInput,
  SelectInput,
  ResultCard,
} from "@/components/calculator/CalculatorShell";
import { fmtMoney } from "@/lib/format";
import { ResultActions } from "@/components/calculator/ResultActions";
import { ExpandableSection } from "@/components/calculator/ExpandableSection";
import { LocalHistory } from "@/components/calculator/LocalHistory";

// Remove binary noise at a half-cent boundary only when formatting a result.
export function displayAmount(value: number) {
  return fmtMoney(Number(value.toPrecision(15)));
}

function readValue(raw: string, kind: "money" | "percent") {
  const text = raw.trim();
  const digits = kind === "money" ? text.replace(/^\$\s*/, "") : text.replace(/\s*%$/, "");
  if (!/^(?:(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.\d*)?|\.\d+)$/.test(digits)) return NaN;
  return Number(digits.replaceAll(",", ""));
}

export function simpleTax(amount: string, rate: string, mode: "before" | "after") {
  const price = readValue(amount, "money");
  const percent = readValue(rate, "percent");
  const fraction = percent / 100;
  const net = mode === "before" ? price : price / (1 + fraction);
  const tax = mode === "before" ? price * fraction : price - net;
  const total = mode === "before" ? price + tax : price;
  return [net, tax, total].every(Number.isFinite) ? { net, tax, total, percent } : null;
}

export function discountTax(input: {
  origPrice: string;
  discountPct1: string;
  discountPct2: string;
  discountFixed: string;
  discRate: string;
  taxBasis: "after" | "before";
}) {
  const price = readValue(input.origPrice, "money");
  const first = readValue(input.discountPct1.trim() || "0", "percent");
  const second = readValue(input.discountPct2.trim() || "0", "percent");
  const fixed = readValue(input.discountFixed.trim() || "0", "money");
  const rate = readValue(input.discRate, "percent");
  if (![price, first, second, fixed, rate].every(Number.isFinite) || first > 100 || second > 100) {
    return null;
  }

  // Keep fractional cents through tax. Round only for display.
  const discountedSubtotal = Math.max(0, price * (1 - first / 100) * (1 - second / 100) - fixed);
  const taxableSubtotal = input.taxBasis === "after" ? discountedSubtotal : price;
  const taxAmount = taxableSubtotal * (rate / 100);
  const finalTotal = discountedSubtotal + taxAmount;
  if (!Number.isFinite(finalTotal)) return null;
  const totalSavings = price - discountedSubtotal;
  const effDiscPct = price > 0 ? (totalSavings / price) * 100 : 0;
  return { price, discountedSubtotal, taxableSubtotal, taxAmount, finalTotal, totalSavings, effDiscPct };
}

export default function SalesTaxCalculator() {
  const [tab, setTab] = useState<"simple" | "discount">("simple");

  // Simple mode state
  const [amount, setAmount] = useState("100");
  const [rate, setRate] = useState("7.25");
  const [mode, setMode] = useState<"before" | "after">("before");

  // Discount mode state
  const [origPrice, setOrigPrice] = useState("100");
  const [discountPct1, setDiscountPct1] = useState("20");
  const [discountPct2, setDiscountPct2] = useState("0");
  const [discountFixed, setDiscountFixed] = useState("0");
  const [discRate, setDiscRate] = useState("8");
  const [taxBasis, setTaxBasis] = useState<"after" | "before">("after");

  const r = simpleTax(amount, rate, mode);
  const d = discountTax({ origPrice, discountPct1, discountPct2, discountFixed, discRate, taxBasis });

  return (
    <div className="space-y-4 [overflow-wrap:anywhere]">
      {/* Tab toggle */}
      <div className="flex gap-1 rounded-lg border border-brand bg-brand-canvas p-1">
        <button
          type="button"
          onClick={() => setTab("simple")}
          className={
            "flex-1 rounded-md px-3 py-1.5 text-sm font-medium transition-colors " +
            (tab === "simple"
              ? "bg-brand-accent-gradient text-white shadow-accent"
              : "text-brand-muted hover:text-brand-ink")
          }
        >
          Sales Tax Calculator
        </button>
        <button
          type="button"
          onClick={() => setTab("discount")}
          className={
            "flex-1 rounded-md px-3 py-1.5 text-sm font-medium transition-colors " +
            (tab === "discount"
              ? "bg-brand-accent-gradient text-white shadow-accent"
              : "text-brand-muted hover:text-brand-ink")
          }
        >
          Sales Tax + Discount Calculator
        </button>
      </div>

      {tab === "simple" && (
        <>
          <div className="grid gap-4 lg:grid-cols-[1fr_1fr]">
            <CalcCard title="Inputs">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <Field label="Amount">
                  <TextInput
                    type="text"
                    inputMode="decimal"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                  />
                </Field>
                <Field label="Sales Tax Rate (%)">
                  <TextInput
                    type="text"
                    inputMode="decimal"
                    value={rate}
                    onChange={(e) => setRate(e.target.value)}
                  />
                </Field>
                <Field label="Is the amount before or after tax?">
                  <SelectInput
                    value={mode}
                    onChange={(e) => setMode(e.target.value as "before" | "after")}
                  >
                    <option value="before">Before tax (add tax)</option>
                    <option value="after">After tax (extract tax)</option>
                  </SelectInput>
                </Field>
              </div>
            </CalcCard>

            {r ? (
              <div className="space-y-4">
                <ResultCard
                  label={mode === "before" ? "Total (with tax)" : "Net (before tax)"}
                  value={displayAmount(mode === "before" ? r.total : r.net)}
                  sub={`At ${r.percent}% sales tax`}
                />
                <div className="grid grid-cols-2 gap-3">
                  <ResultCard
                    label="Tax Amount"
                    value={displayAmount(r.tax)}
                    highlight={false}
                  />
                  <ResultCard
                    label={mode === "before" ? "Net Amount" : "Total Amount"}
                    value={displayAmount(mode === "before" ? r.net : r.total)}
                    highlight={false}
                  />
                </div>
              </div>
            ) : (
              <p role="alert" className="text-sm text-brand-ink">Enter a nonnegative amount and tax rate. Use 0 for no tax.</p>
            )}
          </div>

          {r && (
            <CalcCard title="Breakdown">
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                <Stat label="Net (pre-tax)" value={displayAmount(r.net)} />
                <Stat label="Sales Tax" value={displayAmount(r.tax)} />
                <Stat label="Total" value={displayAmount(r.total)} />
              </div>
              <p className="mt-3 text-xs text-brand-muted">
                {mode === "before"
                  ? "You entered the pre-tax amount. Sales tax is computed and added on top."
                  : "You entered the tax-inclusive total. The pre-tax amount is backed out by dividing by (1 + rate)."}
              </p>
            </CalcCard>
          )}
        </>
      )}

      {tab === "discount" && (
        <>
          <div className="grid gap-4 lg:grid-cols-[1fr_1fr]">
            <CalcCard title="Discount & Tax Inputs">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <Field label="Original price (pre-tax)">
                  <TextInput
                    type="text"
                    inputMode="decimal"
                    value={origPrice}
                    onChange={(e) => setOrigPrice(e.target.value)}
                  />
                </Field>
                <Field label="Discount 1 (%)">
                  <TextInput
                    type="text"
                    inputMode="decimal"
                    value={discountPct1}
                    onChange={(e) => setDiscountPct1(e.target.value)}
                    placeholder="e.g. 20"
                  />
                </Field>
                <Field label="Discount 2 (%) — optional" hint="Applied after Discount 1">
                  <TextInput
                    type="text"
                    inputMode="decimal"
                    value={discountPct2}
                    onChange={(e) => setDiscountPct2(e.target.value)}
                    placeholder="0"
                  />
                </Field>
                <Field label="Fixed discount ($)">
                  <TextInput
                    type="text"
                    inputMode="decimal"
                    value={discountFixed}
                    onChange={(e) => setDiscountFixed(e.target.value)}
                    placeholder="0"
                  />
                </Field>
                <Field label="Sales tax rate (%)">
                  <TextInput
                    type="text"
                    inputMode="decimal"
                    value={discRate}
                    onChange={(e) => setDiscRate(e.target.value)}
                  />
                </Field>
                <Field label="Tax applies to">
                  <SelectInput
                    value={taxBasis}
                    onChange={(e) => setTaxBasis(e.target.value as "after" | "before")}
                  >
                    <option value="after">Discounted subtotal (after discount)</option>
                    <option value="before">Original price (before discount)</option>
                  </SelectInput>
                </Field>
              </div>
              <p className="mt-3 text-xs text-brand-muted">
                The calculator applies Discount 1 first, then Discount 2
                on the reduced amount, then the fixed amount. A 20% discount followed
                by 10% off gives an effective 28% discount. Blank discounts count as zero.
              </p>
            </CalcCard>

            {d ? (
              <div className="space-y-4">
                <ResultCard
                  label="Final checkout total"
                  value={displayAmount(d.finalTotal)}
                  sub={`Effective discount: ${d.effDiscPct.toFixed(1)}%`}
                />
                <div className="grid grid-cols-2 gap-3">
                  <ResultCard
                    label="Total savings"
                    value={displayAmount(d.totalSavings)}
                    highlight={false}
                  />
                  <ResultCard
                    label="Tax amount"
                    value={displayAmount(d.taxAmount)}
                    highlight={false}
                  />
                </div>
              </div>
            ) : (
              <p role="alert" className="text-sm text-brand-ink">Check the price, tax rate and discounts. Use nonnegative amounts and percentage discounts from 0 to 100.</p>
            )}
          </div>

          {d && (
            <CalcCard title="Breakdown">
              <div className="grid grid-cols-2 gap-3 md:grid-cols-5">
                <Stat label="Original price" value={displayAmount(d.price)} />
                <Stat label="Discounted subtotal" value={displayAmount(d.discountedSubtotal)} />
                <Stat label="Taxable subtotal" value={displayAmount(d.taxableSubtotal)} />
                <Stat label="Sales tax" value={displayAmount(d.taxAmount)} />
                <Stat label="Final total" value={displayAmount(d.finalTotal)} />
              </div>
              <p className="mt-3 text-xs text-brand-muted">
                {taxBasis === "after"
                  ? "Tax is calculated on the discounted subtotal."
                  : "Tax is calculated on the original price before discount. This may apply to manufacturer coupons or rebates in some jurisdictions."}
                {" "}Check the coupon rules where you shop. The calculator keeps fractional
                cents through tax and rounds each displayed amount separately. The displayed
                lines can differ from the final total by a cent.
              </p>
            </CalcCard>
          )}
        </>
      )}

      <ResultActions summaryText="Calnivo calculation result" disabled={tab === "simple" ? !r : !d} />

      <ExpandableSection
        title="Compare scenarios"
        subtitle="See how different inputs affect your result"
        badge="A/B"
      >
        <p className="text-sm text-brand-muted">Enter different values above to compare scenarios. Results update automatically.</p>
      </ExpandableSection>

      <LocalHistory calculatorId="sales-tax" />
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-brand bg-brand-canvas p-3 text-center">
      <div className="text-xs uppercase tracking-wide text-brand-muted">
        {label}
      </div>
      <div className="mt-1 text-lg font-semibold tabular-nums text-brand-ink">
        {value}
      </div>
    </div>
  );
}
