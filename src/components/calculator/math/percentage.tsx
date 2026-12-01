"use client";

import { useState } from "react";
import {
  CalcCard,
  Field,
  TextInput,
  ResultCard,
} from "@/components/calculator/CalculatorShell";
import { fmtNum, parseNum } from "@/lib/format";
import { ResultActions } from "@/components/calculator/ResultActions";
import { ExplainResult } from "@/components/calculator/ExplainResult";
import { ExpandableSection } from "@/components/calculator/ExpandableSection";
import { LocalHistory } from "@/components/calculator/LocalHistory";

type Mode = "of" | "isWhat" | "change" | "incrDecr" | "margin" | "successive";

interface ModeDef {
  value: Mode;
  label: string;
  short: string;
}

const MODES: ModeDef[] = [
  { value: "of", label: "What is X% of Y?", short: "% of value" },
  { value: "isWhat", label: "X is what % of Y?", short: "% of total" },
  { value: "change", label: "% change from X to Y", short: "% change" },
  { value: "incrDecr", label: "Increase / decrease Y by X%", short: "± %" },
  { value: "margin", label: "Profit margin (price vs cost)", short: "Margin" },
  { value: "successive", label: "Successive % change (multiple steps)", short: "Successive %" },
];

interface ModeResult {
  value: number;
  display: string;
  sub: string;
  formula: string;
  extra?: { label: string; value: string }[];
}

function compute(
  mode: Mode,
  a: string,
  b: string,
  sign: "up" | "down",
): ModeResult | null {
  const x = parseNum(a);
  const y = parseNum(b);

  if (mode === "of") {
    // What is X% of Y?  -> X/100 * Y
    const r = (x / 100) * y;
    return {
      value: r,
      display: fmtNum(r, 4),
      sub: `${fmtNum(x, 4)}% of ${fmtNum(y, 4)}`,
      formula: "(X ÷ 100) × Y = result",
    };
  }

  if (mode === "isWhat") {
    // X is what % of Y? -> X/Y*100
    if (y === 0) {
      return {
        value: NaN,
        display: "—",
        sub: "Cannot divide by 0",
        formula: "(X ÷ Y) × 100 = %",
      };
    }
    const r = (x / y) * 100;
    return {
      value: r,
      display: `${fmtNum(r, 4)}%`,
      sub: `${fmtNum(x, 4)} is ${fmtNum(r, 4)}% of ${fmtNum(y, 4)}`,
      formula: "(X ÷ Y) × 100 = %",
    };
  }

  if (mode === "change") {
    // % change from X to Y -> (Y-X)/X*100
    if (x === 0) {
      return {
        value: NaN,
        display: "—",
        sub: "Starting value (X) must be non-zero",
        formula: "((Y − X) ÷ X) × 100 = % change",
      };
    }
    const diff = y - x;
    const r = (diff / x) * 100;
    const dir = r > 0 ? "increase" : r < 0 ? "decrease" : "no change";
    const arrow = r > 0 ? "▲" : r < 0 ? "▼" : "—";
    return {
      value: r,
      display: `${arrow} ${fmtNum(Math.abs(r), 4)}% ${dir}`,
      sub: `${fmtNum(x, 4)} → ${fmtNum(y, 4)} (Δ ${fmtNum(diff, 4)})`,
      formula: "((Y − X) ÷ X) × 100 = % change",
      extra: [
        { label: "Absolute change", value: fmtNum(diff, 4) },
        {
          label: "Direction",
          value: r > 0 ? "Increase" : r < 0 ? "Decrease" : "No change",
        },
      ],
    };
  }

  // incrDecr: Increase/decrease Y by X%
  const factor = sign === "up" ? 1 + x / 100 : 1 - x / 100;
  const r = y * factor;
  const label = sign === "up" ? "Increase" : "Decrease";
  const arrow = sign === "up" ? "▲" : "▼";
  return {
    value: r,
    display: fmtNum(r, 4),
    sub: `${label} ${fmtNum(y, 4)} by ${fmtNum(x, 4)}% ${arrow}`,
    formula: `Y × (1 ${sign === "up" ? "+" : "−"} X÷100) = ${label.toLowerCase()}d value`,
    extra: [
      {
        label: "Multiplier",
        value: fmtNum(factor, 6),
      },
      {
        label: "Absolute change",
        value: fmtNum(r - y, 4),
      },
    ],
  };
}

// Spec: margin = (price−cost)/price × 100
function computeMargin(a: string, b: string): ModeResult | null {
  const price = parseNum(a);
  const cost = parseNum(b);
  if (price === 0) return null;
  const profit = price - cost;
  const marginPct = (profit / price) * 100;
  const markupPct = cost > 0 ? (profit / cost) * 100 : 0;
  return {
    value: marginPct,
    display: fmtNum(marginPct, 4) + "%",
    sub: `Price ${fmtNum(price, 2)} − Cost ${fmtNum(cost, 2)} = Profit ${fmtNum(profit, 2)}`,
    formula: "Margin = (Price − Cost) ÷ Price × 100",
    extra: [
      { label: "Profit", value: fmtNum(profit, 2) },
      { label: "Markup on cost", value: fmtNum(markupPct, 4) + "%" },
    ],
  };
}

// Successive percentage change: each step applies to the updated value.
// cumulative multiplier = Π(1 + rᵢ), final value = start × multiplier,
// net % change = (multiplier − 1) × 100.
interface SuccessiveStep {
  pct: number;
  valueAfter: number;
}

function computeSuccessive(
  startValue: string,
  changes: string[],
): { steps: SuccessiveStep[]; finalValue: number; netPct: number; multiplier: number } | null {
  const start = parseNum(startValue);
  if (!isFinite(start)) return null;
  let current = start;
  let multiplier = 1;
  const steps: SuccessiveStep[] = [];
  for (const changeStr of changes) {
    const pct = parseNum(changeStr);
    if (!isFinite(pct)) continue;
    const factor = 1 + pct / 100;
    current = current * factor;
    multiplier *= factor;
    steps.push({ pct, valueAfter: current });
  }
  const netPct = (multiplier - 1) * 100;
  return { steps, finalValue: current, netPct, multiplier };
}

export default function PercentageCalculator() {
  const [mode, setMode] = useState<Mode>("of");
  const [a, setA] = useState("20");
  const [b, setB] = useState("150");
  const [sign, setSign] = useState<"up" | "down">("up");
  // Successive mode state
  const [startVal, setStartVal] = useState("100");
  const [changes, setChanges] = useState<string[]>(["20", "-20"]);

  const res = mode === "margin" ? computeMargin(a, b) : mode === "successive" ? null : compute(mode, a, b, sign);
  const succRes = mode === "successive" ? computeSuccessive(startVal, changes) : null;

  return (
    <div className="space-y-6">
      <CalcCard title="Mode">
        <div className="flex flex-wrap gap-2">
          {MODES.map((m) => (
            <button
              key={m.value}
              type="button"
              onClick={() => setMode(m.value)}
              className={
                "rounded-lg border border-brand px-3 py-1.5 text-sm font-medium transition-colors " +
                (mode === m.value
                  ? "bg-brand-accent-gradient text-white shadow-accent"
                  : "bg-white text-brand-ink hover:bg-accent/50")
              }
            >
              {m.label}
            </button>
          ))}
        </div>
      </CalcCard>

      <CalcCard title="Inputs">
        {mode === "of" && (
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="X (percent)">
              <TextInput
                type="number"
                value={a}
                onChange={(e) => setA(e.target.value)}
                placeholder="20"
              />
            </Field>
            <Field label="Y (value)">
              <TextInput
                type="number"
                value={b}
                onChange={(e) => setB(e.target.value)}
                placeholder="150"
              />
            </Field>
          </div>
        )}

        {mode === "isWhat" && (
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="X (part)">
              <TextInput
                type="number"
                value={a}
                onChange={(e) => setA(e.target.value)}
                placeholder="30"
              />
            </Field>
            <Field label="Y (total)">
              <TextInput
                type="number"
                value={b}
                onChange={(e) => setB(e.target.value)}
                placeholder="150"
              />
            </Field>
          </div>
        )}

        {mode === "change" && (
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="X (original / from)">
              <TextInput
                type="number"
                value={a}
                onChange={(e) => setA(e.target.value)}
                placeholder="100"
              />
            </Field>
            <Field label="Y (new / to)">
              <TextInput
                type="number"
                value={b}
                onChange={(e) => setB(e.target.value)}
                placeholder="125"
              />
            </Field>
          </div>
        )}

        {mode === "incrDecr" && (
          <div className="grid gap-4 sm:grid-cols-[1fr_1fr_auto]">
            <Field label="X (percent)">
              <TextInput
                type="number"
                value={a}
                onChange={(e) => setA(e.target.value)}
                placeholder="15"
              />
            </Field>
            <Field label="Y (value)">
              <TextInput
                type="number"
                value={b}
                onChange={(e) => setB(e.target.value)}
                placeholder="200"
              />
            </Field>
            <Field label="Direction">
              <div className="flex gap-1 rounded-lg border border-brand bg-brand-canvas p-1">
                <button
                  type="button"
                  onClick={() => setSign("up")}
                  className={
                    "rounded-md px-3 py-1.5 text-sm font-medium transition-colors " +
                    (sign === "up"
                      ? "bg-brand-accent-gradient text-white shadow-accent"
                      : "text-brand-muted hover:text-brand-ink")
                  }
                >
                  ▲ Increase
                </button>
                <button
                  type="button"
                  onClick={() => setSign("down")}
                  className={
                    "rounded-md px-3 py-1.5 text-sm font-medium transition-colors " +
                    (sign === "down"
                      ? "bg-brand-accent-gradient text-white shadow-accent"
                      : "text-brand-muted hover:text-brand-ink")
                  }
                >
                  ▼ Decrease
                </button>
              </div>
            </Field>
          </div>
        )}

        {mode === "successive" && (
          <div className="space-y-4">
            <Field label="Starting value">
              <TextInput
                type="number"
                value={startVal}
                onChange={(e) => setStartVal(e.target.value)}
                placeholder="100"
              />
            </Field>
            <div>
              <div className="mb-2 flex items-center justify-between">
                <span className="text-sm font-medium text-brand-ink">
                  Percentage changes (use negative for decrease)
                </span>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setChanges([...changes, ""])}
                    className="rounded-lg border border-brand bg-white px-3 py-1 text-xs font-medium text-brand-ink hover:bg-accent/50"
                  >
                    + Add step
                  </button>
                  {changes.length > 1 && (
                    <button
                      type="button"
                      onClick={() => setChanges(changes.slice(0, -1))}
                      className="rounded-lg border border-brand bg-white px-3 py-1 text-xs font-medium text-brand-muted hover:bg-accent/50"
                    >
                      − Remove
                    </button>
                  )}
                </div>
              </div>
              <div className="space-y-2">
                {changes.map((change, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <span className="w-8 shrink-0 text-xs font-medium text-brand-muted">
                      {i + 1}.
                    </span>
                    <TextInput
                      type="number"
                      value={change}
                      onChange={(e) => {
                        const next = [...changes];
                        next[i] = e.target.value;
                        setChanges(next);
                      }}
                      placeholder="e.g. 20 or -15"
                    />
                    <span className="shrink-0 text-xs text-brand-muted">%</span>
                  </div>
                ))}
              </div>
            </div>
            <p className="text-xs text-brand-muted">
              Each step applies to the updated value from the previous step.
              For +20% then −20%: 100 → 120 → 96 (net −4%), not back to 100.
            </p>
          </div>
        )}

        <p className="mt-4 text-xs text-brand-muted">
          <span className="font-semibold text-brand-ink">Formula: </span>
          {mode === "successive"
            ? "Final = Start × Π(1 + rᵢ), Net % = (Multiplier − 1) × 100"
            : res?.formula ?? ""}
        </p>
      </CalcCard>

      <CalcCard title="Result">
        {mode === "successive" && succRes && (
          <>
            <ResultCard
              label="Final value"
              value={fmtNum(succRes.finalValue, 4)}
              sub={`Net change: ${fmtNum(succRes.netPct, 4)}%`}
            />
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="rounded-lg border border-brand bg-brand-canvas p-3">
                <div className="text-xs font-medium text-brand-muted">
                  Net percentage change
                </div>
                <div className="mt-1 text-sm font-semibold text-brand-ink tabular-nums">
                  {fmtNum(succRes.netPct, 4)}%
                </div>
              </div>
              <div className="rounded-lg border border-brand bg-brand-canvas p-3">
                <div className="text-xs font-medium text-brand-muted">
                  Cumulative multiplier
                </div>
                <div className="mt-1 text-sm font-semibold text-brand-ink tabular-nums">
                  {fmtNum(succRes.multiplier, 6)}
                </div>
              </div>
            </div>
            {succRes.steps.length > 0 && (
              <div className="mt-4">
                <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-brand-muted">
                  Step-by-step breakdown
                </div>
                <div className="overflow-hidden rounded-lg border border-brand">
                  <table className="w-full border-collapse text-sm">
                    <thead>
                      <tr className="bg-muted/50 text-left text-xs font-semibold uppercase tracking-wide text-brand-muted">
                        <th className="px-3 py-2">Step</th>
                        <th className="px-3 py-2 text-right">Change</th>
                        <th className="px-3 py-2 text-right">Value after</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border text-brand-ink">
                      {succRes.steps.map((s, i) => (
                        <tr key={i}>
                          <td className="px-3 py-2 font-medium">{i + 1}</td>
                          <td className="px-3 py-2 text-right tabular-nums">
                            {s.pct > 0 ? "+" : ""}{fmtNum(s.pct, 4)}%
                          </td>
                          <td className="px-3 py-2 text-right tabular-nums font-medium">
                            {fmtNum(s.valueAfter, 4)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </>
        )}
        {res && (
          <>
            <ResultCard
              label={MODES.find((m) => m.value === mode)!.short}
              value={res.display}
              sub={res.sub}
            />
            {res.extra && res.extra.length > 0 && (
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {res.extra.map((e) => (
                  <div
                    key={e.label}
                    className="rounded-lg border border-brand bg-brand-canvas p-3"
                  >
                    <div className="text-xs font-medium text-brand-muted">
                      {e.label}
                    </div>
                    <div className="mt-1 text-sm font-semibold text-brand-ink tabular-nums">
                      {e.value}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </CalcCard>

      <ResultActions summaryText="Calnivo calculation result" disabled={false} />

      <ExpandableSection
        title="Compare scenarios"
        subtitle="See how different inputs affect your result"
        badge="A/B"
      >
        <p className="text-sm text-brand-muted">Enter different values above to compare scenarios. Results update automatically.</p>
      </ExpandableSection>

      <LocalHistory calculatorId="percentage" />
    </div>
  );
}
