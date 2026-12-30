"use client";

import { useState } from "react";
import {
  CalcCard,
  Field,
  TextInput,
  ResultCard,
} from "@/components/calculator/CalculatorShell";
import { fmtNum } from "@/lib/format";
import { useToday } from "@/hooks/use-today";
import { ResultActions } from "@/components/calculator/ResultActions";
import { ExpandableSection } from "@/components/calculator/ExpandableSection";
import { LocalHistory } from "@/components/calculator/LocalHistory";
import {
  addCalendarDaysIso,
  computeConceptionMetrics,
  formatCalendarDateIso,
} from "@/components/calculator/health/pregnancy-date";

type Mode = "due" | "birth";

function ModeToggle({
  mode,
  setMode,
}: {
  mode: Mode;
  setMode: (m: Mode) => void;
}) {
  const modes: { value: Mode; label: string }[] = [
    { value: "due", label: "Due date" },
    { value: "birth", label: "Birth date" },
  ];
  return (
    <div className="flex gap-1 rounded-lg border border-brand bg-brand-canvas p-1">
      {modes.map((m) => (
        <button
          key={m.value}
          type="button"
          onClick={() => setMode(m.value)}
          className={
            "flex-1 rounded-md px-3 py-1.5 text-sm font-medium transition-colors " +
            (mode === m.value
              ? "bg-brand-accent-gradient text-white shadow-accent"
              : "text-brand-muted hover:text-brand-ink")
          }
        >
          {m.label}
        </button>
      ))}
    </div>
  );
}

export default function PregnancyConceptionCalculator() {
  const todayIso = useToday();
  const [mode, setMode] = useState<Mode>("due");
  const [inputOverride, setInputOverride] = useState<string | null>(null);

  const defaultInputDate = todayIso
    ? addCalendarDaysIso(todayIso, 140) ?? ""
    : "";
  const inputDate = inputOverride !== null ? inputOverride : defaultInputDate;

  const result = computeConceptionMetrics(inputDate, mode, todayIso);
  const isOk = result.status === "ok";
  const showProgress = mode === "due" && result.status === "ok" &&
    result.gestDays >= 0 && result.gestDays <= 280;

  const summaryText =
    result.status === "ok"
      ? `Estimated conception date: ${formatCalendarDateIso(result.conceptionIso)} (LMP ≈ ${formatCalendarDateIso(result.lmpIso)})`
      : "Calnivo conception estimate";

  return (
    <div className="space-y-6">
      <CalcCard title="Your details">
        <div className="space-y-4">
          <ModeToggle mode={mode} setMode={setMode} />
          <Field
            label={mode === "due" ? "Estimated due date" : "Date of birth"}
          >
            <TextInput
              type="date"
              value={inputDate}
              onChange={(e) => setInputOverride(e.target.value)}
            />
          </Field>
        </div>
      </CalcCard>

      {result.status === "invalid_date" && (
        <div
          role="alert"
          className="rounded-xl border border-amber-500/40 bg-amber-500/10 p-4 text-sm text-brand-ink"
        >
          Enter a valid calendar date for{" "}
          {mode === "due" ? "the estimated due date" : "the date of birth"}.
        </div>
      )}

      {result.status === "ok" && (
        <CalcCard title="Results">
          <ResultCard
            label="Estimated conception date"
            value={formatCalendarDateIso(result.conceptionIso)}
            sub={`LMP ≈ ${formatCalendarDateIso(result.lmpIso)}`}
          />

          <div
            className={
              "mt-4 grid gap-3 " +
              (showProgress ? "sm:grid-cols-3" : "sm:grid-cols-2")
            }
          >
            <div className="rounded-lg border border-brand bg-brand-canvas p-3">
              <div className="text-xs font-medium text-brand-muted">
                Estimated LMP
              </div>
              <div className="mt-1 text-sm font-semibold text-brand-ink">
                {formatCalendarDateIso(result.lmpIso)}
              </div>
              <div className="mt-0.5 text-xs text-brand-muted">
                Conception − 14 days
              </div>
            </div>
            <div className="rounded-lg border border-brand bg-brand-canvas p-3">
              <div className="text-xs font-medium text-brand-muted">
                Fertile window
              </div>
              <div className="mt-1 text-sm font-semibold text-brand-ink">
                {formatCalendarDateIso(result.fertileStartIso)} –{" "}
                {formatCalendarDateIso(result.fertileEndIso)}
              </div>
              <div className="mt-0.5 text-xs text-brand-muted">
                5 preceding days plus the estimated date
              </div>
            </div>
            {showProgress && (
              <div className="rounded-lg border border-brand bg-brand-canvas p-3">
                <div className="text-xs font-medium text-brand-muted">
                  Current gestational age
                </div>
                <div className="mt-1 text-sm font-semibold text-brand-ink tabular-nums">
                  {result.gestWeeks}w {result.gestDayOfWeek}d
                </div>
                <div className="mt-0.5 text-xs text-brand-muted">
                  Day {result.gestDays} of 280
                </div>
              </div>
            )}
          </div>

          {/* Progress bar — only applicable when estimating a current pregnancy from a due date */}
          {showProgress && (
            <div className="mt-5">
              <div className="mb-2 flex items-baseline justify-between">
                <div className="text-xs font-medium text-brand-muted">
                  Pregnancy progress
                </div>
                <div className="text-xs text-brand-muted tabular-nums">
                  {fmtNum(result.progressPct, 1)}%
                </div>
              </div>
              <div className="relative h-3 w-full overflow-hidden rounded-full bg-muted/60">
                <div
                  className="h-full bg-brand-accent-gradient"
                  style={{ width: `${result.progressPct}%` }}
                />
              </div>
            </div>
          )}

          {/* Timeline */}
          <div className="mt-6">
            <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-brand-muted">
              Timeline
            </div>
            <div className="overflow-x-auto rounded-lg border border-brand">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-muted/50 text-left text-brand-muted">
                    <th className="px-3 py-2 font-medium">Event</th>
                    <th className="px-3 py-2 text-right font-medium">Date</th>
                    <th className="px-3 py-2 text-right font-medium">
                      Days from conception
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border text-brand-ink">
                  <tr>
                    <td className="px-3 py-2 font-medium">
                      Last menstrual period
                    </td>
                    <td className="px-3 py-2 text-right tabular-nums">
                      {formatCalendarDateIso(result.lmpIso)}
                    </td>
                    <td className="px-3 py-2 text-right text-brand-muted tabular-nums">
                      −14
                    </td>
                  </tr>
                  <tr>
                    <td className="px-3 py-2 font-medium">
                      Fertile window starts
                    </td>
                    <td className="px-3 py-2 text-right tabular-nums">
                      {formatCalendarDateIso(result.fertileStartIso)}
                    </td>
                    <td className="px-3 py-2 text-right text-brand-muted tabular-nums">
                      −5
                    </td>
                  </tr>
                  <tr>
                    <td className="px-3 py-2 font-medium">
                      Conception (estimate)
                    </td>
                    <td className="px-3 py-2 text-right tabular-nums font-semibold">
                      {formatCalendarDateIso(result.conceptionIso)}
                    </td>
                    <td className="px-3 py-2 text-right text-brand-muted tabular-nums">
                      0
                    </td>
                  </tr>
                  <tr>
                    <td className="px-3 py-2 font-medium">
                      Illustrative range (±2 days)
                    </td>
                    <td className="px-3 py-2 text-right tabular-nums">
                      {formatCalendarDateIso(result.ovulationStartIso)} –{" "}
                      {formatCalendarDateIso(result.ovulationEndIso)}
                    </td>
                    <td className="px-3 py-2 text-right text-brand-muted tabular-nums">
                      −2 to +2
                    </td>
                  </tr>
                  <tr>
                    <td className="px-3 py-2 font-medium">
                      {mode === "birth" ? "Date of birth" : "Estimated due date"}
                    </td>
                    <td className="px-3 py-2 text-right tabular-nums font-semibold">
                      {formatCalendarDateIso(result.inputIso)}
                    </td>
                    <td className="px-3 py-2 text-right text-brand-muted tabular-nums">
                      +266
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-5 rounded-lg border border-brand bg-brand-canvas p-3 text-xs leading-relaxed text-brand-muted">
            This estimate uses <strong>{mode === "birth" ? "birth date − 266 days" : "due date − 266 days"}</strong>.
            {mode === "birth" && " Early or late delivery can shift this estimate by weeks."}
            {" "}Estimates are approximate. The six-day window ends on the calculated date.
            The ±2 days illustrate a shift in timing and do not measure the probability of ovulation.
            These dates cannot establish paternity or guide contraception.
          </div>
        </CalcCard>
      )}

      <ResultActions summaryText={summaryText} disabled={!isOk} />

      <ExpandableSection
        title="Compare scenarios"
        subtitle="See how different inputs affect your result"
        badge="A/B"
      >
        <p className="text-sm text-brand-muted">
          Enter different values above to compare scenarios. Results update
          automatically.
        </p>
      </ExpandableSection>

      <LocalHistory calculatorId="pregnancy-conception" />
    </div>
  );
}
