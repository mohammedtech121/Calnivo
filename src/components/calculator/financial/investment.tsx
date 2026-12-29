"use client";

import { useMemo, useState } from "react";
import {
  CalcCard,
  Field,
  TextInput,
  ResultCard,
} from "@/components/calculator/CalculatorShell";
import { fmtMoney } from "@/lib/format";
import { investmentProjection } from "@/lib/calculators/projections";
import { LineChart } from "./_shared";
import { ResultActions } from "@/components/calculator/ResultActions";
import { ExplainResult } from "@/components/calculator/ExplainResult";
import { ExpandableSection } from "@/components/calculator/ExpandableSection";
import { LocalHistory } from "@/components/calculator/LocalHistory";

export default function InvestmentCalculator() {
  const [initial, setInitial] = useState("10000");
  const [monthly, setMonthly] = useState("250");
  const [years, setYears] = useState("20");
  const [rate, setRate] = useState("8");

  const r = useMemo(
    () => investmentProjection(initial, monthly, years, rate),
    [initial, monthly, years, rate],
  );

  return (
    <div className="space-y-4">
      <div className="grid gap-4 lg:grid-cols-[1fr_1fr]">
        <CalcCard title="Investment Inputs">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <Field label="Initial Investment">
              <TextInput
                type="text"
                inputMode="decimal"
                value={initial}
                onChange={(e) => setInitial(e.target.value)}
              />
            </Field>
            <Field label="Monthly Contribution">
              <TextInput
                type="text"
                inputMode="decimal"
                value={monthly}
                onChange={(e) => setMonthly(e.target.value)}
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
            <Field label="Expected Return (% / yr)">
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
            Enter nonnegative amounts and a duration in whole months, such as 1.5 years for 18 months. The monthly rate must exceed −100%.
          </p>
        ) : (
          <div className="min-w-0 space-y-4 [overflow-wrap:anywhere]">
            <ResultCard
              label="Future Value"
              value={fmtMoney(r.fv)}
              sub={`After ${r.durationLabel}`}
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <ResultCard
                label="Total Invested"
                value={fmtMoney(r.invested)}
                highlight={false}
              />
              <ResultCard
                label="Total Earnings"
                value={fmtMoney(r.earnings)}
                highlight={false}
              />
            </div>
          </div>
        )}
      </div>

      {r && (
        <CalcCard title="Growth Over Time">
          <LineChart data={r.chart} />
          <div className="mt-2 flex justify-between text-xs text-brand-muted">
            <span>Today</span>
            <span>{r.durationLabel}</span>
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

      <LocalHistory calculatorId="investment" />
    </div>
  );
}
