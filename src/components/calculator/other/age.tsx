"use client";

import { useEffect, useMemo, useState } from "react";
import {
  format,
  isValid,
  addDays as fnsAddDays,
} from "date-fns";
import {
  CalcCard,
  CalcButton,
  Field,
  ResultCard,
  TextInput,
} from "@/components/calculator/CalculatorShell";
import { fmtNum } from "@/lib/format";
import { ResultActions } from "@/components/calculator/ResultActions";
import { ExplainResult } from "@/components/calculator/ExplainResult";
import { ExpandableSection } from "@/components/calculator/ExpandableSection";
import { LocalHistory } from "@/components/calculator/LocalHistory";

const DOW = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

export function parseRetirementAgeInput(raw: string): {
  value: number | null;
  error: string | null;
} {
  const trimmed = raw.trim();
  if (!trimmed) {
    return {
      value: null,
      error: "Enter a positive whole number of years (for example, 65).",
    };
  }
  if (!/^\d+$/.test(trimmed)) {
    return {
      value: null,
      error: "Enter a positive whole number of years only (decimals are not supported).",
    };
  }
  const n = Number(trimmed);
  if (!Number.isSafeInteger(n) || n < 1) {
    return {
      value: null,
      error: "Enter a positive whole number of years (1 or greater).",
    };
  }
  return { value: n, error: null };
}

export function computeRetirementDate(
  birthDate: Date,
  targetAgeYears: number,
): Date | null {
  if (!isValid(birthDate) || !Number.isSafeInteger(targetAgeYears) || targetAgeYears < 1) {
    return null;
  }
  // Use setFullYear so years 0001-0099 are not shifted to 1901-1999.
  // Non-leap Feb 29 overflows to March 1, matching the site-wide rule.
  const result = new Date(0);
  result.setFullYear(
    birthDate.getFullYear() + targetAgeYears,
    birthDate.getMonth(),
    birthDate.getDate(),
  );
  result.setHours(0, 0, 0, 0);
  return result;
}

export type CalendarDateParts = {
  year: number;
  month: number; // 1-12
  day: number; // 1-31
};

export function parseCalendarDateParts(raw: string): CalendarDateParts | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(raw.trim());
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (month < 1 || month > 12 || day < 1) return null;
  const maxDay = daysInMonthUtc(year, month);
  if (day > maxDay) return null;
  return { year, month, day };
}

function daysInMonthUtc(year: number, month: number): number {
  const d = new Date(0);
  // Day 0 of next month resolves to the last day of `month`, preserving years 0001-0099.
  d.setUTCFullYear(year, month, 0);
  return d.getUTCDate();
}

function toUtcMs(parts: CalendarDateParts): number {
  const d = new Date(0);
  // Avoid Date.UTC() mapping years 0-99 to 1900-1999.
  d.setUTCFullYear(parts.year, parts.month - 1, parts.day);
  return d.getTime();
}

function birthdayInYear(
  birthParts: CalendarDateParts,
  targetYear: number,
): CalendarDateParts {
  const maxDay = daysInMonthUtc(targetYear, birthParts.month);
  // Feb 29 birthday rolls over to March 1 in non-leap years.
  if (birthParts.month === 2 && birthParts.day === 29 && maxDay === 28) {
    return { year: targetYear, month: 3, day: 1 };
  }
  return { year: targetYear, month: birthParts.month, day: birthParts.day };
}

export function addCalendarMonthsClamped(
  parts: CalendarDateParts,
  monthsToAdd: number,
): CalendarDateParts {
  const total = parts.year * 12 + (parts.month - 1) + monthsToAdd;
  const year = Math.floor(total / 12);
  const month = (((total % 12) + 12) % 12) + 1;
  const maxDay = daysInMonthUtc(year, month);
  // On whole-year anniversaries of a Feb 29 birth date, roll non-leap years to March 1
  // so age, next birthday, and retirement date all share one convention.
  if (
    parts.month === 2 &&
    parts.day === 29 &&
    monthsToAdd % 12 === 0 &&
    month === 2 &&
    maxDay === 28
  ) {
    return { year, month: 3, day: 1 };
  }
  return { year, month, day: Math.min(parts.day, maxDay) };
}

export function computeNextBirthday(
  birthRaw: string,
  referenceDateRaw: string,
): {
  nextBdayIso: string;
  nextBday: string;
  bdayDow: string;
  daysToBday: number;
  bornDow: string;
} | null {
  const birthParts = parseCalendarDateParts(birthRaw);
  const refParts = parseCalendarDateParts(referenceDateRaw);
  if (!birthParts || !refParts) return null;

  const refMs = toUtcMs(refParts);
  let nextParts = birthdayInYear(birthParts, refParts.year);
  if (toUtcMs(nextParts) <= refMs) {
    nextParts = birthdayInYear(birthParts, refParts.year + 1);
  }

  const MS_PER_DAY = 86_400_000;
  const MONTHS = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
  ];
  const bornDow = DOW[new Date(toUtcMs(birthParts)).getUTCDay()];
  const bdayDow = DOW[new Date(toUtcMs(nextParts)).getUTCDay()];
  const daysToBday = Math.round((toUtcMs(nextParts) - refMs) / MS_PER_DAY);

  return {
    nextBdayIso: formatPartsIso(nextParts),
    nextBday: `${MONTHS[nextParts.month - 1]} ${nextParts.day}, ${nextParts.year}`,
    bdayDow,
    daysToBday,
    bornDow,
  };
}

export function computeCalendarAge(birthRaw: string, ageAtRaw: string):
  | {
      years: number;
      months: number;
      days: number;
      totalMonths: number;
      totalDays: number;
      totalWeeks: number;
      totalHours: number;
      totalMinutes: number;
    }
  | { error: string }
  | null {
  const start = parseCalendarDateParts(birthRaw);
  const end = parseCalendarDateParts(ageAtRaw);
  if (!start || !end) return null;

  const startMs = toUtcMs(start);
  const endMs = toUtcMs(end);
  if (endMs < startMs) {
    return { error: "Age-at date must be on or after birth date." };
  }

  let totalMonths = (end.year - start.year) * 12 + (end.month - start.month);
  let anchor = addCalendarMonthsClamped(start, totalMonths);
  if (toUtcMs(anchor) > endMs) {
    totalMonths -= 1;
    anchor = addCalendarMonthsClamped(start, totalMonths);
  }

  const MS_PER_DAY = 86_400_000;
  const days = Math.round((endMs - toUtcMs(anchor)) / MS_PER_DAY);
  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;
  const totalDays = Math.round((endMs - startMs) / MS_PER_DAY);
  const totalWeeks = Math.floor(totalDays / 7);
  const totalHours = totalDays * 24;
  const totalMinutes = totalHours * 60;

  return {
    years,
    months,
    days,
    totalMonths,
    totalDays,
    totalWeeks,
    totalHours,
    totalMinutes,
  };
}

function formatPartsIso(parts: CalendarDateParts): string {
  return `${String(parts.year).padStart(4, "0")}-${String(parts.month).padStart(2, "0")}-${String(parts.day).padStart(2, "0")}`;
}

export function computeRetirementCountdown(
  birthRaw: string,
  targetAgeYears: number,
  referenceDateRaw: string,
): {
  retireDateIso: string;
  retireDate: string;
  retireDow: string;
  rYears: number;
  rMonths: number;
  rDays: number;
  totalDaysRemaining: number;
  alreadyReached: boolean;
  isLeapDayDob: boolean;
} | null {
  const birthParts = parseCalendarDateParts(birthRaw);
  const refParts = parseCalendarDateParts(referenceDateRaw);
  if (
    !birthParts ||
    !refParts ||
    !Number.isSafeInteger(targetAgeYears) ||
    targetAgeYears < 1
  ) {
    return null;
  }

  const targetYear = birthParts.year + targetAgeYears;
  const isLeapDayDob = birthParts.month === 2 && birthParts.day === 29;
  const retireParts = birthdayInYear(birthParts, targetYear);

  const retireDateIso = formatPartsIso(retireParts);
  const retireUtc = new Date(toUtcMs(retireParts));
  const retireDow = DOW[retireUtc.getUTCDay()];
  const MONTHS = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
  ];
  const retireDate = `${MONTHS[retireParts.month - 1]} ${retireParts.day}, ${retireParts.year}`;

  const MS_PER_DAY = 86_400_000;
  const totalDaysRemaining = Math.round(
    (toUtcMs(retireParts) - toUtcMs(refParts)) / MS_PER_DAY,
  );
  const alreadyReached = totalDaysRemaining <= 0;

  let rYears = 0;
  let rMonths = 0;
  let rDays = 0;
  if (!alreadyReached) {
    const remaining = computeCalendarAge(referenceDateRaw, retireDateIso);
    if (!remaining || "error" in remaining) return null;
    rYears = remaining.years;
    rMonths = remaining.months;
    rDays = remaining.days;
  }

  return {
    retireDateIso,
    retireDate,
    retireDow,
    rYears,
    rMonths,
    rDays,
    totalDaysRemaining,
    alreadyReached,
    isLeapDayDob,
  };
}

function todayStr(): string {
  return format(new Date(), "yyyy-MM-dd");
}

export default function AgeCalculator() {
  const [tab, setTab] = useState<"age" | "retirement">("age");
  const [birth, setBirth] = useState<string>("2000-01-01");
  // Start empty to avoid SSR/hydration mismatch; set the visitor's local
  // current date only after mount in the browser.
  const [ageAt, setAgeAt] = useState<string>("");
  // Retirement mode state
  const [retirementAge, setRetirementAge] = useState<string>("65");

  useEffect(() => {
    // Set the visitor's local current date after mount to avoid SSR/hydration
    // mismatch. This is the canonical pattern for client-only initial state.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setAgeAt(todayStr());
  }, []);

  const result = useMemo(() => {
    if (!birth || !ageAt) return null;
    const age = computeCalendarAge(birth, ageAt);
    if (!age) return null;
    if ("error" in age) return age;

    const next = computeNextBirthday(birth, ageAt);
    if (!next) return null;

    return {
      ...age,
      bornDow: next.bornDow,
      daysToBday: next.daysToBday,
      bdayDow: next.bdayDow,
      nextBday: next.nextBday,
    };
  }, [birth, ageAt]);

  // ── Retirement date computation ──
  const retirementAgeValidation = useMemo(
    () => parseRetirementAgeInput(retirementAge),
    [retirementAge],
  );

  const retireResult = useMemo(() => {
    if (!birth || !ageAt) return null;
    const targetAge = retirementAgeValidation.value;
    if (targetAge === null) return null;
    return computeRetirementCountdown(birth, targetAge, ageAt);
  }, [birth, retirementAgeValidation.value, ageAt]);

  return (
    <div className="space-y-6">
      {/* Tab toggle */}
      <div className="flex gap-1 rounded-lg border border-brand bg-brand-canvas p-1">
        <button
          type="button"
          onClick={() => setTab("age")}
          className={
            "flex-1 rounded-md px-3 py-1.5 text-sm font-medium transition-colors " +
            (tab === "age"
              ? "bg-brand-accent-gradient text-white shadow-accent"
              : "text-brand-muted hover:text-brand-ink")
          }
        >
          Age Calculator
        </button>
        <button
          type="button"
          onClick={() => setTab("retirement")}
          className={
            "flex-1 rounded-md px-3 py-1.5 text-sm font-medium transition-colors " +
            (tab === "retirement"
              ? "bg-brand-accent-gradient text-white shadow-accent"
              : "text-brand-muted hover:text-brand-ink")
          }
        >
          Retirement Age Calculator
        </button>
      </div>

      {tab === "age" && (
        <>
      <CalcCard title="Inputs">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Birth Date">
            <TextInput
              type="date"
              value={birth}
              onChange={(e) => setBirth(e.target.value)}
            />
          </Field>
          <Field label="Age at Date">
            <TextInput
              type="date"
              value={ageAt}
              onChange={(e) => setAgeAt(e.target.value)}
            />
          </Field>
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          <CalcButton
            variant="secondary"
            onClick={() => setAgeAt(todayStr())}
            className="px-3 py-1.5 text-xs"
          >
            Use today
          </CalcButton>
        </div>
      </CalcCard>

      {!result ? (
        <CalcCard title="Results">
          <p className="text-sm text-brand-muted">Enter valid dates to see results.</p>
        </CalcCard>
      ) : "error" in result ? (
        <CalcCard title="Results">
          <p className="text-sm text-red-600">{result.error}</p>
        </CalcCard>
      ) : (
        <div className="space-y-6">
          <div className="grid grid-cols-3 gap-3 sm:gap-4">
            <ResultCard label="Years" value={String(result.years)} />
            <ResultCard label="Months" value={String(result.months)} />
            <ResultCard label="Days" value={String(result.days)} />
          </div>

          <CalcCard title="Totals">
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              <Stat label="Total months" value={fmtNum(result.totalMonths, 0)} />
              <Stat label="Total weeks" value={fmtNum(result.totalWeeks, 0)} />
              <Stat label="Total days" value={fmtNum(result.totalDays, 0)} />
              <Stat label="Total hours" value={fmtNum(result.totalHours, 0)} />
              <Stat label="Total minutes" value={fmtNum(result.totalMinutes, 0)} />
              <Stat label="Born on" value={result.bornDow} />
            </div>
          </CalcCard>

          <CalcCard title="Next Birthday">
            <div className="grid gap-3 sm:grid-cols-3">
              <ResultCard
                label="Days to next birthday"
                value={String(result.daysToBday)}
                sub={`${result.nextBday} · ${result.bdayDow}`}
              />
              <Stat
                label="Next birthday"
                value={result.nextBday}
                hint={result.bdayDow}
              />
              <Stat
                label="Day of week"
                value={result.bdayDow}
                hint={result.bornDow === result.bdayDow ? "Same as birth day" : ""}
              />
            </div>
          </CalcCard>
        </div>
      )}

      <ResultActions summaryText="Calnivo calculation result" disabled={false} />

      <ExpandableSection
        title="Compare scenarios"
        subtitle="See how different inputs affect your result"
        badge="A/B"
      >
        <p className="text-sm text-brand-muted">Enter different values above to compare scenarios. Results update automatically.</p>
      </ExpandableSection>
        </>
      )}

      {tab === "retirement" && (
        <>
          <CalcCard title="Retirement Date Inputs">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Date of Birth">
                <TextInput
                  type="date"
                  value={birth}
                  onChange={(e) => setBirth(e.target.value)}
                />
              </Field>
              <Field label="Target Retirement Age" hint="Whole years only (e.g. 65)">
                <TextInput
                  type="number"
                  inputMode="numeric"
                  min={1}
                  step={1}
                  value={retirementAge}
                  onChange={(e) => setRetirementAge(e.target.value)}
                  placeholder="65"
                  aria-invalid={Boolean(retirementAgeValidation.error)}
                  aria-describedby={retirementAgeValidation.error ? "retirement-age-error" : undefined}
                  className="tabular-nums"
                />
                {retirementAgeValidation.error && (
                  <p
                    id="retirement-age-error"
                    role="alert"
                    className="mt-1.5 text-xs font-medium text-red-600"
                  >
                    {retirementAgeValidation.error}
                  </p>
                )}
              </Field>
            </div>
            <p className="mt-3 text-xs text-brand-muted">
              This calculator estimates the date you reach a chosen age. It does not
              determine pension or Social Security eligibility, which depends on your
              country, birth year, and contribution record. Consult your pension provider
              for official eligibility dates.
            </p>
          </CalcCard>

          {retireResult && (
            <CalcCard title="Retirement Date">
              <ResultCard
                label="Estimated retirement date"
                value={retireResult.retireDate}
                sub={retireResult.alreadyReached
                  ? "This age has already been reached"
                  : retireResult.isLeapDayDob
                    ? `${retireResult.retireDow} (Feb 29 rolls to Mar 1 in non-leap years)`
                    : `${retireResult.retireDow}`}
              />
              {!retireResult.alreadyReached ? (
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-lg border border-brand bg-brand-canvas p-3">
                    <div className="text-xs font-medium text-brand-muted">Time remaining</div>
                    <div className="mt-1 text-sm font-semibold text-brand-ink tabular-nums">
                      {retireResult.rYears}y {retireResult.rMonths}m {retireResult.rDays}d
                    </div>
                  </div>
                  <div className="rounded-lg border border-brand bg-brand-canvas p-3">
                    <div className="text-xs font-medium text-brand-muted">Total days remaining</div>
                    <div className="mt-1 text-sm font-semibold text-brand-ink tabular-nums">
                      {fmtNum(retireResult.totalDaysRemaining, 0)}
                    </div>
                  </div>
                </div>
              ) : (
                <p className="mt-3 text-xs text-emerald-600">
                  You have already reached this age. Choose a higher target age for a future date.
                </p>
              )}
              <p className="mt-3 text-xs text-brand-muted">
                Retirement date = Date of Birth + target age in calendar years.
                For a February 29 birthday, the calculator uses March 1 in a non-leap target year.
              </p>
            </CalcCard>
          )}

          <ResultActions summaryText="Calnivo calculation result" disabled={!retireResult} />
        </>
      )}

      <LocalHistory calculatorId="age" />
    </div>
  );
}

function Stat({
  label,
  value,
  hint,
}: {
  label: string;
  value: string;
  hint?: string;
}) {
  return (
    <div className="rounded-lg border border-brand bg-white p-3">
      <div className="text-xs font-medium text-brand-muted">{label}</div>
      <div className="mt-1 text-lg font-semibold text-brand-ink tabular-nums">
        {value}
      </div>
      {hint && <div className="mt-0.5 text-xs text-brand-muted">{hint}</div>}
    </div>
  );
}
