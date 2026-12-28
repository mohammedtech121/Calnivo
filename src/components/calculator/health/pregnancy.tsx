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

interface Milestone {
  label: string;
  week: number;
  day: number;
  desc: string;
}

const MILESTONES: Milestone[] = [
  { label: "First heartbeat", week: 6, day: 0, desc: "Embryonic heartbeat often detectable" },
  { label: "End of 1st trimester", week: 13, day: 0, desc: "Risk of miscarriage drops sharply" },
  { label: "Anatomy scan", week: 20, day: 0, desc: "Detailed ultrasound usually performed" },
  { label: "Viability", week: 24, day: 0, desc: "Survival possible with intensive care" },
  { label: "End of 2nd trimester", week: 27, day: 0, desc: "Third & final trimester begins" },
  { label: "Early term", week: 37, day: 0, desc: "Considered early-term delivery" },
  { label: "Full term", week: 39, day: 0, desc: "Ideal delivery window opens" },
  { label: "Estimated due date", week: 40, day: 0, desc: "40 weeks from LMP" },
];

export default function PregnancyCalculator() {
  // Default LMP: 8 weeks ago from client local today
  const todayIso = useToday();
  const [lmpInput, setLmpInput] = useState<string | null>(null);
  const [cycleLen, setCycleLen] = useState("28");

  const defaultLmp = todayIso ? addCalendarDaysIso(todayIso, -56) ?? "" : "";
  const lmpStr = lmpInput !== null ? lmpInput : defaultLmp;

  const result = computeDueDateMetrics(lmpStr, cycleLen, todayIso);
  const isOk = result.status === "ok";

  const absDays = result.status === "ok" ? Math.abs(result.daysRemaining) : 0;
  const daysUnit = absDays === 1 ? "day" : "days";

  const dueSub =
    result.status !== "ok"
      ? ""
      : result.dueStatus === "due_today"
        ? "Due today · 0 days remaining"
        : result.dueStatus === "upcoming"
          ? `${fmtNum(absDays, 0)} ${daysUnit} remaining`
          : `${fmtNum(absDays, 0)} ${daysUnit} past due`;

  const summaryText =
    result.status === "ok"
      ? `Estimated due date: ${formatCalendarDateIso(result.eddIso)} (Day ${result.gestDays} of ${result.totalDays}, ${fmtNum(result.progressPct, 1)}%)`
      : "Calnivo pregnancy calculation";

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
            hint="Adjusted EDD uses LMP + 280 + (cycle − 28)"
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
            sub={dueSub}
          />

          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            <div className="rounded-lg border border-brand bg-brand-canvas p-3">
              <div className="text-xs font-medium text-brand-muted">
                Gestational age
              </div>
              <div className="mt-1 text-sm font-semibold text-brand-ink tabular-nums">
                {result.gestWeeks}w {result.gestDayOfWeek}d
              </div>
              <div className="mt-0.5 text-xs text-brand-muted">
                Day {result.gestDays} of {result.totalDays}
              </div>
            </div>
            <div className="rounded-lg border border-brand bg-brand-canvas p-3">
              <div className="text-xs font-medium text-brand-muted">
                Current trimester
              </div>
              <div className="mt-1 text-sm font-semibold text-brand-ink">
                {result.trimester === 1
                  ? "1st trimester"
                  : result.trimester === 2
                    ? "2nd trimester"
                    : "3rd trimester"}
              </div>
              <div className="mt-0.5 text-xs text-brand-muted">
                {result.trimester === 1
                  ? "Weeks 1–13"
                  : result.trimester === 2
                    ? "Weeks 14–27"
                    : `Weeks 28–${result.totalWeeksLabel}`}
              </div>
            </div>
            <div className="rounded-lg border border-brand bg-brand-canvas p-3">
              <div className="text-xs font-medium text-brand-muted">
                Conception estimate
              </div>
              <div className="mt-1 text-sm font-semibold text-brand-ink">
                {formatCalendarDateIso(result.conceptionIso)}
              </div>
              <div className="mt-0.5 text-xs text-brand-muted">
                ≈ LMP + 14 days
              </div>
            </div>
          </div>

          {/* Pregnancy progress bar */}
          <div className="mt-5">
            <div className="mb-2 flex items-baseline justify-between gap-2">
              <div className="text-xs font-medium text-brand-muted">
                Progress to estimated due date ({result.totalDays} days)
              </div>
              <div className="text-xs text-brand-muted tabular-nums">
                {fmtNum(result.progressPct, 1)}% · {result.gestWeeks}w{" "}
                {result.gestDayOfWeek}d elapsed
              </div>
            </div>
            <div className="relative h-3 w-full overflow-hidden rounded-full bg-muted/60">
              <div
                className="h-full bg-brand-accent-gradient"
                style={{ width: `${result.progressPct}%` }}
              />
            </div>
            <div className="mt-1.5 flex justify-between text-xs text-brand-muted tabular-nums">
              <span>Week 0</span>
              <span>Week 13</span>
              <span>Week 27</span>
              <span>Week {result.totalWeeksLabel}</span>
            </div>
          </div>

          {/* Milestone table */}
          <div className="mt-6">
            <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-brand-muted">
              Key milestones
            </div>
            <div className="overflow-x-auto rounded-lg border border-brand">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-muted/50 text-left text-brand-muted">
                    <th className="px-3 py-2 font-medium">Milestone</th>
                    <th className="px-3 py-2 font-medium">Week</th>
                    <th className="px-3 py-2 text-right font-medium">Date</th>
                    <th className="px-3 py-2 text-right font-medium">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border text-brand-ink">
                  {MILESTONES.map((m) => {
                    const days = m.week * 7 + m.day + result.cycleAdj;
                    const dateIso = addCalendarDaysIso(result.lmpIso, days);
                    const isPast = result.gestDays >= days;
                    return (
                      <tr key={m.label}>
                        <td className="px-3 py-2">
                          <div className="font-medium">{m.label}</div>
                          <div className="text-xs text-brand-muted">
                            {m.desc}
                          </div>
                        </td>
                        <td className="px-3 py-2 text-brand-muted tabular-nums">
                          {m.week}w{m.day}d
                        </td>
                        <td className="px-3 py-2 text-right tabular-nums">
                          {formatCalendarDateIso(dateIso)}
                        </td>
                        <td className="px-3 py-2 text-right">
                          <span
                            className={
                              "inline-block rounded-full px-2 py-0.5 text-xs font-medium " +
                              (isPast
                                ? "bg-accent/60 text-brand-accent-deep"
                                : "bg-muted/60 text-brand-muted")
                            }
                          >
                            {isPast ? "Reached" : "Upcoming"}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-5 rounded-lg border border-brand bg-brand-canvas p-3 text-xs leading-relaxed text-brand-muted">
            Estimated due date is calculated using Naegele&apos;s rule
            (LMP + 280 days), adjusted for cycle length. Only about 5% of babies
            are born on their due date — most arrive within two weeks of it.
            Always consult your healthcare provider for clinical dating.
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

      <LocalHistory calculatorId="pregnancy" />
    </div>
  );
}
