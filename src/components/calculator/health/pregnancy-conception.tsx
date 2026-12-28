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
              (mode === "due" ? "sm:grid-cols-3" : "sm:grid-cols-2")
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
                5 days before ovulation + ovulation day (6 days)
              </div>
            </div>
            {mode === "due" && (
              <div className="rounded-lg border border-brand bg-brand-canvas p-3">
                <div className="text-xs font-medium text-brand-muted">
                  Current gestational age
                </div>
                <div className="mt-1 text-sm font-semibold text-brand-ink tabular-nums">
                  {result.gestWeeks > 0
                    ? `${result.gestWeeks}w ${result.gestDayOfWeek}d`
                    : "Pre-conception"}
                </div>
                <div className="mt-0.5 text-xs text-brand-muted">
                  Day {result.gestDays} of 280
                </div>
              </div>
            )}
          </div>

          {/* Progress bar — only applicable when estimating a current pregnancy from a due date */}
          {mode === "due" && (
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
                      Ovulation window (most likely)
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
            Conception is back-calculated as{" "}
            <strong>due date − 266 days</strong> (38 weeks gestation from
            conception). The <strong>fertile window</strong> shown above is the
            five days before ovulation plus ovulation day — the six days
            pregnancy is possible, because sperm can survive up to five days
            inside the body and the egg survives about 24 hours after ovulation.
            The narrower <strong>ovulation window</strong> (±2 days around
            conception) is the most likely window for conception. Estimates are
            approximate; irregular cycles and cycle-length variation can shift
            the true date by several days.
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
