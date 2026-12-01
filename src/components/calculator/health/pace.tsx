"use client";

import { useState } from "react";
import {
  CalcCard,
  Field,
  TextInput,
  ResultCard,
} from "@/components/calculator/CalculatorShell";
import { fmtNum, parseNum, clamp } from "@/lib/format";
import { ResultActions } from "@/components/calculator/ResultActions";
import { ExplainResult } from "@/components/calculator/ExplainResult";
import { ExpandableSection } from "@/components/calculator/ExpandableSection";
import { LocalHistory } from "@/components/calculator/LocalHistory";

type SolveMode = "pace" | "time" | "distance" | "negsplit";
type DistanceUnit = "km" | "mi";

const MI_PER_KM = 0.6213711922;

const RACE_DISTANCES: { label: string; km: number }[] = [
  { label: "5K", km: 5 },
  { label: "10K", km: 10 },
  { label: "Half Marathon", km: 21.0975 },
  { label: "Marathon", km: 42.195 },
  { label: "Custom", km: 0 },
];

function parseDurationToSeconds(input: string): number {
  const s = input.trim();
  if (!s) return 0;
  // supports "hh:mm:ss", "mm:ss", "mm", or seconds as a plain number
  if (s.includes(":")) {
    const parts = s.split(":").map((p) => parseNum(p));
    if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2];
    if (parts.length === 2) return parts[0] * 60 + parts[1];
    if (parts.length === 1) return parts[0];
  }
  return parseNum(s); // raw seconds if no colon; treat as minutes if user types like "5"
}

function formatDuration(seconds: number): string {
  if (!isFinite(seconds) || seconds <= 0) return "—";
  const s = Math.round(seconds);
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  const mm = String(m).padStart(2, "0");
  const ss = String(sec).padStart(2, "0");
  return h > 0 ? `${h}:${mm}:${ss}` : `${m}:${ss}`;
}

function formatPace(secondsPerUnit: number): string {
  if (!isFinite(secondsPerUnit) || secondsPerUnit <= 0) return "—";
  const total = Math.round(secondsPerUnit);
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

function UnitToggle<T extends string>({
  value,
  onChange,
  options,
}: {
  value: T;
  onChange: (v: T) => void;
  options: { value: T; label: string }[];
}) {
  return (
    <div className="flex shrink-0 rounded-lg border border-brand bg-brand-canvas p-0.5">
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          onClick={() => onChange(o.value)}
          className={
            "rounded-md px-3 py-1.5 text-sm font-medium transition-colors " +
            (value === o.value
              ? "bg-white text-brand-ink shadow-sm"
              : "text-brand-muted hover:text-brand-ink")
          }
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

function ModeToggle({
  mode,
  setMode,
}: {
  mode: SolveMode;
  setMode: (m: SolveMode) => void;
}) {
  const modes: { value: SolveMode; label: string }[] = [
    { value: "pace", label: "Distance + Time → Pace" },
    { value: "time", label: "Distance + Pace → Time" },
    { value: "distance", label: "Time + Pace → Distance" },
    { value: "negsplit", label: "Negative Split Planner" },
  ];
  return (
    <div className="flex flex-wrap gap-1 rounded-lg border border-brand bg-brand-canvas p-1">
      {modes.map((m) => (
        <button
          key={m.value}
          type="button"
          onClick={() => setMode(m.value)}
          className={
            "flex-1 rounded-md px-3 py-1.5 text-xs font-medium transition-colors sm:text-sm " +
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

export default function PaceCalculator() {
  const [mode, setMode] = useState<SolveMode>("pace");
  const [unit, setUnit] = useState<DistanceUnit>("km");

  const [distance, setDistance] = useState("10");
  const [timeStr, setTimeStr] = useState("00:50:00");
  const [paceStr, setPaceStr] = useState("5:00");

  // Negative split mode state
  const [racePreset, setRacePreset] = useState("10K");
  const [nsDistance, setNsDistance] = useState("10");
  const [nsGoalTime, setNsGoalTime] = useState("00:50:00");
  const [nsSplitPct, setNsSplitPct] = useState("2");
  const [nsUnit, setNsUnit] = useState<DistanceUnit>("km");

  const distKm =
    unit === "km" ? parseNum(distance) : parseNum(distance) / MI_PER_KM;
  const totalSeconds = parseDurationToSeconds(timeStr);

  // Pace string -> seconds per km
  const paceSecondsPerKm = (() => {
    const parts = paceStr.trim().split(":").map((p) => parseNum(p));
    if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2];
    if (parts.length === 2) return parts[0] * 60 + parts[1];
    return parts[0] * 60; // treat as min if single number
  })();

  // Compute the unknown depending on mode
  const computed = (() => {
    if (mode === "pace") {
      // pace = time / distance
      if (distKm <= 0 || totalSeconds <= 0) return null;
      const secPerKm = totalSeconds / distKm;
      const secPerUnit = unit === "km" ? secPerKm : secPerKm / MI_PER_KM;
      const speed = distKm / (totalSeconds / 3600); // km/h
      const speedMph = speed * MI_PER_KM;
      return {
        pacePerUnit: secPerUnit,
        speedKmH: speed,
        speedMph: speedMph,
        outDistance: distKm,
        outSeconds: totalSeconds,
      };
    }
    if (mode === "time") {
      // time = pace × distance
      if (distKm <= 0 || paceSecondsPerKm <= 0) return null;
      const totalSec = paceSecondsPerKm * distKm;
      const secPerUnit =
        unit === "km" ? paceSecondsPerKm : paceSecondsPerKm / MI_PER_KM;
      const speed = distKm / (totalSec / 3600);
      return {
        pacePerUnit: secPerUnit,
        speedKmH: speed,
        speedMph: speed * MI_PER_KM,
        outDistance: distKm,
        outSeconds: totalSec,
      };
    }
    // distance = time / pace
    if (totalSeconds <= 0 || paceSecondsPerKm <= 0) return null;
    const dKm = totalSeconds / paceSecondsPerKm;
    const secPerUnit =
      unit === "km" ? paceSecondsPerKm : paceSecondsPerKm / MI_PER_KM;
    const speed = dKm / (totalSeconds / 3600);
    return {
      pacePerUnit: secPerUnit,
      speedKmH: speed,
      speedMph: speed * MI_PER_KM,
      outDistance: dKm,
      outSeconds: totalSeconds,
    };
  })();

  // Negative split computation
  // Definition: p = % by which first-half time exceeds second-half time
  // T1/T2 = 1 + p, so T2 = T/(2+p), T1 = T(1+p)/(2+p)
  const negSplit = (() => {
    if (mode !== "negsplit") return null;
    const dist = nsUnit === "km" ? parseNum(nsDistance) : parseNum(nsDistance) / MI_PER_KM;
    const T = parseDurationToSeconds(nsGoalTime);
    const p = parseNum(nsSplitPct) / 100;
    if (dist <= 0 || T <= 0) return null;

    const T2 = T / (2 + p);          // second half time
    const T1 = T * (1 + p) / (2 + p); // first half time
    const halfDist = dist / 2;

    const pace1 = T1 / halfDist;  // sec per km, first half
    const pace2 = T2 / halfDist;  // sec per km, second half

    return { T1, T2, T, p, halfDist, pace1, pace2, dist };
  })();

  const speedLabel = unit === "km" ? "km/h" : "mph";
  const speedVal = unit === "km" ? computed?.speedKmH : computed?.speedMph;
  const paceLabel = `min/${unit}`;

  // Split times (every 1 unit, up to distance)
  const splitCount = computed
    ? Math.min(20, Math.max(1, Math.floor(computed.outDistance)))
    : 0;
  const splits = computed
    ? Array.from({ length: splitCount }, (_, i) => {
        const splitDist = i + 1;
        // Pace (seconds per km) — uniform across all splits.
        const pacePerKm =
          mode === "pace"
            ? distKm > 0
              ? totalSeconds / distKm
              : 0
            : mode === "time"
              ? paceSecondsPerKm
              : computed.outDistance > 0
                ? computed.outSeconds / computed.outDistance
                : 0;
        // Cumulative time at splitDist = pace × distance.
        const splitSeconds = pacePerKm * splitDist;
        return { km: splitDist, seconds: splitSeconds };
      })
    : [];

  return (
    <div className="space-y-6">
      <CalcCard title="Solve for">
        <ModeToggle mode={mode} setMode={setMode} />
        <div className="mt-4">
          <Field label="Distance unit">
            <div className="flex gap-2">
              <UnitToggle
                value={unit}
                onChange={setUnit}
                options={[
                  { value: "km", label: "kilometres (km)" },
                  { value: "mi", label: "miles (mi)" },
                ]}
              />
            </div>
          </Field>
        </div>
      </CalcCard>

      <CalcCard title="Your details">
        <div className="grid gap-4 sm:grid-cols-2">
          {mode !== "distance" && (
            <Field label={`Distance (${unit})`}>
              <TextInput
                type="number"
                min={0}
                step="0.01"
                value={distance}
                onChange={(e) => setDistance(e.target.value)}
                placeholder="10"
              />
            </Field>
          )}

          {mode === "pace" && (
            <Field
              label="Time"
              hint="Format: hh:mm:ss or mm:ss"
            >
              <TextInput
                type="text"
                value={timeStr}
                onChange={(e) => setTimeStr(e.target.value)}
                placeholder="00:50:00"
              />
            </Field>
          )}

          {mode === "time" && (
            <Field label={`Pace (min/${unit})`} hint="Format: mm:ss">
              <TextInput
                type="text"
                value={paceStr}
                onChange={(e) => setPaceStr(e.target.value)}
                placeholder="5:00"
              />
            </Field>
          )}

          {mode === "distance" && (
            <>
              <Field label="Time" hint="Format: hh:mm:ss or mm:ss">
                <TextInput
                  type="text"
                  value={timeStr}
                  onChange={(e) => setTimeStr(e.target.value)}
                  placeholder="00:50:00"
                />
              </Field>
              <Field label={`Pace (min/${unit})`} hint="Format: mm:ss">
                <TextInput
                  type="text"
                  value={paceStr}
                  onChange={(e) => setPaceStr(e.target.value)}
                  placeholder="5:00"
                />
              </Field>
            </>
          )}
        </div>
      </CalcCard>

      {computed ? (
        <CalcCard title="Results">
          <ResultCard
            label={
              mode === "pace"
                ? `Pace per ${unit}`
                : mode === "time"
                  ? "Total time"
                  : `Distance covered`
            }
            value={
              mode === "pace"
                ? `${formatPace(computed.pacePerUnit)} ${paceLabel}`
                : mode === "time"
                  ? formatDuration(computed.outSeconds)
                  : `${fmtNum(unit === "km" ? computed.outDistance : computed.outDistance * MI_PER_KM, 2)} ${unit}`
            }
            sub={`Speed ${fmtNum(speedVal ?? 0, 2)} ${speedLabel}`}
          />

          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            <div className="rounded-lg border border-brand bg-brand-canvas p-3">
              <div className="text-xs font-medium text-brand-muted">
                Pace per {unit}
              </div>
              <div className="mt-1 text-sm font-semibold text-brand-ink tabular-nums">
                {formatPace(computed.pacePerUnit)} {paceLabel}
              </div>
            </div>
            <div className="rounded-lg border border-brand bg-brand-canvas p-3">
              <div className="text-xs font-medium text-brand-muted">
                Speed
              </div>
              <div className="mt-1 text-sm font-semibold text-brand-ink tabular-nums">
                {fmtNum(speedVal ?? 0, 2)} {speedLabel}
              </div>
            </div>
            <div className="rounded-lg border border-brand bg-brand-canvas p-3">
              <div className="text-xs font-medium text-brand-muted">
                {mode === "distance" ? "Distance" : "Total time"}
              </div>
              <div className="mt-1 text-sm font-semibold text-brand-ink tabular-nums">
                {mode === "distance"
                  ? `${fmtNum(
                      unit === "km"
                        ? computed.outDistance
                        : computed.outDistance * MI_PER_KM,
                      2,
                    )} ${unit}`
                  : formatDuration(computed.outSeconds)}
              </div>
            </div>
          </div>

          {splits.length > 0 && (
            <div className="mt-6">
              <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-brand-muted">
                Split times (cumulative)
              </div>
              <div className="overflow-hidden rounded-lg border border-brand">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-muted/50 text-left text-brand-muted">
                      <th className="px-3 py-2 font-medium">{unit}</th>
                      <th className="px-3 py-2 text-right font-medium">Time</th>
                      <th className="px-3 py-2 text-right font-medium">Lap</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border text-brand-ink">
                    {splits.map((s, i) => {
                      const lapSec =
                        i === 0
                          ? s.seconds
                          : s.seconds - splits[i - 1].seconds;
                      return (
                        <tr key={s.km}>
                          <td className="px-3 py-2 font-medium tabular-nums">
                            {s.km} {unit}
                          </td>
                          <td className="px-3 py-2 text-right tabular-nums">
                            {formatDuration(s.seconds)}
                          </td>
                          <td className="px-3 py-2 text-right text-brand-muted tabular-nums">
                            {formatDuration(lapSec)}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </CalcCard>
      ) : mode === "negsplit" ? null : (
        <div className="rounded-lg border border-dashed border-brand bg-white px-4 py-6 text-center text-sm text-brand-muted">
          Enter all required fields above to compute your {mode}.
        </div>
      )}

      {mode === "negsplit" && (
        <>
          <CalcCard title="Negative Split Inputs">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Race distance preset">
                <select
                  value={racePreset}
                  onChange={(e) => {
                    setRacePreset(e.target.value);
                    const preset = RACE_DISTANCES.find((r) => r.label === e.target.value);
                    if (preset && preset.km > 0) {
                      setNsDistance(nsUnit === "km" ? String(preset.km) : String(preset.km * MI_PER_KM));
                    }
                  }}
                  className="w-full rounded-lg border border-brand bg-white px-3 py-2 text-sm text-brand-ink outline-none transition-all focus:border-brand-accent focus:ring-2 focus:ring-brand-accent/20"
                >
                  {RACE_DISTANCES.map((r) => (
                    <option key={r.label} value={r.label}>{r.label}</option>
                  ))}
                </select>
              </Field>
              <Field label={`Distance (${nsUnit})`}>
                <TextInput
                  type="number"
                  inputMode="decimal"
                  value={nsDistance}
                  onChange={(e) => setNsDistance(e.target.value)}
                  className="tabular-nums"
                />
              </Field>
              <Field label="Goal finish time (hh:mm:ss or mm:ss)">
                <TextInput
                  type="text"
                  value={nsGoalTime}
                  onChange={(e) => setNsGoalTime(e.target.value)}
                  placeholder="e.g. 00:50:00"
                  className="tabular-nums"
                />
              </Field>
              <Field label="Negative split %" hint="2% = first half 2% slower than second half">
                <TextInput
                  type="number"
                  inputMode="decimal"
                  value={nsSplitPct}
                  onChange={(e) => setNsSplitPct(e.target.value)}
                  placeholder="e.g. 2"
                  className="tabular-nums"
                />
              </Field>
            </div>
            <div className="mt-3 flex items-center gap-3">
              <span className="text-xs text-brand-muted">Unit:</span>
              <UnitToggle
                value={nsUnit}
                onChange={(v) => setNsUnit(v)}
                options={[{ value: "km", label: "km" }, { value: "mi", label: "mi" }]}
              />
            </div>
            <p className="mt-3 text-xs text-brand-muted">
              Definition: the negative split % is the amount by which the first-half
              time exceeds the second-half time. At 0%, both halves are equal. At 2%,
              the first half is 2% slower than the second. 1–3% is a common starting range.
            </p>
          </CalcCard>

          {negSplit && (
            <CalcCard title="Negative Split Results">
              <div className="grid gap-3 sm:grid-cols-2">
                <ResultCard
                  label="First-half time (slower)"
                  value={formatDuration(negSplit.T1)}
                  sub={`Pace ${formatPace(negSplit.pace1)}/${nsUnit}`}
                />
                <ResultCard
                  label="Second-half time (faster)"
                  value={formatDuration(negSplit.T2)}
                  sub={`Pace ${formatPace(negSplit.pace2)}/${nsUnit}`}
                  highlight={false}
                />
              </div>
              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                <div className="rounded-lg border border-brand bg-brand-canvas p-3">
                  <div className="text-xs font-medium text-brand-muted">Total time</div>
                  <div className="mt-1 text-sm font-semibold text-brand-ink tabular-nums">
                    {formatDuration(negSplit.T)}
                  </div>
                </div>
                <div className="rounded-lg border border-brand bg-brand-canvas p-3">
                  <div className="text-xs font-medium text-brand-muted">Halfway clock time</div>
                  <div className="mt-1 text-sm font-semibold text-brand-ink tabular-nums">
                    {formatDuration(negSplit.T1)}
                  </div>
                </div>
                <div className="rounded-lg border border-brand bg-brand-canvas p-3">
                  <div className="text-xs font-medium text-brand-muted">Split difference</div>
                  <div className="mt-1 text-sm font-semibold text-emerald-600 tabular-nums">
                    −{formatDuration(negSplit.T1 - negSplit.T2)}
                  </div>
                </div>
              </div>
              <p className="mt-3 text-xs text-brand-muted">
                T₁ = T × (1 + p) / (2 + p), T₂ = T / (2 + p). The second half
                pace is faster by definition. Verify T₁ + T₂ = T after rounding.
              </p>
            </CalcCard>
          )}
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

      <LocalHistory calculatorId="pace" />
    </div>
  );
}
