"use client";

import { useMemo, useState } from "react";
import { Plus, X } from "lucide-react";
import {
  CalcCard,
  CalcButton,
  Field,
  ResultCard,
  SelectInput,
  TextInput,
} from "@/components/calculator/CalculatorShell";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { fmtNum, parseNum } from "@/lib/format";
import { ResultActions } from "@/components/calculator/ResultActions";
import { ExplainResult } from "@/components/calculator/ExplainResult";
import { ExpandableSection } from "@/components/calculator/ExpandableSection";
import { LocalHistory } from "@/components/calculator/LocalHistory";

export function computeCourseGpa<T extends { grade: string; credits: string }>(courses: T[], scaleMax: string, gradePoints: Record<string, number>) {
  const computed = courses.map((c) => {
    const cr = Math.max(0, parseNum(c.credits));
    const gp = gradePoints[c.grade] ?? 0;
    return { ...c, creditsNum: cr, gp, points: cr * gp };
  });
  const totalCredits = computed.reduce((s, c) => s + c.creditsNum, 0);
  const totalPoints = computed.reduce((s, c) => s + c.points, 0);
  const gpa = totalCredits > 0 ? totalPoints / totalCredits : 0;
  const scaleNum = parseNum(scaleMax) || 4.0;
  const scaledGpa = scaleNum === 4.0 ? gpa : (gpa / 4.0) * scaleNum;
  return { computed, totalCredits, totalPoints, gpa: isFinite(scaledGpa) ? scaledGpa : 0 };
}

export function computeRaiseGpa(
  currentGpa: string | number,
  completedCredits: string | number,
  targetGpa: string | number,
  plannedCredits: string | number,
  scaleMax: string | number,
) {
  const values = [currentGpa, completedCredits, targetGpa, plannedCredits, scaleMax];
  if (values.some(value => String(value).trim() === "")) return null;
  const [raiseGc, raiseCc, raiseGt, raiseCnew, raiseGmax] = values.map(Number);
  if (![raiseGc, raiseCc, raiseGt, raiseCnew, raiseGmax].every(Number.isFinite) ||
      raiseCnew <= 0 || raiseCc < 0 || raiseGmax <= 0 ||
      raiseGc < 0 || raiseGt < 0 || raiseGc > raiseGmax || raiseGt > raiseGmax) return null;
  const required = (raiseGt * (raiseCc + raiseCnew) - raiseGc * raiseCc) / raiseCnew;
  const feasible = required <= raiseGmax + 1e-12;
  const maxAchievable = (raiseGc * raiseCc + raiseGmax * raiseCnew) / (raiseCc + raiseCnew);
  let rawExtraCredits = 0;
  let extraCredits = 0;
  if (raiseGc >= raiseGt) {
    return { requiredGpa: Math.max(0, required), feasible, alreadyMet: true, maxAchievable, extraCredits, rawExtraCredits };
  }
  if (raiseCc === 0) {
    return { requiredGpa: raiseGt, feasible, alreadyMet: false, maxAchievable, extraCredits, rawExtraCredits };
  }
  if (raiseGt < raiseGmax) {
    rawExtraCredits = (raiseCc * (raiseGt - raiseGc)) / (raiseGmax - raiseGt);
    extraCredits = Math.ceil(Math.max(0, rawExtraCredits - 1e-12));
  } else {
    rawExtraCredits = Infinity;
    extraCredits = Infinity;
  }
  return { requiredGpa: required, feasible, alreadyMet: false, maxAchievable, extraCredits, rawExtraCredits };
}

const GRADE_POINTS: Record<string, number> = {
  "A+": 4.0,
  A: 4.0,
  "A-": 3.7,
  "B+": 3.3,
  B: 3.0,
  "B-": 2.7,
  "C+": 2.3,
  C: 2.0,
  "C-": 1.7,
  "D+": 1.3,
  D: 1.0,
  "D-": 0.7,
  F: 0.0,
};

const GRADES = Object.keys(GRADE_POINTS);

interface Course {
  id: number;
  name: string;
  grade: string;
  credits: string;
}

let nextId = 4;

export default function GpaCalculator() {
  const [tab, setTab] = useState<"courses" | "raise">("courses");
  const [courses, setCourses] = useState<Course[]>([
    { id: 1, name: "Calculus I", grade: "A", credits: "4" },
    { id: 2, name: "English 101", grade: "B+", credits: "3" },
    { id: 3, name: "Intro to CS", grade: "A-", credits: "3" },
  ]);
  const [scaleMax, setScaleMax] = useState<string>("4.0");

  // Raise GPA mode state
  const [currentGpa, setCurrentGpa] = useState("3.30");
  const [completedCredits, setCompletedCredits] = useState("60");
  const [targetGpa, setTargetGpa] = useState("3.50");
  const [plannedCredits, setPlannedCredits] = useState("15");
  const [raiseScaleMax, setRaiseScaleMax] = useState("4.0");

  const { computed, totalCredits, totalPoints, gpa: safeGpa } = useMemo(
    () => computeCourseGpa(courses, scaleMax, GRADE_POINTS),
    [courses, scaleMax],
  );
  const scaleNum = parseNum(scaleMax) || 4.0;

  // ── Raise GPA computation ──
  // Required GPA on planned future credits =
  //   [target × (completed + new) − current × completed] / new
  const raiseGmax = parseNum(raiseScaleMax) || 4.0;
  const raiseGc = parseNum(currentGpa);
  const raiseGt = parseNum(targetGpa);
  const raiseCnew = parseNum(plannedCredits);

  const raiseResult = useMemo(
    () => computeRaiseGpa(currentGpa, completedCredits, targetGpa, plannedCredits, raiseScaleMax),
    [currentGpa, completedCredits, targetGpa, plannedCredits, raiseScaleMax],
  );

  function addCourse() {
    setCourses((prev) => [
      ...prev,
      { id: nextId++, name: "", grade: "A", credits: "3" },
    ]);
  }
  function removeCourse(id: number) {
    setCourses((prev) => prev.filter((c) => c.id !== id));
  }
  function update(id: number, patch: Partial<Course>) {
    setCourses((prev) =>
      prev.map((c) => (c.id === id ? { ...c, ...patch } : c)),
    );
  }

  return (
    <div className="space-y-6">
      {/* Tab toggle */}
      <div className="flex gap-1 rounded-lg border border-brand bg-brand-canvas p-1">
        <button
          type="button"
          onClick={() => setTab("courses")}
          className={
            "flex-1 rounded-md px-3 py-1.5 text-sm font-medium transition-colors " +
            (tab === "courses"
              ? "bg-brand-accent-gradient text-white shadow-accent"
              : "text-brand-muted hover:text-brand-ink")
          }
        >
          Course GPA Calculator
        </button>
        <button
          type="button"
          onClick={() => setTab("raise")}
          className={
            "flex-1 rounded-md px-3 py-1.5 text-sm font-medium transition-colors " +
            (tab === "raise"
              ? "bg-brand-accent-gradient text-white shadow-accent"
              : "text-brand-muted hover:text-brand-ink")
          }
        >
          Raise GPA Planner
        </button>
      </div>

      {tab === "courses" && (
        <>
      <CalcCard title="Courses">
        <div className="space-y-2">
          <div className="grid grid-cols-12 gap-2 px-1 text-xs font-medium uppercase tracking-wide text-brand-muted">
            <div className="col-span-5 sm:col-span-6">Course name</div>
            <div className="col-span-3 sm:col-span-2">Grade</div>
            <div className="col-span-3 sm:col-span-3">Credits</div>
            <div className="col-span-1"></div>
          </div>

          {courses.map((c) => (
            <div key={c.id} className="grid grid-cols-12 gap-2">
              <div className="col-span-5 sm:col-span-6">
                <TextInput
                  value={c.name}
                  placeholder="Course name (optional)"
                  onChange={(e) => update(c.id, { name: e.target.value })}
                />
              </div>
              <div className="col-span-3 sm:col-span-2">
                <SelectInput
                  value={c.grade}
                  onChange={(e) => update(c.id, { grade: e.target.value })}
                >
                  {GRADES.map((g) => (
                    <option key={g} value={g}>
                      {g}
                    </option>
                  ))}
                </SelectInput>
              </div>
              <div className="col-span-3 sm:col-span-3">
                <TextInput
                  type="number"
                  inputMode="decimal"
                  value={c.credits}
                  onChange={(e) => update(c.id, { credits: e.target.value })}
                  className="tabular-nums"
                />
              </div>
              <div className="col-span-1 flex items-center justify-end">
                <button
                  onClick={() => removeCourse(c.id)}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-brand bg-white text-brand-muted hover:bg-accent/50 hover:text-red-600"
                  aria-label="Remove course"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 flex flex-wrap items-end justify-between gap-3">
          <CalcButton variant="secondary" onClick={addCourse} className="px-3 py-2 text-xs">
            <span className="inline-flex items-center gap-1.5">
              <Plus className="h-3.5 w-3.5" />
              Add course
            </span>
          </CalcButton>

          <div className="w-full sm:w-32">
            <Field label="GPA scale">
              <SelectInput
                value={scaleMax}
                onChange={(e) => setScaleMax(e.target.value)}
              >
                <option value="4.0">4.0</option>
                <option value="5.0">5.0</option>
                <option value="10.0">10.0</option>
              </SelectInput>
            </Field>
          </div>
        </div>
      </CalcCard>

      <CalcCard title="Results">
        <div className="grid gap-3 sm:grid-cols-3">
          <ResultCard
            label="GPA"
            value={fmtNum(safeGpa, 2)}
            sub={`on a ${scaleNum.toFixed(1)} scale`}
          />
          <ResultCard
            label="Total grade points"
            value={fmtNum(totalPoints, 2)}
            sub={`${fmtNum(totalCredits, 1)} credits`}
            highlight={false}
          />
          <ResultCard
            label="Courses"
            value={String(courses.length)}
            sub={totalCredits > 0 ? `${fmtNum(totalPoints / totalCredits, 4)} pts/credit` : ""}
            highlight={false}
          />
        </div>
      </CalcCard>

      <CalcCard title="Course Breakdown">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/50">
              <TableHead>Course</TableHead>
              <TableHead className="text-center">Grade</TableHead>
              <TableHead className="text-right tabular-nums">Credits</TableHead>
              <TableHead className="text-center">Pts</TableHead>
              <TableHead className="text-right tabular-nums">Earned</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {computed.map((c) => (
              <TableRow key={c.id}>
                <TableCell className="font-medium text-brand-ink">
                  {c.name || <span className="text-brand-muted italic">Untitled</span>}
                </TableCell>
                <TableCell className="text-center">{c.grade}</TableCell>
                <TableCell className="text-right tabular-nums">
                  {fmtNum(c.creditsNum, 1)}
                </TableCell>
                <TableCell className="text-center tabular-nums">
                  {fmtNum(c.gp, 1)}
                </TableCell>
                <TableCell className="text-right tabular-nums font-semibold">
                  {fmtNum(c.points, 2)}
                </TableCell>
              </TableRow>
            ))}
            {computed.length === 0 && (
              <TableRow>
                <TableCell colSpan={5} className="py-6 text-center text-brand-muted">
                  Add a course to begin.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </CalcCard>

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

      {tab === "raise" && (
        <>
          <CalcCard title="Raise GPA Planner">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Current cumulative GPA">
                <TextInput
                  type="number"
                  inputMode="decimal"
                  value={currentGpa}
                  onChange={(e) => setCurrentGpa(e.target.value)}
                  placeholder="e.g. 3.30"
                  className="tabular-nums"
                />
              </Field>
              <Field label="Completed credits">
                <TextInput
                  type="number"
                  inputMode="decimal"
                  value={completedCredits}
                  onChange={(e) => setCompletedCredits(e.target.value)}
                  placeholder="e.g. 60"
                  className="tabular-nums"
                />
              </Field>
              <Field label="Target GPA">
                <TextInput
                  type="number"
                  inputMode="decimal"
                  value={targetGpa}
                  onChange={(e) => setTargetGpa(e.target.value)}
                  placeholder="e.g. 3.50"
                  className="tabular-nums"
                />
              </Field>
              <Field label="Planned new credits">
                <TextInput
                  type="number"
                  inputMode="decimal"
                  value={plannedCredits}
                  onChange={(e) => setPlannedCredits(e.target.value)}
                  placeholder="e.g. 15"
                  className="tabular-nums"
                />
              </Field>
              <Field label="GPA scale maximum">
                <SelectInput
                  value={raiseScaleMax}
                  onChange={(e) => setRaiseScaleMax(e.target.value)}
                >
                  <option value="4.0">4.0</option>
                  <option value="5.0">5.0</option>
                  <option value="10.0">10.0</option>
                </SelectInput>
              </Field>
            </div>
          </CalcCard>

          {!raiseResult && (
            <p role="alert" className="text-sm text-red-600">
              Enter both GPAs within the selected scale, completed credits of zero or more and positive planned credits.
            </p>
          )}
          {raiseResult && (
            <CalcCard title="Results">
              {raiseResult.alreadyMet ? (
                <ResultCard
                  label="Target already met"
                  value="✓ Achieved"
                  sub={`Your current GPA (${fmtNum(raiseGc, 2)}) meets the target (${fmtNum(raiseGt, 2)}). Average at least ${fmtNum(raiseResult.requiredGpa, 4)} over the planned credits to keep it.`}
                />
              ) : (
                <>
                  <ResultCard
                    label="Required GPA this term"
                    value={fmtNum(raiseResult.requiredGpa, 2)}
                    sub={`over ${fmtNum(raiseCnew, 2)} credits to reach ${fmtNum(raiseGt, 2)}`}
                  />
                  <div className="mt-4 grid gap-3 sm:grid-cols-3">
                    <div className="rounded-lg border border-brand bg-brand-canvas p-3">
                      <div className="text-xs font-medium text-brand-muted">Feasibility</div>
                      <div className={"mt-1 text-sm font-semibold " + (raiseResult.feasible ? "text-emerald-600" : "text-red-600")}>
                        {raiseResult.feasible ? "✓ Achievable" : "✗ Not achievable"}
                      </div>
                    </div>
                    <div className="rounded-lg border border-brand bg-brand-canvas p-3">
                      <div className="text-xs font-medium text-brand-muted">Max achievable GPA</div>
                      <div className="mt-1 text-sm font-semibold text-brand-ink tabular-nums">
                        {fmtNum(raiseResult.maxAchievable, 2)}
                      </div>
                    </div>
                    <div className="rounded-lg border border-brand bg-brand-canvas p-3">
                      <div className="text-xs font-medium text-brand-muted">
                        Whole credits at max grade
                      </div>
                      <div className="mt-1 text-sm font-semibold text-brand-ink tabular-nums">
                        {isFinite(raiseResult.extraCredits) ? fmtNum(raiseResult.extraCredits, 0) : "∞"}
                      </div>
                    </div>
                  </div>
                  {!raiseResult.feasible && (
                    <p className="mt-3 text-xs text-red-600">
                      The required GPA ({fmtNum(raiseResult.requiredGpa, 2)}) exceeds the scale
                      maximum ({fmtNum(raiseGmax, 1)}). You need more credits or a lower target.
                    </p>
                  )}
                  <p className="mt-3 text-xs text-brand-muted">
                    Formula: Required GPA = [Target × (Completed + New) − Current × Completed] ÷ New.
                    Whole credits assume the highest grade in every future credit. We round the credits up and compare the unrounded GPA with the target. Check your school's rounding policy.
                  </p>
                </>
              )}
            </CalcCard>
          )}

          <ResultActions summaryText="Calnivo calculation result" disabled={!raiseResult} />
        </>
      )}

      <LocalHistory calculatorId="gpa" />
    </div>
  );
}
