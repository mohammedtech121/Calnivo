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
  computeDueDateMetrics,
  formatCalendarDateIso,
} from "@/components/calculator/health/pregnancy-date";

export default function DueDateCalculator() {
  const todayIso = useToday();
  const [lmpInput, setLmpInput] = useState<string | null>(null);
  const [cycleLen, setCycleLen] = useState("28");

  const defaultLmp = todayIso ? addCalendarDaysIso(todayIso, -70) ?? "" : "";
  const lmpStr = lmpInput !== null ? lmpInput : defaultLmp;

  const result = computeDueDateMetrics(lmpStr, cycleLen, todayIso);
  const isOk = result.status === "ok";

  const countdownSub =
    result.status !== "ok"
      ? ""
      : result.dueStatus === "due_today"
        ? "Due today · 0 days remaining"
        : result.dueStatus === "upcoming"
          ? `${result.weeksRemaining}w ${result.daysRemainder}d remaining`
          : `${result.weeksRemaining}w ${result.daysRemainder}d past due`;

  const absDays = result.status === "ok" ? Math.abs(result.daysRemaining) : 0;
  const daysUnit = absDays === 1 ? "day" : "days";

  const summaryText =
    result.status === "ok"
      ? `Estimated due date: ${formatCalendarDateIso(result.eddIso)} (Day ${result.gestDays} of ${result.totalDays}, ${fmtNum(result.progressPct, 1)}%)`
      : "Calnivo due date calculation";

  return (
    <div className="space-y-6">
      <CalcCard title="Your details">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="First day of last menstrual period (LMP)">
            <TextInput
              type="date"
              value={lmpStr}
              onChange={(e) => setLmpInput(e.target.value)}
            />
          </Field>
          <Field
            label="Average cycle length (days)"
            hint="Adjusts due date for non-28-day cycles"
          >
            <TextInput
              type="number"
              min={20}
              max={45}
              value={cycleLen}
              onChange={(e) => setCycleLen(e.target.value)}
            />
          </Field>
        </div>
      </CalcCard>

      {result.status === "future_lmp" && (
        <div
          role="alert"
          className="rounded-xl border border-amber-500/40 bg-amber-500/10 p-4 text-sm text-brand-ink"
        >
          <p className="font-semibold">
            Last menstrual period date is in the future
          </p>
          <p className="mt-1 text-brand-muted">
            The entered LMP ({formatCalendarDateIso(result.lmpIso)}) is{" "}
            {fmtNum(result.daysUntilLmp, 0)}{" "}
            {result.daysUntilLmp === 1 ? "day" : "days"} after today (
            {formatCalendarDateIso(result.todayIso)}). Gestational age and
            progress cannot be calculated until the LMP date has passed.
          </p>
        </div>
      )}

      {result.status === "invalid_lmp" && (
        <div
          role="alert"
          className="rounded-xl border border-amber-500/40 bg-amber-500/10 p-4 text-sm text-brand-ink"
        >
          Enter a valid calendar date for the first day of your last menstrual
          period.
        </div>
      )}

      {result.status === "invalid_cycle" && (
        <div
          role="alert"
          className="rounded-xl border border-amber-500/40 bg-amber-500/10 p-4 text-sm text-brand-ink"
        >
          Enter a positive cycle length in days to calculate an estimated due
          date.
        </div>
      )}

      {result.status === "ok" && (
        <CalcCard title="Results">
          <ResultCard
            label="Estimated due date"
            value={formatCalendarDateIso(result.eddIso)}
            sub={countdownSub}
          />

          {/* Big countdown */}
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            <div className="rounded-lg border border-brand bg-brand-canvas p-3">
              <div className="text-xs font-medium text-brand-muted">
                {result.dueStatus === "past_due"
                  ? "Days past due"
                  : "Days until due"}
              </div>
              <div className="mt-1 text-2xl font-bold text-brand-accent-deep tabular-nums">
                {fmtNum(absDays, 0)}
              </div>
              <div className="mt-0.5 text-xs text-brand-muted">
                {result.dueStatus === "due_today"
                  ? "due today"
                  : result.dueStatus === "upcoming"
                    ? `${daysUnit} remaining`
                    : `${daysUnit} past due`}
              </div>
            </div>
            <div className="rounded-lg border border-brand bg-brand-canvas p-3">
              <div className="text-xs font-medium text-brand-muted">
                Gestational age
              </div>
              <div className="mt-1 text-2xl font-bold text-brand-ink tabular-nums">
                {result.gestWeeks}
                <span className="text-base font-semibold">w</span>{" "}
                {result.gestDayOfWeek}
                <span className="text-base font-semibold">d</span>
              </div>
              <div className="mt-0.5 text-xs text-brand-muted">
                Day {result.gestDays} of {result.totalDays}
              </div>
            </div>
            <div className="rounded-lg border border-brand bg-brand-canvas p-3">
              <div className="text-xs font-medium text-brand-muted">
                Current trimester
              </div>
              <div className="mt-1 text-lg font-bold text-brand-ink">
                {result.trimester === 1
                  ? "First trimester"
                  : result.trimester === 2
                    ? "Second trimester"
                    : "Third trimester"}
              </div>
              <div className="mt-0.5 text-xs text-brand-muted">
                {result.trimester === 1
                  ? "Weeks 1–13"
                  : result.trimester === 2
                    ? "Weeks 14–27"
                    : `Weeks 28–${result.totalWeeksLabel}`}
              </div>
            </div>
          </div>

          {/* Progress bar */}
          <div className="mt-6">
            <div className="mb-2 flex items-baseline justify-between gap-2">
              <div className="text-xs font-medium text-brand-muted">
                Progress to estimated due date ({result.totalDays} days)
              </div>
              <div className="text-xs text-brand-muted tabular-nums">
                {fmtNum(result.progressPct, 1)}% · {result.gestWeeks}w{" "}
                {result.gestDayOfWeek}d elapsed
              </div>
            </div>
            <div className="relative h-4 w-full overflow-hidden rounded-full bg-muted/60">
              <div
                className="h-full bg-brand-accent-gradient"
                style={{ width: `${result.progressPct}%` }}
              />
              {/* Trimester tick marks */}
              <div className="absolute inset-0 flex">
                <div className="flex w-full">
                  <div
                    className="relative"
                    style={{ width: `${result.t1EndPct}%` }}
                  >
                    <span className="absolute -top-1 right-0 h-6 w-px bg-brand-border" />
                  </div>
                  <div
                    className="relative"
                    style={{ width: `${result.t2SpanPct}%` }}
                  >
                    <span className="absolute -top-1 right-0 h-6 w-px bg-brand-border" />
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-2 flex flex-wrap justify-between gap-2 text-xs text-brand-muted">
              <span>LMP · Week 0</span>
              <span>
                T1 end · {formatCalendarDateIso(result.trimester1EndIso)}
              </span>
              <span>
                T2 end · {formatCalendarDateIso(result.trimester2EndIso)}
              </span>
              <span>EDD · {formatCalendarDateIso(result.eddIso)}</span>
            </div>
          </div>

          {/* Trimester table */}
          <div className="mt-6">
            <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-brand-muted">
              Trimester schedule
            </div>
            <div className="overflow-x-auto rounded-lg border border-brand">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-muted/50 text-left text-brand-muted">
                    <th className="px-3 py-2 font-medium">Trimester</th>
                    <th className="px-3 py-2 font-medium">Weeks</th>
                    <th className="px-3 py-2 text-right font-medium">Start</th>
                    <th className="px-3 py-2 text-right font-medium">End</th>
                    <th className="px-3 py-2 text-right font-medium">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border text-brand-ink">
                  <tr>
                    <td className="px-3 py-2 font-medium">First</td>
                    <td className="px-3 py-2 text-brand-muted">1 – 13</td>
                    <td className="px-3 py-2 text-right tabular-nums">
                      {formatCalendarDateIso(result.lmpIso)}
                    </td>
                    <td className="px-3 py-2 text-right tabular-nums">
                      {formatCalendarDateIso(result.trimester1EndIso)}
                    </td>
                    <td className="px-3 py-2 text-right text-xs">
                      {result.gestDays < 91 ? "In progress" : "Complete"}
                    </td>
                  </tr>
                  <tr>
                    <td className="px-3 py-2 font-medium">Second</td>
                    <td className="px-3 py-2 text-brand-muted">14 – 27</td>
                    <td className="px-3 py-2 text-right tabular-nums">
                      {formatCalendarDateIso(result.trimester2StartIso)}
                    </td>
                    <td className="px-3 py-2 text-right tabular-nums">
                      {formatCalendarDateIso(result.trimester2EndIso)}
                    </td>
                    <td className="px-3 py-2 text-right text-xs">
                      {result.gestDays < 91
                        ? "Upcoming"
                        : result.gestDays < 189
                          ? "In progress"
                          : "Complete"}
                    </td>
                  </tr>
                  <tr>
                    <td className="px-3 py-2 font-medium">Third</td>
                    <td className="px-3 py-2 text-brand-muted">
                      28 – {result.totalWeeksLabel}
                    </td>
                    <td className="px-3 py-2 text-right tabular-nums">
                      {formatCalendarDateIso(result.trimester3StartIso)}
                    </td>
                    <td className="px-3 py-2 text-right tabular-nums">
                      {formatCalendarDateIso(result.eddIso)}
                    </td>
                    <td className="px-3 py-2 text-right text-xs">
                      {result.gestDays < 189
                        ? "Upcoming"
                        : result.gestDays < result.totalDays
                          ? "In progress"
                          : "Complete"}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-5 rounded-lg border border-brand bg-brand-canvas p-3 text-xs leading-relaxed text-brand-muted">
            <strong className="text-brand-ink">Method:</strong> Naegele&apos;s
            rule — Estimated Due Date = LMP + 280 days (40 weeks), adjusted by
            (cycle length − 28) days for non-average cycles. Averages only;
            consult your provider for clinical dating via ultrasound.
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

      <LocalHistory calculatorId="due-date" />
    </div>
  );
}
