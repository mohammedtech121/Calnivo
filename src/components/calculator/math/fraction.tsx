"use client";

import { useMemo, useState } from "react";
import {
  CalcCard,
  Field,
  TextInput,
  SelectInput,
  ResultCard,
} from "@/components/calculator/CalculatorShell";
import { fmtNum, parseNum } from "@/lib/format";
import { ResultActions } from "@/components/calculator/ResultActions";
import { ExplainResult } from "@/components/calculator/ExplainResult";
import { ExpandableSection } from "@/components/calculator/ExpandableSection";
import { LocalHistory } from "@/components/calculator/LocalHistory";

type Op = "add" | "sub" | "mul" | "div";

const OPS: { value: Op; label: string; symbol: string }[] = [
  { value: "add", label: "Add (+)", symbol: "+" },
  { value: "sub", label: "Subtract (−)", symbol: "−" },
  { value: "mul", label: "Multiply (×)", symbol: "×" },
  { value: "div", label: "Divide (÷)", symbol: "÷" },
];

function gcd(a: number, b: number): number {
  a = Math.abs(Math.round(a));
  b = Math.abs(Math.round(b));
  while (b) {
    [a, b] = [b, a % b];
  }
  return a || 1;
}

/** Least common multiple of two positive integers. */
function lcm(a: number, b: number): number {
  if (a === 0 || b === 0) return 0;
  return Math.abs(Math.round(a)) * Math.abs(Math.round(b)) / gcd(a, b);
}

interface Reduced {
  num: number;
  den: number;
}

function reduce(num: number, den: number): Reduced {
  if (!isFinite(num) || !isFinite(den)) return { num: NaN, den: NaN };
  if (den === 0) return { num: NaN, den: 0 };
  const sign = den < 0 ? -1 : 1;
  const n = Math.round(Math.abs(num)) * sign;
  const d = Math.round(Math.abs(den));
  const g = gcd(n, d);
  return { num: n / g, den: d / g };
}

interface Step {
  title: string;
  detail: string;
}

interface CalcResult {
  raw: { num: number; den: number };
  reduced: Reduced;
  decimal: number;
  steps: Step[];
  error?: string;
}

function fmtFraction(n: number, d: number): string {
  if (!isFinite(n) || !isFinite(d)) return "—";
  if (d === 0) return "undefined (division by zero)";
  if (n === 0) return "0";
  const wholePart = Math.trunc(n / d);
  const remainder = Math.abs(n % d);
  const mixedNumber = wholePart !== 0 && remainder !== 0 ? `${wholePart} ${remainder}/${d}` : null;
  if (d === 1) return `${n}`;
  const sign = n < 0 ? "-" : "";
  return `${sign}${Math.abs(n)}/${Math.abs(d)}`;
}

function compute(
  aNum: number,
  aDen: number,
  bNum: number,
  bDen: number,
  op: Op,
): CalcResult {
  const steps: Step[] = [];
  if (aDen === 0 || bDen === 0) {
    return {
      raw: { num: NaN, den: 0 },
      reduced: { num: NaN, den: 0 },
      decimal: NaN,
      steps,
      error: "Denominators must be non-zero.",
    };
  }

  let rawNum: number;
  let rawDen: number;

  if (op === "add" || op === "sub") {
    const opSym = op === "add" ? "+" : "−";
    // True least common denominator (LCD) = lcm(aDen, bDen). The product
    // aDen × bDen is always a common denominator but not always the least —
    // e.g. for 1/6 + 1/4 the LCD is 12 (lcm), not 24 (product). Using the LCD
    // keeps the intermediate numbers smaller and matches textbook working.
    const lcd = lcm(aDen, bDen);
    const aFactor = lcd / aDen;
    const bFactor = lcd / bDen;
    const aScaled = aNum * aFactor;
    const bScaled = op === "add" ? bNum * bFactor : -bNum * bFactor;
    const product = aDen * bDen;
    steps.push({
      title: `Find the least common denominator (LCD)`,
      detail:
        lcd === product
          ? `LCD of ${aDen} and ${bDen} is ${lcd} (the product of the denominators, since they share no common factor).`
          : `LCD of ${aDen} and ${bDen} is ${lcd} (the least common multiple). The product ${aDen} × ${bDen} = ${product} would also work, but ${lcd} is the smallest common denominator.`,
    });
    steps.push({
      title: `Rewrite fractions with the LCD`,
      detail: `${aNum}/${aDen} = (${aNum}×${aFactor})/(${aDen}×${aFactor}) = ${aScaled}/${lcd} and ${bNum}/${bDen} = (${bNum}×${bFactor})/(${bDen}×${bFactor}) = ${bNum * bFactor}/${lcd}.`,
    });
    rawNum = aScaled + bScaled;
    rawDen = lcd;
    steps.push({
      title: `${opSym} the numerators`,
      detail: `${aScaled} ${opSym} ${bNum * bFactor} = ${rawNum} over ${lcd}.`,
    });
  } else if (op === "mul") {
    steps.push({
      title: "Multiply numerators and denominators",
      detail: `(${aNum} × ${bNum}) / (${aDen} × ${bDen}) = ${aNum * bNum} / ${aDen * bDen}.`,
    });
    rawNum = aNum * bNum;
    rawDen = aDen * bDen;
  } else {
    // divide — multiply by the reciprocal
    if (bNum === 0) {
      return {
        raw: { num: NaN, den: 0 },
        reduced: { num: NaN, den: 0 },
        decimal: NaN,
        steps,
        error: "Cannot divide by a zero numerator (the second fraction is 0).",
      };
    }
    steps.push({
      title: "Multiply by the reciprocal",
      detail: `Reciprocal of ${bNum}/${bDen} is ${bDen}/${bNum}. So ${aNum}/${aDen} × ${bDen}/${bNum} = ${aNum * bDen}/${aDen * bNum}.`,
    });
    rawNum = aNum * bDen;
    rawDen = aDen * bNum;
  }

  const reduced = reduce(rawNum, rawDen);
  if (isFinite(reduced.num) && isFinite(reduced.den) && reduced.den !== 0) {
    const g = gcd(rawNum, rawDen);
    steps.push({
      title: "Reduce to lowest terms",
      detail: `GCD of ${rawNum} and ${rawDen} is ${g}. Divide both by ${g} → ${reduced.num}/${reduced.den}.`,
    });
  }

  const decimal = rawNum / rawDen;
  return {
    raw: { num: rawNum, den: rawDen },
    reduced,
    decimal,
    steps,
  };
}

export function toTotalInches(ft: string, inch: string, num: string, den: string) {
  const [feet, inches, numerator, denominator] = [ft, inch, num, den].map(Number);
  if (![feet, inches, numerator, denominator].every(n => Number.isFinite(n) && n >= 0)) return null;
  if (!Number.isInteger(numerator) || !Number.isInteger(denominator)) return null;
  if (denominator === 0 && (numerator !== 0 || den.trim() !== "")) return null;
  return feet * 12 + inches + (numerator === 0 ? 0 : numerator / denominator);
}

export default function FractionCalculator() {
  const [tab, setTab] = useState<"arithmetic" | "tape">("arithmetic");
  const [aNum, setANum] = useState("1");
  const [aDen, setADen] = useState("2");
  const [bNum, setBNum] = useState("3");
  const [bDen, setBDen] = useState("4");
  const [op, setOp] = useState<Op>("add");

  // Tape measure mode state
  const [tapeAft, setTapeAft] = useState("3");
  const [tapeAin, setTapeAin] = useState("3");
  const [tapeAnum, setTapeAnum] = useState("3");
  const [tapeAden, setTapeAden] = useState("4");
  const [tapeBft, setTapeBft] = useState("2");
  const [tapeBin, setTapeBin] = useState("5");
  const [tapeBnum, setTapeBnum] = useState("5");
  const [tapeBden, setTapeBden] = useState("8");
  const [tapeOp, setTapeOp] = useState<"add" | "sub" | "half">("add");
  const [tapePrec, setTapePrec] = useState("16");

  const aN = parseNum(aNum);
  const aD = parseNum(aDen);
  const bN = parseNum(bNum);
  const bD = parseNum(bDen);

  const result = compute(aN, aD, bN, bD, op);
  const opSym = OPS.find((o) => o.value === op)!.symbol;

  // Tape measure computation
  const tapeResult = useMemo(() => {
    const aIn = toTotalInches(tapeAft, tapeAin, tapeAnum, tapeAden);
    const bIn = tapeOp === "half" ? 0 : toTotalInches(tapeBft, tapeBin, tapeBnum, tapeBden);
    if (aIn === null || bIn === null) return null;

    let resultIn = 0;
    if (tapeOp === "add") resultIn = aIn + bIn;
    else if (tapeOp === "sub") resultIn = Math.max(0, aIn - bIn);
    else if (tapeOp === "half") resultIn = aIn / 2;

    // Round to selected precision (1/q inch)
    const q = parseNum(tapePrec);
    const rounded = q > 0 ? Math.round(resultIn * q) / q : resultIn;

    // Convert back to feet, inches, fraction
    const totalInchesRounded = Math.floor(rounded);
    const fracPart = rounded - totalInchesRounded;
    const feet = Math.floor(totalInchesRounded / 12);
    const inches = totalInchesRounded % 12;

    // Simplify fraction
    const numFrac = Math.round(fracPart * q);
    const denFrac = q;
    const g = numFrac > 0 ? gcd(numFrac, denFrac) : 0;
    const simpNum = g > 0 ? numFrac / g : 0;
    const simpDen = g > 0 ? denFrac / g : 1;

    const decimalInches = rounded;
    const mm = rounded * 25.4;

    return {
      feet,
      inches,
      simpNum,
      simpDen,
      rounded,
      decimalInches,
      mm,
      aIn,
      bIn,
    };
  }, [tapeAft, tapeAin, tapeAnum, tapeAden, tapeBft, tapeBin, tapeBnum, tapeBden, tapeOp, tapePrec]);

  return (
    <div className="space-y-6">
      {/* Tab toggle */}
      <div className="flex gap-1 rounded-lg border border-brand bg-brand-canvas p-1">
        <button
          type="button"
          onClick={() => setTab("arithmetic")}
          className={
            "flex-1 rounded-md px-3 py-1.5 text-sm font-medium transition-colors " +
            (tab === "arithmetic"
              ? "bg-brand-accent-gradient text-white shadow-accent"
              : "text-brand-muted hover:text-brand-ink")
          }
        >
          Fraction Arithmetic
        </button>
        <button
          type="button"
          onClick={() => setTab("tape")}
          className={
            "flex-1 rounded-md px-3 py-1.5 text-sm font-medium transition-colors " +
            (tab === "tape"
              ? "bg-brand-accent-gradient text-white shadow-accent"
              : "text-brand-muted hover:text-brand-ink")
          }
        >
          Tape Measure Fractions
        </button>
      </div>

      {tab === "arithmetic" && (
        <>
      <CalcCard title="Inputs">
        <div className="grid items-end gap-4 sm:grid-cols-[1fr_auto_1fr]">
          <FractionInput
            label="Fraction A"
            num={aNum}
            den={aDen}
            onNum={setANum}
            onDen={setADen}
          />

          <div className="flex flex-col gap-2">
            <Field label="Operation">
              <SelectInput
                value={op}
                onChange={(e) => setOp(e.target.value as Op)}
              >
                {OPS.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </SelectInput>
            </Field>
            <div className="hidden text-center text-2xl font-bold text-brand-accent-deep sm:block">
              {opSym}
            </div>
          </div>

          <FractionInput
            label="Fraction B"
            num={bNum}
            den={bDen}
            onNum={setBNum}
            onDen={setBDen}
          />
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {OPS.map((o) => (
            <button
              key={o.value}
              type="button"
              onClick={() => setOp(o.value)}
              className={
                "rounded-lg border border-brand px-3 py-1.5 text-sm font-medium transition-colors " +
                (op === o.value
                  ? "bg-brand-accent-gradient text-white shadow-accent"
                  : "bg-white text-brand-ink hover:bg-accent/50")
              }
            >
              {o.symbol} {o.label}
            </button>
          ))}
        </div>
      </CalcCard>

      <CalcCard title="Results">
        {result.error ? (
          <div className="rounded-lg border border-dashed border-brand bg-accent/40 px-4 py-6 text-center text-sm font-medium text-brand-accent-deep">
            {result.error}
          </div>
        ) : (
          <>
            <ResultCard
              label={`${aNum}/${aDen} ${opSym} ${bNum}/${bDen} =`}
              value={fmtFraction(result.reduced.num, result.reduced.den)}
              sub={`Decimal ≈ ${fmtNum(result.decimal, 6)}`}
            />

            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              <Stat
                label="Unreduced"
                value={fmtFraction(result.raw.num, result.raw.den)}
              />
              <Stat
                label="Reduced"
                value={fmtFraction(result.reduced.num, result.reduced.den)}
              />
              <Stat
                label="Decimal"
                value={fmtNum(result.decimal, 6)}
              />
            </div>

            {result.steps.length > 0 && (
              <div className="mt-6">
                <div className="mb-3 text-xs font-semibold uppercase tracking-wide text-brand-muted">
                  Step-by-step working
                </div>
                <ol className="space-y-3">
                  {result.steps.map((s, i) => (
                    <li
                      key={i}
                      className="flex gap-3 rounded-lg border border-brand bg-brand-canvas p-3"
                    >
                      <span className="flex h-6 w-6 shrink-0 place-items-center justify-center rounded-full bg-brand-accent-gradient text-xs font-bold text-white">
                        {i + 1}
                      </span>
                      <div className="min-w-0">
                        <div className="text-sm font-semibold text-brand-ink">
                          {s.title}
                        </div>
                        <div className="mt-0.5 text-xs leading-relaxed text-brand-muted">
                          {s.detail}
                        </div>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            )}
          </>
        )}
      </CalcCard>
        </>
      )}

      {tab === "tape" && (
        <>
          <CalcCard title="Tape Measure Inputs">
            <div className="space-y-4">
              {/* Measurement A */}
              <div>
                <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-brand-muted">
                  Measurement A
                </div>
                <div className="grid grid-cols-4 gap-2">
                  <Field label="Feet">
                    <TextInput type="number" inputMode="decimal" value={tapeAft} onChange={(e) => setTapeAft(e.target.value)} className="tabular-nums text-center" />
                  </Field>
                  <Field label="Inches">
                    <TextInput type="number" inputMode="decimal" value={tapeAin} onChange={(e) => setTapeAin(e.target.value)} className="tabular-nums text-center" />
                  </Field>
                  <Field label="Frac num">
                    <TextInput type="number" inputMode="decimal" value={tapeAnum} onChange={(e) => setTapeAnum(e.target.value)} className="tabular-nums text-center" />
                  </Field>
                  <Field label="Frac den">
                    <TextInput type="number" inputMode="decimal" value={tapeAden} onChange={(e) => setTapeAden(e.target.value)} className="tabular-nums text-center" />
                  </Field>
                </div>
              </div>

              {/* Operation */}
              <div className="flex flex-wrap gap-2">
                {[
                  { value: "add", label: "+ Add" },
                  { value: "sub", label: "− Subtract" },
                  { value: "half", label: "÷ Halve A" },
                ].map((o) => (
                  <button
                    key={o.value}
                    type="button"
                    onClick={() => setTapeOp(o.value as "add" | "sub" | "half")}
                    className={
                      "rounded-lg border border-brand px-3 py-1.5 text-sm font-medium transition-colors " +
                      (tapeOp === o.value
                        ? "bg-brand-accent-gradient text-white shadow-accent"
                        : "bg-white text-brand-ink hover:bg-accent/50")
                    }
                  >
                    {o.label}
                  </button>
                ))}
              </div>

              {/* Measurement B (hidden for halve) */}
              {tapeOp !== "half" && (
                <div>
                  <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-brand-muted">
                    Measurement B
                  </div>
                  <div className="grid grid-cols-4 gap-2">
                    <Field label="Feet">
                      <TextInput type="number" inputMode="decimal" value={tapeBft} onChange={(e) => setTapeBft(e.target.value)} className="tabular-nums text-center" />
                    </Field>
                    <Field label="Inches">
                      <TextInput type="number" inputMode="decimal" value={tapeBin} onChange={(e) => setTapeBin(e.target.value)} className="tabular-nums text-center" />
                    </Field>
                    <Field label="Frac num">
                      <TextInput type="number" inputMode="decimal" value={tapeBnum} onChange={(e) => setTapeBnum(e.target.value)} className="tabular-nums text-center" />
                    </Field>
                    <Field label="Frac den">
                      <TextInput type="number" inputMode="decimal" value={tapeBden} onChange={(e) => setTapeBden(e.target.value)} className="tabular-nums text-center" />
                    </Field>
                  </div>
                </div>
              )}

              {/* Precision selector */}
              <Field label="Round to nearest">
                <div className="flex gap-2">
                  {["8", "16", "32", "64"].map((p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => setTapePrec(p)}
                      className={
                        "rounded-lg border border-brand px-3 py-1.5 text-sm font-medium transition-colors " +
                        (tapePrec === p
                          ? "bg-brand-accent-gradient text-white shadow-accent"
                          : "bg-white text-brand-ink hover:bg-accent/50")
                      }
                    >
                      1/{p}"
                    </button>
                  ))}
                </div>
              </Field>
            </div>
          </CalcCard>

          {!tapeResult && (
            <p role="alert" className="text-sm text-red-600">
              Use nonnegative measurements and whole numbers for each fraction. A denominator must be positive.
            </p>
          )}
          {tapeResult && (
            <CalcCard title="Tape Measure Result">
              <ResultCard
                label="Result"
                value={
                  tapeResult.feet > 0
                    ? `${tapeResult.feet}' ${tapeResult.inches}"${tapeResult.simpNum > 0 ? ` ${tapeResult.simpNum}/${tapeResult.simpDen}` : ""}`
                    : `${tapeResult.inches}"${tapeResult.simpNum > 0 ? ` ${tapeResult.simpNum}/${tapeResult.simpDen}` : ""}`
                }
                sub={`Rounded to nearest 1/${tapePrec} inch`}
              />
              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                <Stat label="Total inches" value={fmtNum(tapeResult.rounded, 4)} />
                <Stat label="Decimal inches" value={`${fmtNum(tapeResult.decimalInches, 4)} in`} />
                <Stat label="Millimeters" value={`${fmtNum(tapeResult.mm, 2)} mm`} />
              </div>
              <p className="mt-3 text-xs text-brand-muted">
                Each measurement is converted to total inches, the operation is
                performed, and the result is rounded to the selected precision.
                12 inches carry into 1 foot. Fractions are simplified by GCD.
                Conversion: 1 inch = 25.4 mm.
              </p>
            </CalcCard>
          )}
        </>
      )}

      <ResultActions summaryText="Calnivo calculation result" disabled={tab === "tape" ? !tapeResult : Boolean(result.error)} />

      <ExpandableSection
        title="Compare scenarios"
        subtitle="See how different inputs affect your result"
        badge="A/B"
      >
        <p className="text-sm text-brand-muted">Enter different values above to compare scenarios. Results update automatically.</p>
      </ExpandableSection>

      <LocalHistory calculatorId="fraction" />
    </div>
  );
}

function FractionInput({
  label,
  num,
  den,
  onNum,
  onDen,
}: {
  label: string;
  num: string;
  den: string;
  onNum: (v: string) => void;
  onDen: (v: string) => void;
}) {
  return (
    <Field label={label}>
      <div className="flex items-center gap-2">
        <TextInput
          type="number"
          value={num}
          onChange={(e) => onNum(e.target.value)}
          className="text-center"
          placeholder="numerator"
        />
        <span className="text-2xl font-bold text-brand-muted">/</span>
        <TextInput
          type="number"
          value={den}
          onChange={(e) => onDen(e.target.value)}
          className="text-center"
          placeholder="denominator"
        />
      </div>
    </Field>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-brand bg-brand-canvas p-3">
      <div className="text-xs font-medium text-brand-muted">{label}</div>
      <div className="mt-1 font-mono text-sm font-semibold text-brand-ink tabular-nums">
        {value}
      </div>
    </div>
  );
}
