import { clamp, fmtNum, parseNum } from "@/lib/format";

const MS_PER_DAY = 86_400_000;
const SHORT_MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
] as const;

export interface IsoDateParts {
  year: number;
  month: number;
  day: number;
}

export function parseIsoDateParts(raw: string): IsoDateParts | null {
  if (typeof raw !== "string") return null;
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(raw.trim());
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (year < 1 || month < 1 || month > 12 || day < 1 || day > 31) return null;

  const d = new Date(0);
  d.setUTCFullYear(year, month - 1, day);
  if (
    d.getUTCFullYear() !== year ||
    d.getUTCMonth() !== month - 1 ||
    d.getUTCDate() !== day
  ) {
    return null;
  }
  return { year, month, day };
}

export function toUtcEpochDay(iso: string): number | null {
  const parts = parseIsoDateParts(iso);
  if (!parts) return null;
  const d = new Date(0);
  d.setUTCFullYear(parts.year, parts.month - 1, parts.day);
  return Math.round(d.getTime() / MS_PER_DAY);
}

export function addCalendarDaysIso(iso: string, offsetDays: number): string | null {
  const parts = parseIsoDateParts(iso);
  if (!parts || !Number.isInteger(offsetDays)) return null;
  const d = new Date(0);
  d.setUTCFullYear(parts.year, parts.month - 1, parts.day + offsetDays);
  const year = String(d.getUTCFullYear()).padStart(4, "0");
  const month = String(d.getUTCMonth() + 1).padStart(2, "0");
  const day = String(d.getUTCDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function diffCalendarDaysIso(laterIso: string, earlierIso: string): number | null {
  const later = toUtcEpochDay(laterIso);
  const earlier = toUtcEpochDay(earlierIso);
  if (later === null || earlier === null) return null;
  return later - earlier;
}

export function formatCalendarDateIso(iso: string | null): string {
  if (!iso) return "—";
  const parts = parseIsoDateParts(iso);
  if (!parts) return "—";
  return `${SHORT_MONTHS[parts.month - 1]} ${parts.day}, ${parts.year}`;
}

export function formatWeeksSpan(totalDays: number): string {
  const weeks = totalDays / 7;
  return totalDays % 7 === 0 ? String(weeks) : fmtNum(weeks, 1);
}

export type DueDateResult =
  | { status: "hydrating" }
  | { status: "blank" }
  | { status: "invalid_lmp" }
  | { status: "invalid_cycle" }
  | {
      status: "future_lmp";
      lmpIso: string;
      todayIso: string;
      eddIso: string;
      daysUntilLmp: number;
    }
  | {
      status: "ok";
      lmpIso: string;
      todayIso: string;
      cycleAdj: number;
      totalDays: number;
      totalWeeksLabel: string;
      eddIso: string;
      conceptionIso: string;
      gestDays: number;
      gestWeeks: number;
      gestDayOfWeek: number;
      daysRemaining: number;
      weeksRemaining: number;
      daysRemainder: number;
      dueStatus: "upcoming" | "due_today" | "past_due";
      progressPct: number;
      trimester: 1 | 2 | 3;
      trimester1EndIso: string;
      trimester2StartIso: string;
      trimester2EndIso: string;
      trimester3StartIso: string;
      t1EndPct: number;
      t2SpanPct: number;
    };

export function computeDueDateMetrics(
  lmpIso: string,
  cycleRaw: string,
  todayIso: string,
): DueDateResult {
  if (!todayIso || !parseIsoDateParts(todayIso)) {
    return { status: "hydrating" };
  }
  const trimmedLmp = lmpIso.trim();
  if (!trimmedLmp) {
    return { status: "blank" };
  }
  if (!parseIsoDateParts(trimmedLmp)) {
    return { status: "invalid_lmp" };
  }
  const trimmedCycle = cycleRaw.trim();
  if (!trimmedCycle) {
    return { status: "invalid_cycle" };
  }
  const cycle = parseNum(trimmedCycle);
  if (!Number.isFinite(cycle) || cycle <= 0) {
    return { status: "invalid_cycle" };
  }
  const cycleAdj = Math.trunc(cycle - 28);
  const totalDays = 280 + cycleAdj;
  if (totalDays <= 0) {
    return { status: "invalid_cycle" };
  }

  const eddIso = addCalendarDaysIso(trimmedLmp, totalDays);
  const gestDays = diffCalendarDaysIso(todayIso, trimmedLmp);
  if (!eddIso || gestDays === null) {
    return { status: "invalid_lmp" };
  }

  if (gestDays < 0) {
    return {
      status: "future_lmp",
      lmpIso: trimmedLmp,
      todayIso,
      eddIso,
      daysUntilLmp: -gestDays,
    };
  }

  const daysRemaining = diffCalendarDaysIso(eddIso, todayIso)!;
  const gestWeeks = Math.floor(gestDays / 7);
  const gestDayOfWeek = gestDays % 7;
  const weeksRemaining = Math.floor(Math.abs(daysRemaining) / 7);
  const daysRemainder = Math.abs(daysRemaining) % 7;
  const progressPct = clamp((gestDays / totalDays) * 100, 0, 100);
  const trimester: 1 | 2 | 3 = gestDays < 91 ? 1 : gestDays < 189 ? 2 : 3;
  const dueStatus =
    daysRemaining > 0
      ? "upcoming"
      : daysRemaining === 0
        ? "due_today"
        : "past_due";

  const t1EndPct = clamp((91 / totalDays) * 100, 0, 100);
  const t2SpanPct = clamp(((189 - 91) / totalDays) * 100, 0, 100 - t1EndPct);

  return {
    status: "ok",
    lmpIso: trimmedLmp,
    todayIso,
    cycleAdj,
    totalDays,
    totalWeeksLabel: formatWeeksSpan(totalDays),
    eddIso,
    conceptionIso: addCalendarDaysIso(trimmedLmp, 14)!,
    gestDays,
    gestWeeks,
    gestDayOfWeek,
    daysRemaining,
    weeksRemaining,
    daysRemainder,
    dueStatus,
    progressPct,
    trimester,
    trimester1EndIso: addCalendarDaysIso(trimmedLmp, 91)!,
    trimester2StartIso: addCalendarDaysIso(trimmedLmp, 92)!,
    trimester2EndIso: addCalendarDaysIso(trimmedLmp, 189)!,
    trimester3StartIso: addCalendarDaysIso(trimmedLmp, 190)!,
    t1EndPct,
    t2SpanPct,
  };
}

export type ConceptionResult =
  | { status: "hydrating" }
  | { status: "blank" }
  | { status: "invalid_date" }
  | {
      status: "ok";
      mode: "due" | "birth";
      inputIso: string;
      todayIso: string;
      conceptionIso: string;
      lmpIso: string;
      fertileStartIso: string;
      fertileEndIso: string;
      ovulationStartIso: string;
      ovulationEndIso: string;
      daysSinceConception: number;
      gestDays: number;
      gestWeeks: number;
      gestDayOfWeek: number;
      progressPct: number;
    };

export function computeConceptionMetrics(
  inputIso: string,
  mode: "due" | "birth",
  todayIso: string,
): ConceptionResult {
  if (!todayIso || !parseIsoDateParts(todayIso)) {
    return { status: "hydrating" };
  }
  const trimmedInput = inputIso.trim();
  if (!trimmedInput) {
    return { status: "blank" };
  }
  if (!parseIsoDateParts(trimmedInput)) {
    return { status: "invalid_date" };
  }

  // EDD = LMP + 280 days; conception = LMP + 14 days = EDD - 266 days.
  // For birth date input, preserve the existing offset: birthDate - 266.
  const conceptionIso = addCalendarDaysIso(trimmedInput, -266)!;
  const lmpIso = addCalendarDaysIso(trimmedInput, -280)!;
  const fertileStartIso = addCalendarDaysIso(conceptionIso, -5)!;
  const fertileEndIso = conceptionIso;
  const ovulationStartIso = addCalendarDaysIso(conceptionIso, -2)!;
  const ovulationEndIso = addCalendarDaysIso(conceptionIso, 2)!;

  const daysSinceConception = diffCalendarDaysIso(todayIso, conceptionIso)!;
  const gestDays = daysSinceConception + 14;
  const gestWeeks = Math.floor(gestDays / 7);
  const gestDayOfWeek = ((gestDays % 7) + 7) % 7;
  const progressPct = clamp((gestDays / 280) * 100, 0, 100);

  return {
    status: "ok",
    mode,
    inputIso: trimmedInput,
    todayIso,
    conceptionIso,
    lmpIso,
    fertileStartIso,
    fertileEndIso,
    ovulationStartIso,
    ovulationEndIso,
    daysSinceConception,
    gestDays,
    gestWeeks,
    gestDayOfWeek,
    progressPct,
  };
}
