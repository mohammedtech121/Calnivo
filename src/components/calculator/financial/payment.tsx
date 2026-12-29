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
import { ExplainResult } from "@/components/calculator/ExplainResult";
import { ExpandableSection } from "@/components/calculator/ExpandableSection";
import { LocalHistory } from "@/components/calculator/LocalHistory";

const FREQ: Record<string, { label: string; perYear: number }> = {
  monthly: { label: "Monthly", perYear: 12 },
  quarterly: { label: "Quarterly", perYear: 4 },
  semiannual: { label: "Semi-annual", perYear: 2 },
  annual: { label: "Annual", perYear: 1 },
};

export function repaymentMonths(term: string, grace: string, extend: boolean) {
  if (!/^\d+$/.test(term.trim()) || !/^\d+$/.test(grace.trim())) return null;
  const months = Number(term);
  const pause = Number(grace);
  if (!Number.isSafeInteger(months) || !Number.isSafeInteger(pause)) return null;
  const remaining = extend ? months : months - pause;
  return remaining > 0 ? remaining : null;
}

export default function PaymentCalculator() {
  const [tab, setTab] = useState<"standard" | "grace">("standard");
  const [amount, setAmount] = useState("20000");
  const [termMonths, setTermMonths] = useState("60");
  const [rate, setRate] = useState("7");
  const [freq, setFreq] = useState("monthly");

  // Grace period mode state
  const [gAmount, setGAmount] = useState("20000");
  const [gRate, setGRate] = useState("6");
  const [gTerm, setGTerm] = useState("48");
  const [gGraceMonths, setGraceMonths] = useState("6");
  const [gGraceType, setGraceType] = useState<"holiday" | "interestOnly">("holiday");
  const [gExtendTerm, setGExtendTerm] = useState(true);

  const r = useMemo(() => {
    const P = parseNum(amount);
    const months = parseNum(termMonths);
    const perYear = FREQ[freq].perYear;
    const periodsPerYear = perYear;
    const monthsPerPeriod = 12 / perYear;
    const n = monthsPerPeriod > 0 ? months / monthsPerPeriod : 0;
    const periodRate = parseNum(rate) / 100 / periodsPerYear;
    let payment = 0;
    if (n <= 0) {
      payment = 0;
    } else if (periodRate === 0) {
      payment = P / n;
    } else if (periodRate <= -1) {
      payment = 0;
    } else {
      const f = Math.pow(1 + periodRate, n);
      if (!isFinite(f)) {
        payment = P * periodRate; // asymptotic
      } else if (f !== 1) {
        payment = (P * periodRate * f) / (f - 1);
      } else {
        payment = P / n;
      }
    }
    if (!isFinite(payment)) payment = 0;
    const totalPaid = payment * n;
    const totalInterest = totalPaid - P;
    const monthlyEquiv = payment / monthsPerPeriod;
    return {
      payment,
      n: Math.round(n),
      totalPaid,
      totalInterest,
      monthlyEquiv,
      periodLabel: FREQ[freq].label.toLowerCase(),
    };
  }, [amount, termMonths, rate, freq]);

  // Grace period computation
  const gResult = useMemo(() => {
    const P = parseNum(gAmount);
    const annualRate = parseNum(gRate) / 100;
    const i = annualRate / 12; // monthly rate
    const origTerm = parseNum(gTerm);
    const g = parseNum(gGraceMonths);
    const remainingMonths = repaymentMonths(gTerm, gGraceMonths, gExtendTerm);
    if (P <= 0 || !/^(?:\d+\.?\d*|\.\d+)\s*%?$/.test(gRate.trim()) || !remainingMonths) return null;

    // Standard payment (no grace) for comparison
    const stdPayment = i > 0
      ? (P * i * Math.pow(1 + i, origTerm)) / (Math.pow(1 + i, origTerm) - 1)
      : P / origTerm;
    const stdTotalInterest = stdPayment * origTerm - P;

    // Balance after grace
    let balanceAfterGrace = P;
    let gracePayment = 0;
    if (gGraceType === "holiday") {
      // Capitalize interest: B = P × (1 + i)^g
      balanceAfterGrace = P * Math.pow(1 + i, g);
      gracePayment = 0;
    } else {
      // Interest-only: pay P × i each month, principal unchanged
      balanceAfterGrace = P;
      gracePayment = P * i;
    }

    // Post-grace payment
    const postGracePayment = i > 0
      ? (balanceAfterGrace * i * Math.pow(1 + i, remainingMonths)) / (Math.pow(1 + i, remainingMonths) - 1)
      : balanceAfterGrace / remainingMonths;

    // Total paid
    const graceTotalPaid = gracePayment * g;
    const postGraceTotalPaid = postGracePayment * remainingMonths;
    const totalPaid = graceTotalPaid + postGraceTotalPaid;
    const totalInterest = totalPaid - P;
    const extraCost = totalInterest - stdTotalInterest;

    return {
      balanceAfterGrace,
      gracePayment,
      postGracePayment,
      remainingMonths,
      totalPaid,
      totalInterest,
      extraCost,
      stdPayment,
      stdTotalInterest,
      totalMonths: g + remainingMonths,
    };
  }, [gAmount, gRate, gTerm, gGraceMonths, gGraceType, gExtendTerm]);

  return (
    <div className="space-y-4">
      {/* Tab toggle */}
      <div className="flex gap-1 rounded-lg border border-brand bg-brand-canvas p-1">
        <button
          type="button"
          onClick={() => setTab("standard")}
          className={
            "flex-1 rounded-md px-3 py-1.5 text-sm font-medium transition-colors " +
            (tab === "standard"
              ? "bg-brand-accent-gradient text-white shadow-accent"
              : "text-brand-muted hover:text-brand-ink")
          }
        >
          Standard Payment Calculator
        </button>
        <button
          type="button"
          onClick={() => setTab("grace")}
          className={
            "flex-1 rounded-md px-3 py-1.5 text-sm font-medium transition-colors " +
            (tab === "grace"
              ? "bg-brand-accent-gradient text-white shadow-accent"
              : "text-brand-muted hover:text-brand-ink")
          }
        >
          Grace Period Calculator
        </button>
      </div>

      {tab === "standard" && (
        <>
      <div className="grid gap-4 lg:grid-cols-[1fr_1fr]">
        <CalcCard title="Inputs">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <Field label="Loan Amount">
              <TextInput
                type="text"
                inputMode="decimal"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
              />
            </Field>
            <Field label="Term (months)">
              <TextInput
                type="text"
                inputMode="decimal"
                value={termMonths}
                onChange={(e) => setTermMonths(e.target.value)}
              />
            </Field>
            <Field label="Interest Rate (% / yr)">
              <TextInput
                type="text"
                inputMode="decimal"
                value={rate}
                onChange={(e) => setRate(e.target.value)}
              />
            </Field>
            <Field label="Compounding Frequency">
              <SelectInput value={freq} onChange={(e) => setFreq(e.target.value)}>
                <option value="monthly">Monthly</option>
                <option value="quarterly">Quarterly</option>
                <option value="semiannual">Semi-annual</option>
                <option value="annual">Annual</option>
              </SelectInput>
            </Field>
          </div>
        </CalcCard>

        <div className="space-y-4">
          <ResultCard
            label={`Payment per ${r.periodLabel} period`}
            value={fmtMoney(r.payment)}
            sub={`${fmtNum(r.n, 0)} periods • ${fmtMoney(r.totalPaid)} total`}
          />
          <div className="grid grid-cols-2 gap-3">
            <ResultCard
              label="Total Interest"
              value={fmtMoney(r.totalInterest)}
              highlight={false}
            />
            <ResultCard
              label="Monthly Equivalent"
              value={fmtMoney(r.monthlyEquiv)}
              highlight={false}
            />
          </div>
        </div>
      </div>

      <CalcCard title="Payment Summary">
        <p className="text-sm leading-relaxed text-brand-muted">
          Payment frequency matches the compounding frequency you select. The
          effective monthly equivalent makes it easier to compare this loan
          against a standard monthly-payment loan.
        </p>
      </CalcCard>
        </>
      )}

      {tab === "grace" && (
        <>
          <div className="grid gap-4 lg:grid-cols-[1fr_1fr]">
            <CalcCard title="Grace Period Inputs">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <Field label="Loan amount ($)">
                  <TextInput type="text" inputMode="decimal" value={gAmount} onChange={(e) => setGAmount(e.target.value)} className="tabular-nums" />
                </Field>
                <Field label="Annual interest rate (%)">
                  <TextInput type="text" inputMode="decimal" value={gRate} onChange={(e) => setGRate(e.target.value)} className="tabular-nums" />
                </Field>
                <Field label="Original term (months)">
                  <TextInput type="text" inputMode="decimal" value={gTerm} onChange={(e) => setGTerm(e.target.value)} className="tabular-nums" />
                </Field>
                <Field label="Grace period (months)" hint="0 = no grace period">
                  <TextInput type="text" inputMode="decimal" value={gGraceMonths} onChange={(e) => setGraceMonths(e.target.value)} className="tabular-nums" />
                </Field>
                <Field label="Grace period type">
                  <SelectInput value={gGraceType} onChange={(e) => setGraceType(e.target.value as "holiday" | "interestOnly")}>
                    <option value="holiday">Full payment holiday (interest capitalized)</option>
                    <option value="interestOnly">Interest-only payments</option>
                  </SelectInput>
                </Field>
                <Field label="Term handling">
                  <SelectInput value={gExtendTerm ? "extend" : "fixed"} onChange={(e) => setGExtendTerm(e.target.value === "extend")}>
                    <option value="extend">Extend term by grace period</option>
                    <option value="fixed">Keep original maturity date</option>
                  </SelectInput>
                </Field>
              </div>
            </CalcCard>

            <div className="space-y-4">
              {gResult ? (
                <>
                  <ResultCard
                    label="Post-grace monthly payment"
                    value={fmtMoney(gResult.postGracePayment)}
                    sub={`After ${gGraceMonths} months grace · ${gResult.remainingMonths} remaining payments`}
                  />
                  <div className="grid grid-cols-2 gap-3">
                    <ResultCard label="Balance at grace end" value={fmtMoney(gResult.balanceAfterGrace)} highlight={false} />
                    <ResultCard label="Payment during grace" value={gResult.gracePayment > 0 ? fmtMoney(gResult.gracePayment) : "$0.00"} highlight={false} />
                  </div>
                </>
              ) : (
                <div role="alert" className="rounded-lg border border-dashed border-brand bg-white px-4 py-6 text-center text-sm text-brand-muted">
                  Use a positive loan amount, a nonnegative rate and whole months. Keeping the original maturity requires at least one payment after grace.
                </div>
              )}
            </div>
          </div>

          {gResult && (
            <CalcCard title="Cost Comparison">
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                <div className="rounded-lg border border-brand bg-brand-canvas p-3 text-center">
                  <div className="text-xs uppercase tracking-wide text-brand-muted">Total interest (with grace)</div>
                  <div className="mt-1 text-lg font-semibold tabular-nums text-brand-ink">{fmtMoney(gResult.totalInterest)}</div>
                </div>
                <div className="rounded-lg border border-brand bg-brand-canvas p-3 text-center">
                  <div className="text-xs uppercase tracking-wide text-brand-muted">Total interest (no grace)</div>
                  <div className="mt-1 text-lg font-semibold tabular-nums text-brand-ink">{fmtMoney(gResult.stdTotalInterest)}</div>
                </div>
                <div className="rounded-lg border border-amber-300 bg-amber-50 p-3 text-center">
                  <div className="text-xs uppercase tracking-wide text-amber-700">Extra cost of grace</div>
                  <div className="mt-1 text-lg font-semibold tabular-nums text-amber-700">{fmtMoney(gResult.extraCost)}</div>
                </div>
                <div className="rounded-lg border border-brand bg-brand-canvas p-3 text-center">
                  <div className="text-xs uppercase tracking-wide text-brand-muted">Total months</div>
                  <div className="mt-1 text-lg font-semibold tabular-nums text-brand-ink">{gResult.totalMonths}</div>
                </div>
              </div>
              <p className="mt-3 text-xs text-brand-muted">
                Holiday: interest is capitalized (added to principal) during grace.
                Interest-only: you pay the interest each month, principal unchanged.
                Verified: $20,000 at 6%, 6 months holiday, 48-month term → balance
                after grace ≈ $20,607.55.
              </p>
            </CalcCard>
          )}
        </>
      )}

      <ResultActions summaryText="Calnivo calculation result" disabled={tab === "grace" && !gResult} />

      <ExpandableSection
        title="Compare scenarios"
        subtitle="See how different inputs affect your result"
        badge="A/B"
      >
        <p className="text-sm text-brand-muted">Enter different values above to compare scenarios. Results update automatically.</p>
      </ExpandableSection>

      <LocalHistory calculatorId="payment" />
    </div>
  );
}
