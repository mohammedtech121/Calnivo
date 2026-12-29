"use client";

import { useMemo, useState } from "react";
import {
  CalcCard,
  Field,
  TextInput,
  ResultCard,
} from "@/components/calculator/CalculatorShell";
import { fmtMoney, fmtPct, fmtNum, parseNum } from "@/lib/format";
import { ResultActions } from "@/components/calculator/ResultActions";
import { ExplainResult } from "@/components/calculator/ExplainResult";
import { ExpandableSection } from "@/components/calculator/ExpandableSection";
import { LocalHistory } from "@/components/calculator/LocalHistory";

export function computeWeightedRate(loans: { balance: string; rate: string }[]) {
  let totalBalance = 0;
  let weightedSum = 0;
  let loanCount = 0;
  for (const loan of loans) {
    if (!loan.balance.trim() && !loan.rate.trim()) continue;
    const amount = loan.balance.trim().replace(/^\$\s*/, "");
    const percent = loan.rate.trim().replace(/\s*%$/, "");
    if (!/^(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.\d*)?$/.test(amount) ||
        !/^(?:\d+\.?\d*|\.\d+)$/.test(percent)) return null;
    const balance = Number(amount.replaceAll(",", ""));
    if (balance <= 0) return null;
    totalBalance += balance;
    weightedSum += balance * Number(percent);
    loanCount++;
  }
  if (!loanCount || !Number.isFinite(totalBalance) || !Number.isFinite(weightedSum)) return null;
  return { totalBalance, blendedRate: weightedSum / totalBalance, loanCount };
}

export default function InterestRateCalculator() {
  const [tab, setTab] = useState<"solver" | "weighted">("solver");
  const [amount, setAmount] = useState("20000");
  const [payment, setPayment] = useState("400");
  const [term, setTerm] = useState("60");

  // Weighted average mode state
  const [loans, setLoans] = useState([
    { balance: "10000", rate: "5" },
    { balance: "30000", rate: "9" },
  ]);

  const r = useMemo(() => {
    const P = parseNum(amount);
    const PMT = parseNum(payment);
    const n = parseNum(term);

    // f(monthlyRate) = P*r*(1+r)^n - PMT*((1+r)^n - 1) = 0
    const f = (rr: number): number => {
      if (rr === 0) return P - PMT * n;
      const p = Math.pow(1 + rr, n);
      return P * rr * p - PMT * (p - 1);
    };
    const df = (rr: number): number => {
      if (rr === 0) {
        // derivative at r=0: P - PMT*n*(n-1)/2 (limit)
        return P - PMT * (n * (n - 1)) / 2;
      }
      const p = Math.pow(1 + rr, n);
      const dp = n * Math.pow(1 + rr, n - 1);
      return P * (p + rr * dp) - PMT * dp;
    };

    // Bisection search for monthly rate in (0, 1) — handles wide range robustly
    let lo = 0.0;
    let hi = 1.0; // 100% monthly rate ceiling
    let flo = f(lo);
    let fhi = f(hi);
    let monthlyRate = NaN;

    // Guard: empty / non-positive inputs — no meaningful rate to solve for
    if (P <= 0 || PMT <= 0 || n <= 0) {
      return {
        monthlyRate: NaN,
        apr: NaN,
        apy: NaN,
        totalInterest: NaN,
        totalPaid: PMT * n,
        invalid: true,
        reason: "inputs",
      };
    }
    // Sanity: payment must be high enough to cover a 0% loan: PMT * n >= P
    if (PMT * n < P) {
      // Payment too small to ever pay off — no positive rate solution
      return {
        monthlyRate: NaN,
        apr: NaN,
        apy: NaN,
        totalInterest: NaN,
        totalPaid: PMT * n,
        invalid: true,
        reason: "tooSmall",
      };
    }

    while (flo * fhi > 0 && hi < 1e6) {
      hi *= 2;
      fhi = f(hi);
    }
    if (PMT * n === P) {
      monthlyRate = 0;
    } else if (flo * fhi <= 0) {
      let mid = 0;
      for (let i = 0; i < 200; i++) {
        mid = (lo + hi) / 2;
        const fm = f(mid);
        if (Math.abs(fm) < 1e-10) break;
        if (flo * fm < 0) {
          hi = mid;
          fhi = fm;
        } else {
          lo = mid;
          flo = fm;
        }
      }
      // Refine with a few Newton steps
      let g = mid;
      for (let i = 0; i < 50; i++) {
        const v = f(g);
        const d = df(g);
        if (Math.abs(d) < 1e-12) break;
        const next = g - v / d;
        if (!isFinite(next)) break;
        if (Math.abs(next - g) < 1e-12) {
          g = next;
          break;
        }
        g = next;
      }
      monthlyRate = g;
    }

    const apr = monthlyRate * 12 * 100;
    // APY (annual percentage yield) = (1 + monthly rate)^12 − 1, the true
    // effective annual rate. The APR above is the *nominal* rate (monthly × 12),
    // which is what lenders quote; the APY reflects compounding within the year.
    const apy = (Math.pow(1 + monthlyRate, 12) - 1) * 100;
    const totalPaid = PMT * n;
    const totalInterest = totalPaid - P;
    return {
      monthlyRate,
      apr,
      apy,
      totalInterest,
      totalPaid,
      invalid: false,
      reason: null,
    };
  }, [amount, payment, term]);

  const weightedResult = useMemo(() => computeWeightedRate(loans), [loans]);

  return (
    <div className="space-y-4">
      {/* Tab toggle */}
      <div className="flex gap-1 rounded-lg border border-brand bg-brand-canvas p-1">
        <button
          type="button"
          onClick={() => setTab("solver")}
          className={
            "flex-1 rounded-md px-3 py-1.5 text-sm font-medium transition-colors " +
            (tab === "solver"
              ? "bg-brand-accent-gradient text-white shadow-accent"
              : "text-brand-muted hover:text-brand-ink")
          }
        >
          Interest Rate Solver
        </button>
        <button
          type="button"
          onClick={() => setTab("weighted")}
          className={
            "flex-1 rounded-md px-3 py-1.5 text-sm font-medium transition-colors " +
            (tab === "weighted"
              ? "bg-brand-accent-gradient text-white shadow-accent"
              : "text-brand-muted hover:text-brand-ink")
          }
        >
          Weighted Average Rate
        </button>
      </div>

      {tab === "solver" && (
        <>
      <div className="grid gap-4 lg:grid-cols-[1fr_1fr]">
        <CalcCard title="Loan Inputs">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <Field label="Loan Amount">
              <TextInput
                type="text"
                inputMode="decimal"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
              />
            </Field>
            <Field label="Monthly Payment">
              <TextInput
                type="text"
                inputMode="decimal"
                value={payment}
                onChange={(e) => setPayment(e.target.value)}
              />
            </Field>
            <Field label="Term (months)">
              <TextInput
                type="text"
                inputMode="decimal"
                value={term}
                onChange={(e) => setTerm(e.target.value)}
              />
            </Field>
          </div>
        </CalcCard>

        <div className="space-y-4">
          <ResultCard
            label="Nominal APR"
            value={isFinite(r.apr) ? fmtPct(r.apr, 3) : "—"}
            sub={
              r.invalid
                ? r.reason === "inputs"
                  ? "Enter loan amount, payment and term"
                  : "Payment too small to pay off loan"
                : `Monthly rate ${isFinite(r.monthlyRate) ? fmtPct(r.monthlyRate * 100, 4) : "—"}`
            }
          />
          <ResultCard
            label="APY (effective annual rate)"
            value={isFinite(r.apy) ? fmtPct(r.apy, 3) : "—"}
            sub={
              r.invalid
                ? "—"
                : `(1 + monthly rate)¹² − 1, the true annual cost including compounding`
            }
            highlight={false}
          />
          <div className="grid grid-cols-2 gap-3">
            <ResultCard
              label="Total Interest"
              value={fmtMoney(r.totalInterest)}
              highlight={false}
            />
            <ResultCard
              label="Total Paid"
              value={fmtMoney(r.totalPaid)}
              highlight={false}
            />
          </div>
        </div>
      </div>

      <CalcCard title="How It Works">
        <p className="text-sm leading-relaxed text-brand-muted">
          This calculator reverses the standard amortization formula to solve
          for the monthly rate, then reports the <strong className="text-brand-ink">nominal APR</strong> (monthly
          rate × 12, the rate lenders quote) and the{" "}
          <strong className="text-brand-ink">APY</strong> (
          <code className="rounded bg-brand-canvas px-1 py-0.5 text-xs">(1 + r)¹² − 1</code>,
          the true annual cost once monthly compounding is included). With loan
          amount{" "}
          <span className="font-medium text-brand-ink">{fmtMoney(parseNum(amount), { decimals: 0 })}</span>
          , monthly payment{" "}
          <span className="font-medium text-brand-ink">{fmtMoney(parseNum(payment), { decimals: 2 })}</span>
          , and term{" "}
          <span className="font-medium text-brand-ink">{fmtNum(parseNum(term), 0)} months</span>, the
          nominal APR is{" "}
          <span className="font-medium text-brand-ink">
            {isFinite(r.apr) ? fmtPct(r.apr, 3) : "not solvable"}
          </span>{" "}
          and the APY is{" "}
          <span className="font-medium text-brand-ink">
            {isFinite(r.apy) ? fmtPct(r.apy, 3) : "—"}
          </span>
          . A 12% nominal APR compounded monthly gives a 12.68% APY.
        </p>
      </CalcCard>
        </>
      )}

      {tab === "weighted" && (
        <>
          <CalcCard title="Loan Balances and Rates">
            <div className="space-y-2">
              <div className="grid grid-cols-12 gap-2 px-1 text-xs font-medium uppercase tracking-wide text-brand-muted">
                <div className="col-span-5">Outstanding balance ($)</div>
                <div className="col-span-5">Annual interest rate (%)</div>
                <div className="col-span-2"></div>
              </div>
              {loans.map((loan, i) => (
                <div key={i} className="grid grid-cols-12 gap-2">
                  <div className="col-span-5">
                    <TextInput
                      type="text"
                      inputMode="decimal"
                      value={loan.balance}
                      onChange={(e) => {
                        const next = [...loans];
                        next[i] = { ...loan, balance: e.target.value };
                        setLoans(next);
                      }}
                      className="tabular-nums"
                    />
                  </div>
                  <div className="col-span-5">
                    <TextInput
                      type="text"
                      inputMode="decimal"
                      value={loan.rate}
                      onChange={(e) => {
                        const next = [...loans];
                        next[i] = { ...loan, rate: e.target.value };
                        setLoans(next);
                      }}
                      className="tabular-nums"
                    />
                  </div>
                  <div className="col-span-2 flex items-center">
                    {loans.length > 1 && (
                      <button
                        type="button"
                        onClick={() => setLoans(loans.filter((_, j) => j !== i))}
                        className="rounded-lg border border-brand bg-white px-2 py-1.5 text-xs text-brand-muted hover:bg-accent/50"
                      >
                        ✕ Remove
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-3">
              <button
                type="button"
                onClick={() => setLoans([...loans, { balance: "", rate: "" }])}
                className="rounded-lg border border-brand bg-white px-3 py-1.5 text-xs font-medium text-brand-ink hover:bg-accent/50"
              >
                + Add loan
              </button>
            </div>
            <p className="mt-3 text-xs text-brand-muted">
              Weighted average rate = Σ(balance × rate) / Σ(balance). This is a
              rate-only comparison. A lower rate does not guarantee savings —
              consider fees, remaining term, and payment timing before refinancing.
            </p>
          </CalcCard>

          {!weightedResult && (
            <p role="alert" className="text-sm text-brand-muted">
              Enter a positive balance and a rate for each loan. Enter 0 for a confirmed zero rate.
            </p>
          )}
          {weightedResult && (
            <CalcCard title="Weighted Average Result">
              <ResultCard
                label="Blended (weighted average) rate"
                value={fmtPct(weightedResult.blendedRate, 4)}
                sub={`${weightedResult.loanCount} loan${weightedResult.loanCount === 1 ? "" : "s"} · total ${fmtMoney(weightedResult.totalBalance)}`}
              />
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div className="rounded-lg border border-brand bg-brand-canvas p-3">
                  <div className="text-xs font-medium text-brand-muted">Total balance</div>
                  <div className="mt-1 text-sm font-semibold text-brand-ink tabular-nums">
                    {fmtMoney(weightedResult.totalBalance)}
                  </div>
                </div>
                <div className="rounded-lg border border-brand bg-brand-canvas p-3">
                  <div className="text-xs font-medium text-brand-muted">Blended rate</div>
                  <div className="mt-1 text-sm font-semibold text-brand-ink tabular-nums">
                    {fmtPct(weightedResult.blendedRate, 4)}
                  </div>
                </div>
              </div>
              <p className="mt-3 text-xs text-brand-muted">
                Formula: Σ(balanceᵢ × rateᵢ) / Σ(balanceᵢ). Verified: $10,000 at
                5% + $30,000 at 9% = 8.00%.
              </p>
            </CalcCard>
          )}
        </>
      )}

      <ResultActions summaryText="Calnivo calculation result" disabled={tab === "weighted" ? !weightedResult : r.invalid} />

      <ExpandableSection
        title="Compare scenarios"
        subtitle="See how different inputs affect your result"
        badge="A/B"
      >
        <p className="text-sm text-brand-muted">Enter different values above to compare scenarios. Results update automatically.</p>
      </ExpandableSection>

      <LocalHistory calculatorId="interest-rate" />
    </div>
  );
}
