"use client";

import { useMemo, useState } from "react";
import {
  CalcCard,
  Field,
  TextInput,
  ResultCard,
} from "@/components/calculator/CalculatorShell";
import { fmtMoney, fmtPct } from "@/lib/format";
import { inflationProjection } from "@/lib/calculators/projections";
import { ResultActions } from "@/components/calculator/ResultActions";
import { ExplainResult } from "@/components/calculator/ExplainResult";
import { ExpandableSection } from "@/components/calculator/ExpandableSection";
import { LocalHistory } from "@/components/calculator/LocalHistory";

export default function InflationCalculator() {
  const [amount, setAmount] = useState("10000");
  const [years, setYears] = useState("10");
  const [rate, setRate] = useState("3");

  const r = useMemo(
    () => inflationProjection(amount, years, rate),
    [amount, years, rate],
  );

  return (
    <div className="space-y-4">
      <div className="grid gap-4 lg:grid-cols-[1fr_1fr]">
        <CalcCard title="Inputs">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <Field label="Current Amount">
              <TextInput
                type="text"
                inputMode="decimal"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
              />
            </Field>
            <Field label="Years">
              <TextInput
                type="text"
                inputMode="decimal"
                value={years}
                onChange={(e) => setYears(e.target.value)}
              />
            </Field>
            <Field label="Inflation Rate (% / yr)">
              <TextInput
                type="text"
                inputMode="decimal"
                value={rate}
                onChange={(e) => setRate(e.target.value)}
              />
            </Field>
          </div>
        </CalcCard>

        {!r ? (
          <p role="alert" className="text-sm text-red-600">
            Enter a nonnegative amount and duration, and an inflation rate above −100%.
          </p>
        ) : (
          <div className="min-w-0 space-y-4 [overflow-wrap:anywhere]">
            <ResultCard
              label="Future Cost (same goods)"
              value={fmtMoney(r.futureCost)}
              sub={`In ${r.n} ${r.n === 1 ? "year" : "years"} at ${fmtPct(r.i * 100)} inflation`}
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <ResultCard
                label="Purchasing Power"
                value={fmtMoney(r.purchasingPower)}
                highlight={false}
              />
              <ResultCard
                label={r.realValueLoss < 0 ? "Real Value Gain" : "Real Value Loss"}
                value={fmtPct(Math.abs(r.realValueLoss))}
                highlight={false}
              />
            </div>
          </div>
        )}
      </div>

      {r && (
        <CalcCard title="What This Means">
          <div className="space-y-3 text-sm leading-relaxed text-brand-muted [overflow-wrap:anywhere]">
            <p>
              At an annual price change of {fmtPct(r.i * 100)}, goods costing {fmtMoney(r.a)} today
              would cost {fmtMoney(r.futureCost)} after {r.n} {r.n === 1 ? "year" : "years"}.
            </p>
            <p>
              At that point, {fmtMoney(r.a)} in cash would buy what {fmtMoney(r.purchasingPower)} buys today.
            </p>
          </div>
        </CalcCard>
      )}

      <ResultActions summaryText="Calnivo calculation result" disabled={!r} />

      <ExpandableSection
        title="Compare scenarios"
        subtitle="See how different inputs affect your result"
        badge="A/B"
      >
        <p className="text-sm text-brand-muted">Enter different values above to compare scenarios. Results update automatically.</p>
      </ExpandableSection>

      <LocalHistory calculatorId="inflation" />
    </div>
  );
}
