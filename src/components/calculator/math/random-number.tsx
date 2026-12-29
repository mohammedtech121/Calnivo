"use client";

import { useState } from "react";
import {
  CalcCard,
  Field,
  TextInput,
  CalcButton,
} from "@/components/calculator/CalculatorShell";
import { ResultActions } from "@/components/calculator/ResultActions";
import { ExplainResult } from "@/components/calculator/ExplainResult";
import { ExpandableSection } from "@/components/calculator/ExpandableSection";
import { LocalHistory } from "@/components/calculator/LocalHistory";

type SortMode = "none" | "asc" | "desc";

export function validateDraw(min: number, max: number, count: number, unique: boolean) {
  if (!Number.isSafeInteger(min) || !Number.isSafeInteger(max)) {
    return "Enter whole numbers within the safe integer range for Minimum and Maximum.";
  }
  if (min > max) return "Minimum must be less than or equal to Maximum.";
  const span = max - min + 1;
  if (span > 2 ** 32) return "Choose a range containing at most 4,294,967,296 integers.";
  if (!Number.isInteger(count) || count < 1 || count > 10_000) {
    return "How many must be a whole number from 1 to 10,000.";
  }
  if (unique && count > span) {
    return `Cannot generate ${count} unique numbers from a range of only ${span} value${span === 1 ? "" : "s"} (${min}–${max}). Increase the range or clear No duplicates.`;
  }
  return null;
}

/** Returns a random integer in [min, max] inclusive using rejection sampling. */
function randomIntInclusive(min: number, max: number): number {
  const span = max - min + 1;
  // span must be a positive integer <= 2^32
  if (span <= 0) return min;
  if (span === 1) return min;
  // Rejection sampling: the largest multiple of `span` that fits in 2^32
  // is `2^32 - (2^32 mod span)`. Any random uint32 >= that threshold would
  // bias the modulo result, so we reject and re-roll.
  const limit = 0x100000000 - (0x100000000 % span);
  const word = new Uint32Array(1);
  do {
    globalThis.crypto.getRandomValues(word);
  } while (word[0] >= limit);
  return min + (word[0] % span);
}

// A partial Fisher–Yates shuffle. Track only the positions moved so large
// ranges take space proportional to the requested sample, without retries.
export function pickUnique(min: number, max: number, count: number): number[] {
  if (validateDraw(min, max, count, true)) return [];
  const swaps = new Map<number, number>();
  return Array.from({ length: count }, (_, index) => {
    const last = max - index;
    const chosen = randomIntInclusive(min, last);
    const value = swaps.get(chosen) ?? chosen;
    swaps.set(chosen, swaps.get(last) ?? last);
    return value;
  });
}

export default function RandomNumberCalculator() {
  const [minStr, setMinStr] = useState("1");
  const [maxStr, setMaxStr] = useState("100");
  const [countStr, setCountStr] = useState("1");
  const [unique, setUnique] = useState(false);
  const [sortMode, setSortMode] = useState<SortMode>("none");
  const [numbers, setNumbers] = useState<number[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [generated, setGenerated] = useState(false);

  const min = minStr.trim() ? Number(minStr) : NaN;
  const max = maxStr.trim() ? Number(maxStr) : NaN;
  const count = Number(countStr);

  const clearSample = () => {
    setNumbers([]);
    setGenerated(false);
    setError(null);
  };

  const handleGenerate = () => {
    const invalid = validateDraw(min, max, count, unique);
    if (invalid || !globalThis.crypto?.getRandomValues) {
      clearSample();
      setError(invalid ?? "Random numbers are unavailable in this browser.");
      return;
    }
    setError(null);
    let result = unique
      ? pickUnique(min, max, count)
      : Array.from({ length: count }, () => randomIntInclusive(min, max));

    if (sortMode === "asc") result = [...result].sort((a, b) => a - b);
    if (sortMode === "desc") result = [...result].sort((a, b) => b - a);

    setNumbers(result);
    setGenerated(true);
  };

  return (
    <div className="space-y-6">
      <CalcCard title="Inputs">
        <div className="grid gap-4 sm:grid-cols-3">
          <Field label="Minimum">
            <TextInput
              type="number"
              value={minStr}
              onChange={(e) => { clearSample(); setMinStr(e.target.value); }}
              placeholder="1"
            />
          </Field>
          <Field label="Maximum">
            <TextInput
              type="number"
              value={maxStr}
              onChange={(e) => { clearSample(); setMaxStr(e.target.value); }}
              placeholder="100"
            />
          </Field>
          <Field label="How many">
            <TextInput
              type="number"
              value={countStr}
              onChange={(e) => { clearSample(); setCountStr(e.target.value); }}
              min={1}
              max={10000}
              placeholder="1"
            />
          </Field>
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <Field label="Unique?">
            <label className="flex cursor-pointer items-center gap-2.5 rounded-lg border border-brand bg-brand-canvas px-3 py-2.5">
              <input
                type="checkbox"
                checked={unique}
                onChange={(e) => { clearSample(); setUnique(e.target.checked); }}
                className="h-4 w-4 rounded border-brand text-brand-accent-deep focus:ring-brand-accent/30"
              />
              <span className="text-sm text-brand-ink">
                No duplicates (unique numbers only)
              </span>
            </label>
          </Field>
          <Field label="Sort order">
            <div className="flex gap-1 rounded-lg border border-brand bg-brand-canvas p-1">
              {(["none", "asc", "desc"] as const).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => { if (s !== sortMode) clearSample(); setSortMode(s); }}
                  className={
                    "flex-1 rounded-md px-3 py-1.5 text-sm font-medium transition-colors " +
                    (sortMode === s
                      ? "bg-brand-accent-gradient text-white shadow-accent"
                      : "text-brand-muted hover:text-brand-ink")
                  }
                >
                  {s === "none" ? "As drawn" : s === "asc" ? "↑ Asc" : "↓ Desc"}
                </button>
              ))}
            </div>
          </Field>
        </div>

        <div className="mt-5">
          <CalcButton onClick={handleGenerate} className="w-full sm:w-auto">
            Generate {Number.isInteger(count) && count > 1 && count <= 10_000 ? `${count} numbers` : "a number"}
          </CalcButton>
        </div>
      </CalcCard>

      <CalcCard title="Results">
        {error ? (
          <div role="alert" className="rounded-lg border border-dashed border-brand bg-accent/40 px-4 py-6 text-center text-sm font-medium text-brand-accent-deep">
            {error}
          </div>
        ) : !generated ? (
          <div className="rounded-lg border border-dashed border-brand bg-white px-4 py-6 text-center text-sm text-brand-muted">
            Set your range above and press Generate to draw random numbers.
          </div>
        ) : numbers.length === 0 ? (
          <div className="rounded-lg border border-dashed border-brand bg-white px-4 py-6 text-center text-sm text-brand-muted">
            No numbers were generated.
          </div>
        ) : (
          <>
            <div className="mb-3 flex items-center justify-between text-xs text-brand-muted">
              <span>
                Range {min}–{max} · {unique ? "Unique" : "Duplicates allowed"}
                {sortMode !== "none" && ` · Sorted ${sortMode}`}
              </span>
              <span>{numbers.length} result(s)</span>
            </div>

            {numbers.length === 1 ? (
              <div className="rounded-xl bg-brand-accent-gradient p-6 text-center shadow-accent">
                <div className="text-xs font-medium text-white/80">
                  Random number
                </div>
                <div className="mt-1 break-all font-mono text-4xl font-bold tracking-tight text-white tabular-nums">
                  {numbers[0]}
                </div>
              </div>
            ) : (
              <div className="max-h-96 overflow-y-auto scroll-thin">
                <div className="flex flex-wrap gap-2">
                  {numbers.map((n, i) => (
                    <span
                      key={`${i}-${n}`}
                      className="rounded-lg border border-brand bg-brand-canvas px-3 py-1.5 font-mono text-sm font-semibold text-brand-ink tabular-nums"
                    >
                      {n}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {numbers.length > 1 && (
              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                <SummaryStat
                  label="Min"
                  value={String(Math.min(...numbers))}
                />
                <SummaryStat
                  label="Max"
                  value={String(Math.max(...numbers))}
                />
                <SummaryStat
                  label="Mean"
                  value={(
                    numbers.reduce((s, n) => s + n, 0) / numbers.length
                  ).toFixed(2)}
                />
                <SummaryStat label="Count" value={String(numbers.length)} />
              </div>
            )}
          </>
        )}
      </CalcCard>

      {!error && generated && numbers.length > 0 && (
        <>
          <ResultActions summaryText="Calnivo calculation result" disabled={false} />

          <ExpandableSection
            title="Compare scenarios"
            subtitle="See how different inputs affect your result"
            badge="A/B"
          >
            <p className="text-sm text-brand-muted">Change the range or count, then press Generate to draw a new sample.</p>
          </ExpandableSection>

          <LocalHistory calculatorId="random-number" />
        </>
      )}
    </div>
  );
}

function SummaryStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-brand bg-brand-canvas p-3">
      <div className="text-xs font-medium text-brand-muted">{label}</div>
      <div className="mt-1 break-all font-mono text-sm font-semibold text-brand-ink tabular-nums">
        {value}
      </div>
    </div>
  );
}
