"use client";

import { useMemo, useState } from "react";
import {
  CalcCard,
  Field,
  TextInput,
  SelectInput,
  ResultCard,
} from "@/components/calculator/CalculatorShell";
import { fmtMoney, fmtNum, parseNum } from "@/lib/format";
import { ResultActions } from "@/components/calculator/ResultActions";
import { ExpandableSection } from "@/components/calculator/ExpandableSection";
import { LocalHistory } from "@/components/calculator/LocalHistory";

type TaxYear = "2026/27" | "2027/28";
type Region = "england" | "scotland" | "wales" | "ni";

const ALLOWANCE: Record<TaxYear, number> = {
  "2026/27": 1000,
  "2027/28": 3000, // announced — legislative-status-dependent
};

const PERSONAL_ALLOWANCE = 12570;
const PA_TAPER_THRESHOLD = 100000;
const BASIC_RATE_LIMIT = 50270;
const HIGHER_RATE_LIMIT = 125140;

// Scotland 2026/27 non-savings/non-dividend income tax band widths above the
// Personal Allowance (mygov.scot / HMRC):
// Starter 19%: £12,571–£16,537 (£3,967)
// Basic 20%: £16,538–£29,526 (£12,989)
// Intermediate 21%: £29,527–£43,662 (£14,136)
// Higher 42%: £43,663–£75,000 (£31,338)
// Advanced 45%: £75,001–£125,140 (up to total income £125,140)
// Top 48%: above £125,140
const SCOTTISH_BAND_WIDTHS = [
  { rate: 0.19, width: 16537 - PERSONAL_ALLOWANCE },
  { rate: 0.20, width: 29526 - 16537 },
  { rate: 0.21, width: 43662 - 29526 },
  { rate: 0.42, width: 75000 - 43662 },
];

const BASIC_BAND_WIDTH = BASIC_RATE_LIMIT - PERSONAL_ALLOWANCE; // £37,700

function ukIncomeTax(taxableIncome: number, region: Region): number {
  if (taxableIncome <= 0) return 0;

  let pa = PERSONAL_ALLOWANCE;
  if (taxableIncome > PA_TAPER_THRESHOLD) {
    pa = Math.max(0, PERSONAL_ALLOWANCE - Math.floor((taxableIncome - PA_TAPER_THRESHOLD) / 2));
  }

  const taxed = Math.max(0, taxableIncome - pa);
  const topThreshold = HIGHER_RATE_LIMIT - pa;

  if (region === "scotland") {
    let tax = 0;
    let remaining = taxed;
    let used = 0;
    for (const band of SCOTTISH_BAND_WIDTHS) {
      const inBand = Math.min(remaining, band.width);
      if (inBand <= 0) break;
      tax += inBand * band.rate;
      remaining -= inBand;
      used += inBand;
    }
    if (remaining > 0) {
      const advancedCap = Math.max(0, topThreshold - used);
      const advanced = Math.min(remaining, advancedCap);
      tax += advanced * 0.45;
      remaining -= advanced;
    }
    if (remaining > 0) {
      tax += remaining * 0.48;
    }
    return tax;
  }

  // England, Wales, Northern Ireland share the same bands (fixed £37,700 basic band)
  const basic = Math.min(taxed, BASIC_BAND_WIDTH);
  const higher = Math.max(0, Math.min(taxed, topThreshold) - BASIC_BAND_WIDTH);
  const additional = Math.max(0, taxed - topThreshold);

  return basic * 0.20 + higher * 0.40 + additional * 0.45;
}

// Class 4 NI (2026/27): 6% on profits between £12,570 and £50,270, 2% above
function class4NI(profits: number): number {
  if (profits <= 12570) return 0;
  const lower = Math.min(profits, 50270) - 12570;
  const upper = Math.max(0, profits - 50270);
  return lower * 0.06 + upper * 0.02;
}

export default function UkTradingAllowanceCalculator() {
  const [taxYear, setTaxYear] = useState<TaxYear>("2026/27");
  const [region, setRegion] = useState<Region>("england");
  const [employmentIncome, setEmploymentIncome] = useState("30000");
  const [tradingReceipts, setTradingReceipts] = useState("5000");
  const [expenses, setExpenses] = useState("0");
  const [route, setRoute] = useState<"allowance" | "expenses" | "auto">("auto");

  const r = useMemo(() => {
    const emp = parseNum(employmentIncome);
    const receipts = Math.max(0, parseNum(tradingReceipts));
    const exp = Math.max(0, parseNum(expenses));
    const allowance = ALLOWANCE[taxYear];

    // Calculate both routes
    const profitAllowance = Math.max(0, receipts - allowance);
    const profitExpenses = Math.max(0, receipts - exp);

    // Auto selects the lower profit (better for taxpayer)
    const useAllowance = route === "auto" ? profitAllowance <= profitExpenses : route === "allowance";
    const tradingProfit = useAllowance ? profitAllowance : profitExpenses;
    const routeLabel = useAllowance ? "Trading allowance (£" + allowance + ")" : "Actual expenses";

    // Income tax
    const totalTaxable = emp + tradingProfit;
    const taxWithoutTrading = ukIncomeTax(emp, region);
    const taxWithTrading = ukIncomeTax(totalTaxable, region);
    const incrementalTax = taxWithTrading - taxWithoutTrading;

    // Class 4 NI
    const ni = class4NI(tradingProfit);

    // Net side income = trading profit minus tax and NI
    // (tradingProfit already accounts for the allowance or expenses deduction)
    const netSideIncome = tradingProfit - ni - incrementalTax;
    // Gross cash remaining after modeled tax & NI, before deducting actual operating costs
    const cashBeforeCosts = receipts - ni - incrementalTax;

    // Marginal rate
    const marginalRate = tradingProfit > 0 ? (incrementalTax / tradingProfit) * 100 : 0;

    return {
      emp,
      receipts,
      allowance,
      profitAllowance,
      profitExpenses,
      useAllowance,
      routeLabel,
      tradingProfit,
      totalTaxable,
      taxWithoutTrading,
      taxWithTrading,
      incrementalTax,
      ni,
      netSideIncome,
      cashBeforeCosts,
      marginalRate,
    };
  }, [taxYear, region, employmentIncome, tradingReceipts, expenses, route]);

  return (
    <div className="space-y-4">
      <div className="grid gap-4 lg:grid-cols-[1fr_1fr]">
        <CalcCard title="Inputs">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <Field label="Tax year">
              <SelectInput value={taxYear} onChange={(e) => setTaxYear(e.target.value as TaxYear)}>
                <option value="2026/27">2026/27 (filed 2027)</option>
                <option value="2027/28">2027/28 (filed 2028) — announced</option>
              </SelectInput>
            </Field>
            <Field label="UK region" hint="Scotland has different income-tax bands">
              <SelectInput value={region} onChange={(e) => setRegion(e.target.value as Region)}>
                <option value="england">England</option>
                <option value="scotland">Scotland</option>
                <option value="wales">Wales</option>
                <option value="ni">Northern Ireland</option>
              </SelectInput>
            </Field>
            <Field label="Employment income (PAYE) (£)" hint="Gross annual salary before tax">
              <TextInput
                type="text"
                inputMode="decimal"
                value={employmentIncome}
                onChange={(e) => setEmploymentIncome(e.target.value)}
                className="tabular-nums"
              />
            </Field>
            <Field label="Gross trading receipts (£)" hint="Side-hustle / freelance / sole-trader income">
              <TextInput
                type="text"
                inputMode="decimal"
                value={tradingReceipts}
                onChange={(e) => setTradingReceipts(e.target.value)}
                className="tabular-nums"
              />
            </Field>
            <Field label="Eligible actual expenses (£)" hint="Only used if expenses route is selected">
              <TextInput
                type="text"
                inputMode="decimal"
                value={expenses}
                onChange={(e) => setExpenses(e.target.value)}
                className="tabular-nums"
              />
            </Field>
            <Field label="Deduction route" hint="Auto compares both routes assuming you qualify">
              <SelectInput value={route} onChange={(e) => setRoute(e.target.value as typeof route)}>
                <option value="auto">Auto (compare both — assuming you qualify)</option>
                <option value="allowance">Trading allowance only</option>
                <option value="expenses">Actual expenses only</option>
              </SelectInput>
            </Field>
          </div>
          <div className="mt-3 rounded-lg bg-amber-50 border border-amber-200 px-3 py-2">
            <p className="text-xs text-amber-700">
              <strong>Eligibility check:</strong> The trading allowance may not
              be available if your income comes from a company you or a connected
              person controls, a partnership, or your employer. The auto route
              assumes you qualify for both methods. See{" "}
              <a
                href="https://www.gov.uk/guidance/tax-free-allowances-on-property-and-trading-income"
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="underline hover:text-amber-900"
              >
                HMRC guidance
              </a>{" "}
              before choosing a route.
            </p>
          </div>
          <p className="mt-3 text-xs text-brand-muted">
            Trading allowance {taxYear}: <strong>£{ALLOWANCE[taxYear].toLocaleString()}</strong>
            {taxYear === "2027/28" && " (announced under Finance Bill 2026-27 — legislative-status-dependent)"}
            . You cannot deduct both the allowance and actual expenses against the same income.
          </p>
        </CalcCard>

        <div className="space-y-4">
          <ResultCard
            label="Incremental Income Tax"
            value={fmtMoney(r.incrementalTax, { currency: "GBP" })}
            sub={`${r.routeLabel} · profit £${fmtNum(r.tradingProfit, 0)}`}
          />
          <div className="grid grid-cols-2 gap-3">
            <ResultCard
              label="Class 4 NI"
              value={fmtMoney(r.ni, { currency: "GBP" })}
              highlight={false}
            />
            <ResultCard
              label="Taxable profit less tax & NI"
              value={fmtMoney(r.netSideIncome, { currency: "GBP" })}
              sub={`Cash before costs: ${fmtMoney(r.cashBeforeCosts, { currency: "GBP" })}`}
              highlight={false}
            />
          </div>
        </div>
      </div>

      <CalcCard title="Breakdown">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <Stat label="Trading receipts" value={`£${fmtNum(r.receipts, 0)}`} />
          <Stat label="Deduction route" value={r.useAllowance ? `Allowance £${r.allowance}` : `Expenses`} />
          <Stat label="Taxable trading profit" value={`£${fmtNum(r.tradingProfit, 0)}`} />
          <Stat label="Total taxable income" value={`£${fmtNum(r.totalTaxable, 0)}`} />
          <Stat label="Tax (employment only)" value={fmtMoney(r.taxWithoutTrading, { currency: "GBP" })} />
          <Stat label="Tax (employment + trading)" value={fmtMoney(r.taxWithTrading, { currency: "GBP" })} />
          <Stat label="Marginal rate on trading" value={`${fmtNum(r.marginalRate, 1)}%`} />
          <Stat label="Total tax + NI on trading" value={fmtMoney(r.incrementalTax + r.ni, { currency: "GBP" })} />
          <Stat label="Cash left (before costs)" value={fmtMoney(r.cashBeforeCosts, { currency: "GBP" })} />
        </div>
        <p className="mt-3 text-xs text-brand-muted">
          Incremental Income Tax = tax(employment + trading profit) − tax(employment).
          Class 4 NI applies to trading profits above £{PERSONAL_ALLOWANCE.toLocaleString()}:
          6% up to £{BASIC_RATE_LIMIT.toLocaleString()}, 2% above.
          The Personal Allowance tapers by £1 for every £2 above £{PA_TAPER_THRESHOLD.toLocaleString()}.
          Scotland uses different non-savings income-tax bands.
        </p>
        {r.totalTaxable > PA_TAPER_THRESHOLD && (
          <p className="mt-2 rounded-lg bg-amber-50 px-3 py-2 text-xs text-amber-700">
            ⚠ Total income exceeds £{PA_TAPER_THRESHOLD.toLocaleString()} — your Personal
            Allowance is being tapered, which increases the effective marginal rate on trading income.
          </p>
        )}
        {taxYear === "2027/28" && (
          <p className="mt-2 rounded-lg bg-amber-50 px-3 py-2 text-xs text-amber-700">
            ⚠ The £3,000 allowance for 2027/28 is announced legislation (Finance Bill 2026-27).
            Confirm at HMRC before filing.
          </p>
        )}
        <p className="mt-3 text-xs text-brand-muted">
          This calculator estimates incremental Income Tax and Class 4 NI only.
          It does not model Class 2 NI, student loan repayments, pension contributions,
          tax-free childcare, or other adjustments. If your eligible expenses exceed
          your gross receipts, the calculator clamps trading profit to zero — it does
          not calculate trading-loss relief. Always verify with HMRC guidance
          or a qualified UK tax advisor.
        </p>
      </CalcCard>

      <ResultActions summaryText="Calnivo calculation result" disabled={false} />

      <ExpandableSection
        title="Compare scenarios"
        subtitle="See how different inputs affect your result"
        badge="A/B"
      >
        <p className="text-sm text-brand-muted">Enter different values above to compare scenarios. Results update automatically.</p>
      </ExpandableSection>

      <LocalHistory calculatorId="uk-trading-allowance-tax" />
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-brand bg-brand-canvas p-3 text-center">
      <div className="text-xs uppercase tracking-wide text-brand-muted">{label}</div>
      <div className="mt-1 text-sm font-semibold text-brand-ink tabular-nums">{value}</div>
    </div>
  );
}
