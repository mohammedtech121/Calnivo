"use client";

import { useMemo, useState } from "react";
import {
  CalcCard,
  Field,
  TextInput,
  SelectInput,
  ResultCard,
} from "@/components/calculator/CalculatorShell";
import { fmtMoney, parseNum } from "@/lib/format";
import { ResultActions } from "@/components/calculator/ResultActions";
import { ExpandableSection } from "@/components/calculator/ExpandableSection";
import { LocalHistory } from "@/components/calculator/LocalHistory";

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

  // Simple mode computation
  const r = useMemo(() => {
    const a = parseNum(amount);
    const taxRate = parseNum(rate) / 100;
    let net = a;
    let tax = 0;
    let total = a;
    if (mode === "before") {
      net = a;
      tax = a * taxRate;
      total = a + tax;
    } else {
      if (taxRate <= -1) {
        net = a;
        tax = 0;
        total = a;
      } else {
        net = a / (1 + taxRate);
        tax = a - net;
        total = a;
      }
    }
    if (!isFinite(net)) net = a;
    if (!isFinite(tax)) tax = 0;
    if (!isFinite(total)) total = a;
    return { net, tax, total };
  }, [amount, rate, mode]);

  // Discount mode computation
  const d = useMemo(() => {
    const price = Math.max(0, parseNum(origPrice));
    const dp1 = parseNum(discountPct1) / 100;
    const dp2 = parseNum(discountPct2) / 100;
    const dfixed = Math.max(0, parseNum(discountFixed));
    const tr = parseNum(discRate) / 100;

    // Apply sequential percentage discounts
    let afterPct1 = price * (1 - dp1);
    let afterPct2 = afterPct1 * (1 - dp2);
    // Apply fixed discount (clamped to 0)
    let discountedSubtotal = Math.max(0, afterPct2 - dfixed);

    // Tax basis: after discount or before discount
    const taxableSubtotal = taxBasis === "after" ? discountedSubtotal : price;
    const taxAmount = taxableSubtotal * tr;
    const finalTotal = discountedSubtotal + taxAmount;
    const totalSavings = price - discountedSubtotal;

    // Effective discount percentage
    const effDiscPct = price > 0 ? (totalSavings / price) * 100 : 0;

    return {
      price,
      discountedSubtotal,
      taxableSubtotal,
      taxAmount,
      finalTotal,
      totalSavings,
      effDiscPct,
    };
  }, [origPrice, discountPct1, discountPct2, discountFixed, discRate, taxBasis]);

  return (
    <div className="space-y-4">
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

            <div className="space-y-4">
              <ResultCard
                label={mode === "before" ? "Total (with tax)" : "Net (before tax)"}
                value={fmtMoney(mode === "before" ? r.total : r.net)}
                sub={`At ${parseNum(rate)}% sales tax`}
              />
              <div className="grid grid-cols-2 gap-3">
                <ResultCard
                  label="Tax Amount"
                  value={fmtMoney(r.tax)}
                  highlight={false}
                />
                <ResultCard
                  label={mode === "before" ? "Net Amount" : "Total Amount"}
                  value={fmtMoney(mode === "before" ? r.net : r.total)}
                  highlight={false}
                />
              </div>
            </div>
          </div>

          <CalcCard title="Breakdown">
            <div className="grid grid-cols-3 gap-3">
              <Stat label="Net (pre-tax)" value={fmtMoney(r.net)} />
              <Stat label="Sales Tax" value={fmtMoney(r.tax)} />
              <Stat label="Total" value={fmtMoney(r.total)} />
            </div>
            <p className="mt-3 text-xs text-brand-muted">
              {mode === "before"
                ? "You entered the pre-tax amount. Sales tax is computed and added on top."
                : "You entered the tax-inclusive total. The pre-tax amount is backed out by dividing by (1 + rate)."}
            </p>
          </CalcCard>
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
                Discounts are applied sequentially: Discount 1 first, then Discount 2
                on the reduced amount, then the fixed amount. A 20% discount followed
                by 10% off is an effective 28% discount, not 30%.
              </p>
            </CalcCard>

            <div className="space-y-4">
              <ResultCard
                label="Final checkout total"
                value={fmtMoney(d.finalTotal)}
                sub={`Effective discount: ${d.effDiscPct.toFixed(1)}%`}
              />
              <div className="grid grid-cols-2 gap-3">
                <ResultCard
                  label="Total savings"
                  value={fmtMoney(d.totalSavings)}
                  highlight={false}
                />
                <ResultCard
                  label="Tax amount"
                  value={fmtMoney(d.taxAmount)}
                  highlight={false}
                />
              </div>
            </div>
          </div>

          <CalcCard title="Breakdown">
            <div className="grid grid-cols-3 gap-3 sm:grid-cols-5">
              <Stat label="Original price" value={fmtMoney(d.price)} />
              <Stat label="Discounted subtotal" value={fmtMoney(d.discountedSubtotal)} />
              <Stat label="Taxable subtotal" value={fmtMoney(d.taxableSubtotal)} />
              <Stat label="Sales tax" value={fmtMoney(d.taxAmount)} />
              <Stat label="Final total" value={fmtMoney(d.finalTotal)} />
            </div>
            <p className="mt-3 text-xs text-brand-muted">
              {taxBasis === "after"
                ? "Tax is calculated on the discounted subtotal. This is the most common arrangement."
                : "Tax is calculated on the original price before discount. This may apply to manufacturer coupons or rebates in some jurisdictions."}
              {"  "}Taxability of discounts varies by jurisdiction — verify your local rules.
            </p>
          </CalcCard>
        </>
      )}

      <ResultActions summaryText="Calnivo calculation result" disabled={false} />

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
