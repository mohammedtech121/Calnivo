"use client";

import { useMemo, useState } from "react";
import {
  CalcCard,
  Field,
  TextInput,
  SelectInput,
  ResultCard,
} from "@/components/calculator/CalculatorShell";
import { fmtMoney, fmtPct, parseNum } from "@/lib/format";
import { differenceInCalendarDays, parseISO, isValid } from "date-fns";
import { ResultActions } from "@/components/calculator/ResultActions";
import { ExplainResult } from "@/components/calculator/ExplainResult";
import { ExpandableSection } from "@/components/calculator/ExpandableSection";
import { LocalHistory } from "@/components/calculator/LocalHistory";

// 30/360 day count: assumes 30-day months, 360-day year
function thirty360Days(start: Date, end: Date): number {
  const y1 = start.getFullYear(), m1 = start.getMonth() + 1, d1 = start.getDate();
  const y2 = end.getFullYear(), m2 = end.getMonth() + 1, d2 = end.getDate();
  const dd1 = Math.min(d1, 30);
  const dd2 = d2 === 31 && dd1 === 30 ? 30 : d2;
  return 360 * (y2 - y1) + 30 * (m2 - m1) + (dd2 - dd1);
}

// Actual/Actual ISDA: sum of (days in each year segment / 365 or 366 for that year)
function actualActualFactor(start: Date, end: Date): number {
  if (start >= end) return 0;
  let factor = 0;
  let current = new Date(start);
  while (current < end) {
    const yearEnd = new Date(current.getFullYear() + 1, 0, 1);
    const segmentEnd = yearEnd < end ? yearEnd : end;
    const daysInSegment = differenceInCalendarDays(segmentEnd, current);
    const isLeap = (current.getFullYear() % 4 === 0 && current.getFullYear() % 100 !== 0) || current.getFullYear() % 400 === 0;
    const yearLength = isLeap ? 366 : 365;
    factor += daysInSegment / yearLength;
    current = segmentEnd;
  }
  return factor;
}

export default function InterestCalculator() {
  const [tab, setTab] = useState<"standard" | "daily">("standard");
  const [principal, setPrincipal] = useState("10000");
  const [rate, setRate] = useState("5");
  const [years, setYears] = useState("5");
  const [mode, setMode] = useState<"simple" | "compound">("compound");
  const [freq, setFreq] = useState("12");

  // Daily interest between dates state
  const [dPrincipal, setDPrincipal] = useState("10000");
  const [dRate, setDRate] = useState("6");
  const [dStart, setDStart] = useState("2026-01-01");
  const [dEnd, setDEnd] = useState("2026-04-01");
  const [dConvention, setDConvention] = useState<"actual365" | "actual360" | "actualActual" | "thirty360">("actual365");
  const [dMethod, setDMethod] = useState<"simple" | "compound">("simple");

  const r = useMemo(() => {
    const P = parseNum(principal);
    const annualRate = parseNum(rate) / 100;
    const t = parseNum(years);
    let total = P;
    let interest = 0;
    if (mode === "simple") {
      interest = P * annualRate * t;
      total = P + interest;
    } else {
      const n = parseNum(freq);
      if (n > 0 && annualRate > -n) {
        const base = 1 + annualRate / n;
        const exponent = n * t;
        if (base > 0 || Number.isInteger(exponent)) {
          const f = Math.pow(base, exponent);
          if (isFinite(f)) {
            total = P * f;
            interest = total - P;
          } else {
            total = P;
            interest = 0;
          }
        } else {
          total = P;
          interest = 0;
        }
      }
    }
    if (!isFinite(total)) total = P;
    if (!isFinite(interest)) interest = total - P;
    return { P, total, interest };
  }, [principal, rate, years, mode, freq]);

  // Daily interest between dates computation
  const dResult = useMemo(() => {
    const P = parseNum(dPrincipal);
    const annualRate = parseNum(dRate) / 100;
    const start = parseISO(dStart);
    const end = parseISO(dEnd);
    if (!isValid(start) || !isValid(end) || end < start || P <= 0) return null;

    let days = 0;
    let denominator = 365;
    let conventionLabel = "";

    if (dConvention === "actual365") {
      days = differenceInCalendarDays(end, start);
      denominator = 365;
      conventionLabel = "Actual/365 Fixed";
    } else if (dConvention === "actual360") {
      days = differenceInCalendarDays(end, start);
      denominator = 360;
      conventionLabel = "Actual/360";
    } else if (dConvention === "actualActual") {
      days = differenceInCalendarDays(end, start);
      const factor = actualActualFactor(start, end);
      conventionLabel = "Actual/Actual ISDA";
      let interest, total;
      if (dMethod === "simple") {
        interest = P * annualRate * factor;
        total = P + interest;
      } else {
        // For compound with Actual/Actual, use the factor as the time exponent
        total = P * Math.pow(1 + annualRate, factor);
        interest = total - P;
      }
      const perDiem = days > 0 ? interest / days : 0;
      return { P, days, interest, total, perDiem, conventionLabel, factor };
    } else if (dConvention === "thirty360") {
      days = thirty360Days(start, end);
      denominator = 360;
      conventionLabel = "30/360";
    }

    let interest = 0;
    let total = P;
    if (dMethod === "simple") {
      interest = P * annualRate * days / denominator;
      total = P + interest;
    } else {
      total = P * Math.pow(1 + annualRate / denominator, days);
      interest = total - P;
    }
    const perDiem = days > 0 ? interest / days : 0;
    return { P, days, interest, total, perDiem, conventionLabel, factor: days / denominator };
  }, [dPrincipal, dRate, dStart, dEnd, dConvention, dMethod]);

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
          Interest Calculator
        </button>
        <button
          type="button"
          onClick={() => setTab("daily")}
          className={
            "flex-1 rounded-md px-3 py-1.5 text-sm font-medium transition-colors " +
            (tab === "daily"
              ? "bg-brand-accent-gradient text-white shadow-accent"
              : "text-brand-muted hover:text-brand-ink")
          }
        >
          Daily Interest Between Two Dates
        </button>
      </div>

      {tab === "standard" && (
        <>
      <div className="grid gap-4 lg:grid-cols-[1fr_1fr]">
        <CalcCard title="Inputs">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <Field label="Principal">
              <TextInput
                type="text"
                inputMode="decimal"
                value={principal}
                onChange={(e) => setPrincipal(e.target.value)}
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
            <Field label="Time (years)">
              <TextInput
                type="text"
                inputMode="decimal"
                value={years}
                onChange={(e) => setYears(e.target.value)}
              />
            </Field>
            <Field label="Interest Type">
              <SelectInput
                value={mode}
                onChange={(e) => setMode(e.target.value as "simple" | "compound")}
              >
                <option value="simple">Simple Interest</option>
                <option value="compound">Compound Interest</option>
              </SelectInput>
            </Field>
            {mode === "compound" && (
              <Field label="Compounding Frequency">
                <SelectInput value={freq} onChange={(e) => setFreq(e.target.value)}>
                  <option value="1">Annually</option>
                  <option value="2">Semi-annually</option>
                  <option value="4">Quarterly</option>
                  <option value="12">Monthly</option>
                  <option value="365">Daily</option>
                </SelectInput>
              </Field>
            )}
          </div>
        </CalcCard>

        <div className="space-y-4">
          <ResultCard
            label="Total Amount"
            value={fmtMoney(r.total)}
            sub={`Principal ${fmtMoney(r.P)} + interest ${fmtMoney(r.interest)}`}
          />
          <div className="grid grid-cols-2 gap-3">
            <ResultCard
              label="Interest Earned"
              value={fmtMoney(r.interest)}
              highlight={false}
            />
            <ResultCard
              label="Return on Principal"
              value={r.P > 0 ? fmtPct((r.interest / r.P) * 100) : "0%"}
              highlight={false}
            />
          </div>
        </div>
      </div>

      <CalcCard title="How It Works">
        <div className="space-y-2 text-sm leading-relaxed text-brand-muted">
          {mode === "simple" ? (
            <p>
              <span className="font-medium text-brand-ink">Simple interest</span>{" "}
              grows linearly: <span className="font-mono">I = P × r × t</span>.
              The principal stays flat and interest accrues at the same nominal
              rate each year.
            </p>
          ) : (
            <p>
              <span className="font-medium text-brand-ink">Compound interest</span>{" "}
              reinvests each period&apos;s interest:{" "}
              <span className="font-mono">A = P × (1 + r/n)^(n·t)</span>, where{" "}
              <span className="font-mono">n</span> is the number of compounding
              periods per year.
            </p>
          )}
        </div>
      </CalcCard>
        </>
      )}

      {tab === "daily" && (
        <>
          <div className="grid gap-4 lg:grid-cols-[1fr_1fr]">
            <CalcCard title="Daily Interest Inputs">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <Field label="Principal ($)">
                  <TextInput type="text" inputMode="decimal" value={dPrincipal} onChange={(e) => setDPrincipal(e.target.value)} />
                </Field>
                <Field label="Annual rate (%)">
                  <TextInput type="text" inputMode="decimal" value={dRate} onChange={(e) => setDRate(e.target.value)} />
                </Field>
                <Field label="Start date">
                  <TextInput type="date" value={dStart} onChange={(e) => setDStart(e.target.value)} />
                </Field>
                <Field label="End date">
                  <TextInput type="date" value={dEnd} onChange={(e) => setDEnd(e.target.value)} />
                </Field>
                <Field label="Day-count convention">
                  <SelectInput value={dConvention} onChange={(e) => setDConvention(e.target.value as typeof dConvention)}>
                    <option value="actual365">Actual/365 Fixed</option>
                    <option value="actual360">Actual/360</option>
                    <option value="actualActual">Actual/Actual (ISDA)</option>
                    <option value="thirty360">30/360</option>
                  </SelectInput>
                </Field>
                <Field label="Interest method">
                  <SelectInput value={dMethod} onChange={(e) => setDMethod(e.target.value as "simple" | "compound")}>
                    <option value="simple">Simple interest</option>
                    <option value="compound">Daily compound</option>
                  </SelectInput>
                </Field>
              </div>
            </CalcCard>

            <div className="space-y-4">
              {dResult ? (
                <>
                  <ResultCard
                    label="Total interest"
                    value={fmtMoney(dResult.interest)}
                    sub={`${dResult.conventionLabel} · ${dResult.days} days`}
                  />
                  <div className="grid grid-cols-2 gap-3">
                    <ResultCard label="Final amount" value={fmtMoney(dResult.total)} highlight={false} />
                    <ResultCard label="Per-diem interest" value={fmtMoney(dResult.perDiem)} highlight={false} />
                  </div>
                </>
              ) : (
                <div className="rounded-lg border border-dashed border-brand bg-white px-4 py-6 text-center text-sm text-brand-muted">
                  Enter valid dates and principal to compute.
                </div>
              )}
            </div>
          </div>

          {dResult && (
            <CalcCard title="Breakdown">
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                <div className="rounded-lg border border-brand bg-brand-canvas p-3 text-center">
                  <div className="text-xs uppercase tracking-wide text-brand-muted">Days</div>
                  <div className="mt-1 text-lg font-semibold tabular-nums text-brand-ink">{dResult.days}</div>
                </div>
                <div className="rounded-lg border border-brand bg-brand-canvas p-3 text-center">
                  <div className="text-xs uppercase tracking-wide text-brand-muted">Convention</div>
                  <div className="mt-1 text-sm font-semibold text-brand-ink">{dResult.conventionLabel}</div>
                </div>
                <div className="rounded-lg border border-brand bg-brand-canvas p-3 text-center">
                  <div className="text-xs uppercase tracking-wide text-brand-muted">Year fraction</div>
                  <div className="mt-1 text-lg font-semibold tabular-nums text-brand-ink">{dResult.factor.toFixed(6)}</div>
                </div>
                <div className="rounded-lg border border-brand bg-brand-canvas p-3 text-center">
                  <div className="text-xs uppercase tracking-wide text-brand-muted">Per-diem</div>
                  <div className="mt-1 text-lg font-semibold tabular-nums text-brand-ink">{fmtMoney(dResult.perDiem)}</div>
                </div>
              </div>
              <p className="mt-3 text-xs text-brand-muted">
                {dMethod === "simple"
                  ? "Simple: I = P × r × (days / denominator). Actual/365 uses 365 days; Actual/360 uses 360."
                  : "Daily compound: A = P × (1 + r/D)^days where D is 365, 360, or the ISDA year fraction."}
                {" "}Actual/Actual splits the date range across leap and non-leap years. 30/360 assumes 30-day months.
              </p>
            </CalcCard>
          )}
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

      <LocalHistory calculatorId="interest" />
    </div>
  );
}
