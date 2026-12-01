"use client";

import { useMemo, useState } from "react";
import {
  CalcCard,
  Field,
  ResultCard,
  TextInput,
  SelectInput,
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

interface Stats {
  n: number;
  sum: number;
  mean: number;
  median: number;
  min: number;
  max: number;
  range: number;
  popVar: number;
  popStd: number;
  sampleVar: number;
  sampleStd: number;
  sorted: number[];
  q1: number;
  q3: number;
  iqr: number;
}

// Cap the number of parsed values to keep the browser responsive. Anything
// beyond this is ignored with a visible notice (see UI below). 10k is more
// than enough for any realistic dataset and keeps sort + reduce under ~20ms.
const MAX_VALUES = 10_000;

function parseList(raw: string): {
  nums: number[];
  totalTokens: number;
  invalidCount: number;
  cappedCount: number;
} {
  const tokens = raw
    .split(/[\s,;|\t\n]+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 0);
  const totalTokens = tokens.length;
  const allValid = tokens.map((s) => Number(s)).filter((n) => isFinite(n));
  // Distinguish "invalid" (non-numeric) from "capped" (valid but beyond the
  // cap). We only count invalid tokens up to MAX_VALUES so the capped count
  // is computed correctly.
  const invalidCount = tokens.length - allValid.length;
  const nums = allValid.slice(0, MAX_VALUES);
  const cappedCount = Math.max(0, allValid.length - MAX_VALUES);
  return { nums, totalTokens, invalidCount, cappedCount };
}

function computeStats(nums: number[]): Stats | null {
  if (nums.length === 0) return null;
  const sorted = [...nums].sort((a, b) => a - b);
  const n = sorted.length;
  const sum = sorted.reduce((s, x) => s + x, 0);
  const mean = sum / n;
  const q1Idx = Math.floor(n * 0.25);
  const q3Idx = Math.floor(n * 0.75);
  const q1 = n > 0 ? sorted[Math.min(q1Idx, n - 1)] : 0;
  const q3 = n > 0 ? sorted[Math.min(q3Idx, n - 1)] : 0;
  const iqr = q3 - q1;
  const median =
    n % 2 === 0
      ? (sorted[n / 2 - 1] + sorted[n / 2]) / 2
      : sorted[(n - 1) / 2];
  const min = sorted[0];
  const max = sorted[n - 1];
  const range = max - min;

  const sumSqDiff = sorted.reduce((s, x) => s + (x - mean) ** 2, 0);
  const popVar = sumSqDiff / n;
  const popStd = Math.sqrt(popVar);
  // Sample variance requires at least 2 data points (denominator n−1).
  // For n === 1, sample variance / std dev are mathematically undefined
  // (division by zero). Return NaN so the display layer renders "—" rather
  // than misleading the user with a value of 0.
  const sampleVar = n > 1 ? sumSqDiff / (n - 1) : NaN;
  const sampleStd = n > 1 ? Math.sqrt(sampleVar) : NaN;

  return {
    n,
    sum,
    mean,
    median,
    min,
    max,
    range,
    popVar,
    popStd,
    sampleVar,
    sampleStd,
    sorted,
    q1,
    q3,
    iqr,
  };
}

export default function StandardDeviationCalculator() {
  const [tab, setTab] = useState<"raw" | "groups">("raw");
  const [raw, setRaw] = useState("4, 8, 15, 16, 23, 42");

  // Combined groups mode state
  const [groups, setGroups] = useState([
    { n: "10", mean: "50", sd: "5", type: "sample" as "sample" | "population" },
    { n: "15", mean: "55", sd: "6", type: "sample" as "sample" | "population" },
  ]);

  const parsed = useMemo(() => parseList(raw), [raw]);
  const stats = useMemo(() => computeStats(parsed.nums), [parsed]);
  const invalidCount = parsed.invalidCount;
  const cappedCount = parsed.cappedCount;

  // Combined groups computation
  const groupResult = useMemo(() => {
    const validGroups = groups
      .map((g) => ({
        n: Math.max(0, Math.round(parseNum(g.n))),
        mean: parseNum(g.mean),
        sd: Math.max(0, parseNum(g.sd)),
        type: g.type,
      }))
      .filter((g) => g.n > 0 && isFinite(g.mean) && isFinite(g.sd));

    if (validGroups.length === 0) return null;

    const totalN = validGroups.reduce((s, g) => s + g.n, 0);
    if (totalN === 0) return null;

    // Combined mean: Σ(nᵢ × meanᵢ) / N
    const combinedMean =
      validGroups.reduce((s, g) => s + g.n * g.mean, 0) / totalN;

    // Determine if all groups are sample or population
    const allSample = validGroups.every((g) => g.type === "sample");
    const allPop = validGroups.every((g) => g.type === "population");

    // Combined variance:
    // Sample: Σ[(nᵢ−1)sᵢ² + nᵢ(meanᵢ−combinedMean)²] / (N−1)
    // Population: Σ[nᵢσᵢ² + nᵢ(meanᵢ−combinedMean)²] / N
    let combinedVar: number;
    let combinedSd: number;

    if (allSample) {
      const numerator = validGroups.reduce((s, g) => {
        return s + (g.n - 1) * g.sd * g.sd + g.n * (g.mean - combinedMean) ** 2;
      }, 0);
      combinedVar = totalN > 1 ? numerator / (totalN - 1) : 0;
      combinedSd = Math.sqrt(combinedVar);
    } else if (allPop) {
      const numerator = validGroups.reduce((s, g) => {
        return s + g.n * g.sd * g.sd + g.n * (g.mean - combinedMean) ** 2;
      }, 0);
      combinedVar = numerator / totalN;
      combinedSd = Math.sqrt(combinedVar);
    } else {
      // Mixed types — use sample formula with a warning
      const numerator = validGroups.reduce((s, g) => {
        const divisor = g.type === "sample" ? g.n - 1 : g.n;
        const varContrib = divisor > 0 ? divisor * g.sd * g.sd : 0;
        return s + varContrib + g.n * (g.mean - combinedMean) ** 2;
      }, 0);
      combinedVar = totalN > 1 ? numerator / (totalN - 1) : 0;
      combinedSd = Math.sqrt(combinedVar);
    }

    // Pooled within-group SD (equal-variance assumption):
    // sqrt[Σ((nᵢ−1)sᵢ²)/(N−k)] for sample, sqrt[Σ(nᵢσᵢ²)/(N)] for population
    const k = validGroups.length;
    let pooledSd: number;
    if (allSample) {
      const pooledNum = validGroups.reduce((s, g) => s + (g.n - 1) * g.sd * g.sd, 0);
      pooledSd = totalN - k > 0 ? Math.sqrt(pooledNum / (totalN - k)) : 0;
    } else {
      const pooledNum = validGroups.reduce((s, g) => s + g.n * g.sd * g.sd, 0);
      pooledSd = totalN > 0 ? Math.sqrt(pooledNum / totalN) : 0;
    }

    return {
      totalN,
      combinedMean,
      combinedSd,
      combinedVar,
      pooledSd,
      groupCount: validGroups.length,
      allSample,
      allPop,
      mixedTypes: !allSample && !allPop,
    };
  }, [groups]);

  return (
    <div className="space-y-6">
      {/* Tab toggle */}
      <div className="flex gap-1 rounded-lg border border-brand bg-brand-canvas p-1">
        <button
          type="button"
          onClick={() => setTab("raw")}
          className={
            "flex-1 rounded-md px-3 py-1.5 text-sm font-medium transition-colors " +
            (tab === "raw"
              ? "bg-brand-accent-gradient text-white shadow-accent"
              : "text-brand-muted hover:text-brand-ink")
          }
        >
          Raw Data Calculator
        </button>
        <button
          type="button"
          onClick={() => setTab("groups")}
          className={
            "flex-1 rounded-md px-3 py-1.5 text-sm font-medium transition-colors " +
            (tab === "groups"
              ? "bg-brand-accent-gradient text-white shadow-accent"
              : "text-brand-muted hover:text-brand-ink")
          }
        >
          Combined Groups Calculator
        </button>
      </div>

      {tab === "raw" && (
        <>
      <CalcCard title="Inputs">
        <Field label="Data set" hint="Separate numbers with commas, spaces or newlines">
          <textarea
            value={raw}
            onChange={(e) => setRaw(e.target.value)}
            rows={5}
            placeholder="4, 8, 15, 16, 23, 42"
            className="w-full rounded-lg border border-brand bg-white px-3 py-2 font-mono text-sm text-brand-ink outline-none transition-all placeholder:text-brand-muted/60 focus:border-brand-accent focus:ring-2 focus:ring-brand-accent/20"
          />
        </Field>

        <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-brand-muted">
          <span>
            <span className="font-semibold text-brand-ink">
              {parsed.nums.length}
            </span>{" "}
            valid value{parsed.nums.length === 1 ? "" : "s"}
          </span>
          {invalidCount > 0 && (
            <span className="rounded-md bg-accent/40 px-2 py-0.5 font-medium text-brand-accent-deep">
              {invalidCount} skipped (non-numeric)
            </span>
          )}
          {cappedCount > 0 && (
            <span className="rounded-md bg-accent/40 px-2 py-0.5 font-medium text-brand-accent-deep">
              {cappedCount} ignored (capped at {MAX_VALUES.toLocaleString()} values)
            </span>
          )}
        </div>
      </CalcCard>

      <CalcCard title="Results">
        {!stats ? (
          <div className="rounded-lg border border-dashed border-brand bg-white px-4 py-6 text-center text-sm text-brand-muted">
            Enter at least one number above to compute statistics.
          </div>
        ) : (
          <>
            <ResultCard
              label={`Mean of ${stats.n} value${stats.n === 1 ? "" : "s"}`}
              value={fmtNum(stats.mean, 4)}
              sub={`Sample std dev s = ${fmtNum(stats.sampleStd, 4)} · Population σ = ${fmtNum(stats.popStd, 4)}`}
            />

            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              <Stat label="Count (n)" value={String(stats.n)} />
              <Stat label="Sum (Σx)" value={fmtNum(stats.sum, 4)} />
              <Stat label="Mean (x̄)" value={fmtNum(stats.mean, 4)} />
              <Stat label="Median" value={fmtNum(stats.median, 4)} />
              <Stat label="Min" value={fmtNum(stats.min, 4)} />
              <Stat label="Max" value={fmtNum(stats.max, 4)} />
              <Stat label="Range" value={fmtNum(stats.range, 4)} />
              <Stat
                label="Population variance (σ²)"
                value={fmtNum(stats.popVar, 4)}
              />
              <Stat
                label="Sample variance (s²)"
                value={fmtNum(stats.sampleVar, 4)}
              />
              <Stat
                label="Population std dev (σ)"
                value={fmtNum(stats.popStd, 4)}
              />
              <Stat
                label="Sample std dev (s)"
                value={fmtNum(stats.sampleStd, 4)}
              />
              <Stat
                label="Coefficient of variation"
                value={
                  stats.mean !== 0 && isFinite(stats.sampleStd)
                    ? `${fmtNum((stats.sampleStd / Math.abs(stats.mean)) * 100, 4)}%`
                    : "—"
                }
              />
            </div>

            <div className="mt-6">
              <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-brand-muted">
                Formulas used
              </div>
              <ul className="grid gap-2 text-xs text-brand-muted sm:grid-cols-2">
                <li className="rounded-lg border border-brand bg-brand-canvas p-3 font-mono">
                  σ² = Σ(x − μ)² ÷ n
                </li>
                <li className="rounded-lg border border-brand bg-brand-canvas p-3 font-mono">
                  s² = Σ(x − x̄)² ÷ (n − 1)
                </li>
                <li className="rounded-lg border border-brand bg-brand-canvas p-3 font-mono">
                  σ = √σ²
                </li>
                <li className="rounded-lg border border-brand bg-brand-canvas p-3 font-mono">
                  s = √s²
                </li>
              </ul>
            </div>
          </>
        )}
      </CalcCard>

      {stats && (
        <CalcCard title="Sorted data">
          <div className="max-h-96 overflow-y-auto scroll-thin">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/50">
                  <TableHead className="w-16">#</TableHead>
                  <TableHead className="text-right">Value</TableHead>
                  <TableHead className="text-right">Deviation (x − x̄)</TableHead>
                  <TableHead className="text-right">(x − x̄)²</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {stats.sorted.map((v, i) => {
                  const dev = v - stats.mean;
                  return (
                    <TableRow key={i}>
                      <TableCell className="font-mono text-xs text-brand-muted tabular-nums">
                        {i + 1}
                      </TableCell>
                      <TableCell className="text-right font-mono font-medium text-brand-ink tabular-nums">
                        {fmtNum(v, 6)}
                      </TableCell>
                      <TableCell className="text-right font-mono text-brand-muted tabular-nums">
                        {dev >= 0 ? "+" : ""}
                        {fmtNum(dev, 6)}
                      </TableCell>
                      <TableCell className="text-right font-mono text-brand-muted tabular-nums">
                        {fmtNum(dev * dev, 6)}
                      </TableCell>
                    </TableRow>
                  );
                })}
                <TableRow className="border-t-2 border-brand bg-brand-canvas/60 font-semibold">
                  <TableCell colSpan={2} className="text-right text-brand-ink">
                    Sum of squares (Σ(x − x̄)²)
                  </TableCell>
                  <TableCell className="text-right" colSpan={2}>
                    <span className="font-mono text-brand-accent-deep tabular-nums">
                      {fmtNum(
                        stats.sorted.reduce((s, x) => s + (x - stats.mean) ** 2, 0),
                        6,
                      )}
                    </span>
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </div>
        </CalcCard>
      )}
        </>
      )}

      {tab === "groups" && (
        <>
          <CalcCard title="Group Inputs">
            <div className="space-y-2">
              <div className="grid grid-cols-12 gap-2 px-1 text-xs font-medium uppercase tracking-wide text-brand-muted">
                <div className="col-span-3">Group size (n)</div>
                <div className="col-span-3">Mean</div>
                <div className="col-span-3">Std deviation</div>
                <div className="col-span-2">SD type</div>
                <div className="col-span-1"></div>
              </div>
              {groups.map((g, i) => (
                <div key={i} className="grid grid-cols-12 gap-2">
                  <div className="col-span-3">
                    <TextInput
                      type="number"
                      inputMode="decimal"
                      value={g.n}
                      onChange={(e) => {
                        const next = [...groups];
                        next[i] = { ...g, n: e.target.value };
                        setGroups(next);
                      }}
                      className="tabular-nums"
                    />
                  </div>
                  <div className="col-span-3">
                    <TextInput
                      type="number"
                      inputMode="decimal"
                      value={g.mean}
                      onChange={(e) => {
                        const next = [...groups];
                        next[i] = { ...g, mean: e.target.value };
                        setGroups(next);
                      }}
                      className="tabular-nums"
                    />
                  </div>
                  <div className="col-span-3">
                    <TextInput
                      type="number"
                      inputMode="decimal"
                      value={g.sd}
                      onChange={(e) => {
                        const next = [...groups];
                        next[i] = { ...g, sd: e.target.value };
                        setGroups(next);
                      }}
                      className="tabular-nums"
                    />
                  </div>
                  <div className="col-span-2">
                    <SelectInput
                      value={g.type}
                      onChange={(e) => {
                        const next = [...groups];
                        next[i] = { ...g, type: e.target.value as "sample" | "population" };
                        setGroups(next);
                      }}
                    >
                      <option value="sample">Sample</option>
                      <option value="population">Population</option>
                    </SelectInput>
                  </div>
                  <div className="col-span-1 flex items-center justify-end">
                    {groups.length > 1 && (
                      <button
                        type="button"
                        onClick={() => setGroups(groups.filter((_, j) => j !== i))}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-brand bg-white text-brand-muted hover:bg-accent/50 hover:text-red-600"
                        aria-label="Remove group"
                      >
                        ✕
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-3">
              <button
                type="button"
                onClick={() => setGroups([...groups, { n: "10", mean: "50", sd: "5", type: "sample" as const }])}
                className="rounded-lg border border-brand bg-white px-3 py-1.5 text-xs font-medium text-brand-ink hover:bg-accent/50"
              >
                + Add group
              </button>
            </div>
            <p className="mt-3 text-xs text-brand-muted">
              Enter each group&apos;s size, mean, and standard deviation. Select whether
              each SD is a sample or population statistic. The combined SD includes
              between-group variation; the pooled SD assumes equal variance.
            </p>
          </CalcCard>

          {groupResult && (
            <CalcCard title="Combined Results">
              <div className="grid gap-3 sm:grid-cols-2">
                <Stat label={`Combined mean (${groupResult.allSample ? "sample" : groupResult.allPop ? "population" : "mixed"})`} value={fmtNum(groupResult.combinedMean, 4)} />
                <Stat label={`Combined SD (${groupResult.allSample ? "sample" : groupResult.allPop ? "population" : "mixed"})`} value={fmtNum(groupResult.combinedSd, 4)} />
                <Stat label="Total N" value={fmtNum(groupResult.totalN, 0)} />
                <Stat label="Groups" value={fmtNum(groupResult.groupCount, 0)} />
                <Stat label="Combined variance" value={fmtNum(groupResult.combinedVar, 4)} />
                <Stat label="Pooled within-group SD" value={fmtNum(groupResult.pooledSd, 4)} />
              </div>
              {groupResult.mixedTypes && (
                <p className="mt-3 rounded-lg bg-amber-50 px-3 py-2 text-xs text-amber-700">
                  ⚠ Some groups use sample SD and others use population SD. The
                  combined SD is computed using a mixed formula. For best results,
                  use the same SD type for all groups.
                </p>
              )}
              <p className="mt-3 text-xs text-brand-muted">
                Combined mean = Σ(nᵢ × meanᵢ) / N. Combined SD includes both
                within-group and between-group variation. Pooled SD assumes equal
                variance across groups and does not include between-group variation.
                Do not simply average the group SDs.
              </p>
            </CalcCard>
          )}

          <ResultActions summaryText="Calnivo calculation result" disabled={false} />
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

      <LocalHistory calculatorId="standard-deviation" />
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-brand bg-brand-canvas p-3">
      <div className="text-xs font-medium text-brand-muted">{label}</div>
      <div className="mt-1 font-mono text-base font-semibold text-brand-ink tabular-nums">
        {value}
      </div>
    </div>
  );
}
