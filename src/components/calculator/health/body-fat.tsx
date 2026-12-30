"use client";

import { useState } from "react";
import {
  CalcCard,
  Field,
  TextInput,
  SelectInput,
  ResultCard,
} from "@/components/calculator/CalculatorShell";
import { fmtNum } from "@/lib/format";
import { ResultActions } from "@/components/calculator/ResultActions";
import { ExpandableSection } from "@/components/calculator/ExpandableSection";
import { LocalHistory } from "@/components/calculator/LocalHistory";

type LengthUnit = "cm" | "in";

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

export default function BodyFatCalculator() {
  const [tab, setTab] = useState<"navy" | "covert">("navy");
  const [gender, setGender] = useState<"male" | "female">("male");
  const [age, setAge] = useState("30");
  const [heightCm, setHeightCm] = useState("175");
  const [heightIn, setHeightIn] = useState("69");
  const [heightUnit, setHeightUnit] = useState<LengthUnit>("cm");

  const [neckCm, setNeckCm] = useState("38");
  const [neckIn, setNeckIn] = useState("15");
  const [waistCm, setWaistCm] = useState("85");
  const [waistIn, setWaistIn] = useState("33.5");
  const [hipCm, setHipCm] = useState("95");
  const [hipIn, setHipIn] = useState("37.4");

  const [circUnit, setCircUnit] = useState<LengthUnit>("cm");

  // Covert Bailey state
  const [cbWeightKg, setCbWeightKg] = useState("80");
  const [cbWeightLb, setCbWeightLb] = useState("176");
  const [cbWeightUnit, setCbWeightUnit] = useState<"kg" | "lb">("kg");
  const [cbWaistIn, setCbWaistIn] = useState("33.5");
  const [cbHipsIn, setCbHipsIn] = useState("38");
  const [cbForearmIn, setCbForearmIn] = useState("11");
  const [cbWristIn, setCbWristIn] = useState("7");
  const [cbThighIn, setCbThighIn] = useState("22");
  const [cbCalfIn, setCbCalfIn] = useState("15");

  const toCm = (cm: string, inches: string, unit: LengthUnit) =>
    unit === "cm" ? Number(cm) : Number(inches) * 2.54;

  const heightValCm = toCm(heightCm, heightIn, heightUnit);
  const neckValCm = toCm(neckCm, neckIn, circUnit);
  const waistValCm = toCm(waistCm, waistIn, circUnit);
  const hipValCm = toCm(hipCm, hipIn, circUnit);

  const log10 = (n: number) => Math.log(n) / Math.LN10;

  let bfPct = NaN;
  let bfError = "";

  if (heightValCm > 0 && neckValCm > 0 && waistValCm > 0) {
    if (gender === "male") {
      const diff = waistValCm - neckValCm;
      if (diff > 0) {
        const denom =
          1.0324 -
          0.19077 * log10(diff) +
          0.15456 * log10(heightValCm);
        bfPct = 495 / denom - 450;
      } else {
        bfError = "Waist must be larger than neck circumference.";
      }
    } else {
      const sum = waistValCm + hipValCm - neckValCm;
      if (sum > 0 && hipValCm > 0) {
        const denom =
          1.29579 -
          0.35004 * log10(sum) +
          0.221 * log10(heightValCm);
        bfPct = 495 / denom - 450;
      } else {
        bfError = "Waist + hip must be larger than neck circumference.";
      }
    }
  }

  const adult = Number.isInteger(Number(age)) && Number(age) >= 18;
  if (!adult) {
    bfError = "Enter an adult age in whole years (18 or older).";
  } else if (gender === "female" && !(hipValCm > 0)) {
    bfError = "Enter a positive hip circumference.";
  } else if (!bfError && !(bfPct > 0 && bfPct < 100)) {
    bfError = "Check the measurements and units. These inputs do not give a valid percentage.";
  }
  const hasResult = !bfError;

  // Mass estimates (need weight for lean/fat mass)
  const [weightKg, setWeightKg] = useState("70");
  const [weightLb, setWeightLb] = useState("154");
  const [weightUnit, setWeightUnit] = useState<"kg" | "lb">("kg");
  const weightValKg =
    weightUnit === "kg" ? Number(weightKg) : Number(weightLb) / 2.2046226218;

  // Mass breakdown only valid when weight > 0 and BF% is finite.
  const massValid = isFinite(bfPct) && weightValKg > 0;
  const fatMassKg = massValid ? (bfPct / 100) * weightValKg : NaN;
  const leanMassKg = massValid ? weightValKg - fatMassKg : NaN;

  const fmtMass = (kg: number) =>
    weightUnit === "kg"
      ? `${fmtNum(kg, 1)} kg`
      : `${fmtNum(kg * 2.2046226218, 1)} lb`;

  // All measurements in inches; result IS the body fat percentage
  const cbResult = (() => {
    const cbAge = Number(age);
    const waist = Number(cbWaistIn);
    const hips = Number(cbHipsIn);
    const forearm = Number(cbForearmIn);
    const wrist = Number(cbWristIn);
    const thigh = Number(cbThighIn);
    const calf = Number(cbCalfIn);
    const weightKgVal = cbWeightUnit === "kg" ? Number(cbWeightKg) : Number(cbWeightLb) / 2.2046226218;

    const measurements = gender === "male" ? [waist, forearm] : [thigh, calf];
    if (!adult || ![hips, wrist, weightKgVal, ...measurements].every(
      value => Number.isFinite(value) && value > 0
    )) return null;

    let bf = 0;
    if (gender === "male") {
      if (cbAge <= 30) {
        bf = waist + 0.5 * hips - 3 * forearm - wrist;
      } else {
        bf = waist + 0.5 * hips - 2.7 * forearm - wrist;
      }
    } else {
      if (cbAge <= 30) {
        bf = hips + 0.8 * thigh - 2 * calf - wrist;
      } else {
        bf = hips + thigh - 2 * calf - wrist;
      }
    }

    if (!isFinite(bf) || bf <= 0 || bf >= 100) return null;
    const fatMass = weightKgVal * (bf / 100);
    const leanMass = weightKgVal - fatMass;
    return { bf, fatMass, leanMass, weightKgVal };
  })();

  return (
    <div className="space-y-6">
      {/* Tab toggle */}
      <div className="flex gap-1 rounded-lg border border-brand bg-brand-canvas p-1">
        <button
          type="button"
          onClick={() => setTab("navy")}
          className={
            "flex-1 rounded-md px-3 py-1.5 text-sm font-medium transition-colors " +
            (tab === "navy"
              ? "bg-brand-accent-gradient text-white shadow-accent"
              : "text-brand-muted hover:text-brand-ink")
          }
        >
          U.S. Navy Method
        </button>
        <button
          type="button"
          onClick={() => setTab("covert")}
          className={
            "flex-1 rounded-md px-3 py-1.5 text-sm font-medium transition-colors " +
            (tab === "covert"
              ? "bg-brand-accent-gradient text-white shadow-accent"
              : "text-brand-muted hover:text-brand-ink")
          }
        >
          Covert Bailey Method
        </button>
      </div>

      {tab === "navy" && (
        <>
      <CalcCard title="Your details">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Gender">
            <SelectInput
              value={gender}
              onChange={(e) => setGender(e.target.value as "male" | "female")}
            >
              <option value="male">Male</option>
              <option value="female">Female</option>
            </SelectInput>
          </Field>
          <Field label="Age">
            <TextInput
              type="number"
              min={18}
              value={age}
              onChange={(e) => setAge(e.target.value)}
            />
          </Field>

          <Field label="Height">
            <div className="flex gap-2">
              <UnitToggle
                value={heightUnit}
                onChange={setHeightUnit}
                options={[
                  { value: "cm", label: "cm" },
                  { value: "in", label: "in" },
                ]}
              />
              {heightUnit === "cm" ? (
                <TextInput
                  type="number"
                  min={0}
                  value={heightCm}
                  onChange={(e) => setHeightCm(e.target.value)}
                  placeholder="175"
                />
              ) : (
                <TextInput
                  type="number"
                  min={0}
                  value={heightIn}
                  onChange={(e) => setHeightIn(e.target.value)}
                  placeholder="69"
                />
              )}
            </div>
          </Field>

          <Field label="Weight (for mass breakdown)">
            <div className="flex gap-2">
              <UnitToggle
                value={weightUnit}
                onChange={setWeightUnit}
                options={[
                  { value: "kg", label: "kg" },
                  { value: "lb", label: "lb" },
                ]}
              />
              {weightUnit === "kg" ? (
                <TextInput
                  type="number"
                  min={0}
                  value={weightKg}
                  onChange={(e) => setWeightKg(e.target.value)}
                  placeholder="70"
                />
              ) : (
                <TextInput
                  type="number"
                  min={0}
                  value={weightLb}
                  onChange={(e) => setWeightLb(e.target.value)}
                  placeholder="154"
                />
              )}
            </div>
          </Field>
        </div>

        <div className="mt-4 flex items-center justify-between">
          <div className="text-xs font-semibold uppercase tracking-wide text-brand-muted">
            Circumferences
          </div>
          <UnitToggle
            value={circUnit}
            onChange={setCircUnit}
            options={[
              { value: "cm", label: "cm" },
              { value: "in", label: "in" },
            ]}
          />
        </div>

        <div className="mt-3 grid gap-4 sm:grid-cols-2">
          <Field label="Neck circumference">
            {circUnit === "cm" ? (
              <TextInput
                type="number"
                min={0}
                value={neckCm}
                onChange={(e) => setNeckCm(e.target.value)}
                placeholder="38"
              />
            ) : (
              <TextInput
                type="number"
                min={0}
                value={neckIn}
                onChange={(e) => setNeckIn(e.target.value)}
                placeholder="15"
              />
            )}
          </Field>
          <Field label="Waist circumference" hint={gender === "male" ? "At the navel" : "At the natural waist"}>
            {circUnit === "cm" ? (
              <TextInput
                type="number"
                min={0}
                value={waistCm}
                onChange={(e) => setWaistCm(e.target.value)}
                placeholder="85"
              />
            ) : (
              <TextInput
                type="number"
                min={0}
                value={waistIn}
                onChange={(e) => setWaistIn(e.target.value)}
                placeholder="33.5"
              />
            )}
          </Field>
          {gender === "female" && (
            <Field label="Hip circumference">
              {circUnit === "cm" ? (
                <TextInput
                  type="number"
                  min={0}
                  value={hipCm}
                  onChange={(e) => setHipCm(e.target.value)}
                  placeholder="95"
                />
              ) : (
                <TextInput
                  type="number"
                  min={0}
                  value={hipIn}
                  onChange={(e) => setHipIn(e.target.value)}
                  placeholder="37.4"
                />
              )}
            </Field>
          )}
        </div>
      </CalcCard>

      {bfError && (
        <div role="alert" className="rounded-lg border border-brand bg-accent/40 px-4 py-3 text-sm text-brand-accent-deep">
          {bfError}
        </div>
      )}

      {hasResult && (
        <CalcCard title="Results">
          <ResultCard
            label="Body fat percentage"
            value={`${fmtNum(bfPct, 1)} %`}
            sub="Adult circumference estimate only"
          />

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div className="rounded-lg border border-brand bg-brand-canvas p-3">
              <div className="text-xs font-medium text-brand-muted">Fat mass</div>
              <div className="mt-1 text-sm font-semibold text-brand-ink tabular-nums">
                {fmtMass(fatMassKg)}
              </div>
              <div className="mt-0.5 text-xs text-brand-muted">
                {fmtNum(bfPct, 1)}% of body weight
              </div>
            </div>
            <div className="rounded-lg border border-brand bg-brand-canvas p-3">
              <div className="text-xs font-medium text-brand-muted">Lean mass</div>
              <div className="mt-1 text-sm font-semibold text-brand-ink tabular-nums">
                {fmtMass(leanMassKg)}
              </div>
              <div className="mt-0.5 text-xs text-brand-muted">
                {fmtNum(100 - bfPct, 1)}% of body weight
              </div>
            </div>
          </div>

          <div className="mt-5 rounded-lg border border-brand bg-brand-canvas p-3 text-xs leading-relaxed text-brand-muted">
            <strong className="text-brand-ink">Method:</strong> U.S. Navy
            circumference method. Estimates body fat from height and key
            circumference measurements. Use the abdomen at the navel for the
            male equation. For the female equation use the natural waist and
            the widest part of the hips. These historical equations cannot
            determine medical or military eligibility.
          </div>
        </CalcCard>
      )}
        </>
      )}

      {tab === "covert" && (
        <>
          <CalcCard title="Covert Bailey Inputs">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Gender">
                <SelectInput value={gender} onChange={(e) => setGender(e.target.value as "male" | "female")}>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                </SelectInput>
              </Field>
              <Field label="Age" hint="Determines which equation variant is used (≤30 or >30)">
                <TextInput type="number" min={18} value={age} onChange={(e) => setAge(e.target.value)} className="tabular-nums" />
              </Field>
              <Field label="Body weight">
                <div className="flex items-center gap-2">
                  <TextInput
                    type="number"
                    inputMode="decimal"
                    value={cbWeightUnit === "kg" ? cbWeightKg : cbWeightLb}
                    onChange={(e) => {
                      if (cbWeightUnit === "kg") setCbWeightKg(e.target.value);
                      else setCbWeightLb(e.target.value);
                    }}
                    className="tabular-nums"
                  />
                  <UnitToggle
                    value={cbWeightUnit}
                    onChange={(v) => setCbWeightUnit(v)}
                    options={[{ value: "kg", label: "kg" }, { value: "lb", label: "lb" }]}
                  />
                </div>
              </Field>
            </div>

            <div className="mt-4">
              <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-brand-muted">
                Measurements (inches)
              </div>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {gender === "male" ? (
                  <>
                    <Field label="Waist (at navel)"><TextInput type="number" inputMode="decimal" value={cbWaistIn} onChange={(e) => setCbWaistIn(e.target.value)} className="tabular-nums" /></Field>
                    <Field label="Hips (widest)"><TextInput type="number" inputMode="decimal" value={cbHipsIn} onChange={(e) => setCbHipsIn(e.target.value)} className="tabular-nums" /></Field>
                    <Field label="Forearm (widest)"><TextInput type="number" inputMode="decimal" value={cbForearmIn} onChange={(e) => setCbForearmIn(e.target.value)} className="tabular-nums" /></Field>
                    <Field label="Wrist (narrowest)"><TextInput type="number" inputMode="decimal" value={cbWristIn} onChange={(e) => setCbWristIn(e.target.value)} className="tabular-nums" /></Field>
                  </>
                ) : (
                  <>
                    <Field label="Hips (widest)"><TextInput type="number" inputMode="decimal" value={cbHipsIn} onChange={(e) => setCbHipsIn(e.target.value)} className="tabular-nums" /></Field>
                    <Field label="Thigh (widest)"><TextInput type="number" inputMode="decimal" value={cbThighIn} onChange={(e) => setCbThighIn(e.target.value)} className="tabular-nums" /></Field>
                    <Field label="Calf (widest)"><TextInput type="number" inputMode="decimal" value={cbCalfIn} onChange={(e) => setCbCalfIn(e.target.value)} className="tabular-nums" /></Field>
                    <Field label="Wrist (narrowest)"><TextInput type="number" inputMode="decimal" value={cbWristIn} onChange={(e) => setCbWristIn(e.target.value)} className="tabular-nums" /></Field>
                  </>
                )}
              </div>
            </div>
            <p className="mt-3 text-xs text-brand-muted">
              All measurements in inches. Use a flexible tape measure. Measure
              on your dominant side. This comparison uses the inch-based equation shown below.
              The Navy research cited in the guide applies only to the Navy tab.
            </p>
          </CalcCard>

          {cbResult ? (
            <CalcCard title="Covert Bailey Results">
              <ResultCard
                label="Estimated body fat"
                value={`${fmtNum(cbResult.bf, 1)}%`}
                sub={`${gender === "male" ? "Men" : "Women"} ${Number(age) <= 30 ? "30 or younger" : "over 30"} equation`}
              />
              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                <div className="rounded-lg border border-brand bg-brand-canvas p-3">
                  <div className="text-xs font-medium text-brand-muted">Body fat %</div>
                  <div className="mt-1 text-lg font-semibold text-brand-ink tabular-nums">{fmtNum(cbResult.bf, 1)}%</div>
                </div>
                <div className="rounded-lg border border-brand bg-brand-canvas p-3">
                  <div className="text-xs font-medium text-brand-muted">Fat mass</div>
                  <div className="mt-1 text-lg font-semibold text-brand-ink tabular-nums">
                    {cbWeightUnit === "kg" ? `${fmtNum(cbResult.fatMass, 1)} kg` : `${fmtNum(cbResult.fatMass * 2.2046226218, 1)} lb`}
                  </div>
                </div>
                <div className="rounded-lg border border-brand bg-brand-canvas p-3">
                  <div className="text-xs font-medium text-brand-muted">Lean mass</div>
                  <div className="mt-1 text-lg font-semibold text-brand-ink tabular-nums">
                    {cbWeightUnit === "kg" ? `${fmtNum(cbResult.leanMass, 1)} kg` : `${fmtNum(cbResult.leanMass * 2.2046226218, 1)} lb`}
                  </div>
                </div>
              </div>
              <p className="mt-3 text-xs text-brand-muted">
                {gender === "male"
                  ? Number(age) <= 30
                    ? "Formula: %BF = waist + 0.5×hips − 3×forearm − wrist (men ≤30)"
                    : "Formula: %BF = waist + 0.5×hips − 2.7×forearm − wrist (men >30)"
                  : Number(age) <= 30
                    ? "Formula: %BF = hips + 0.8×thigh − 2×calf − wrist (women ≤30)"
                    : "Formula: %BF = hips + thigh − 2×calf − wrist (women >30)"}
                . Fat mass = weight × BF%, lean mass = weight − fat mass.
                This is a circumference-based estimate, not a substitute for DEXA or hydrostatic weighing.
              </p>
            </CalcCard>
          ) : (
            <div role="alert" className="rounded-lg border border-dashed border-brand bg-white px-4 py-6 text-center text-sm text-brand-muted">
              Enter a whole age of 18 or older, a positive weight and all four measurements in inches. Check that the equation gives a percentage between 0 and 100.
            </div>
          )}
        </>
      )}

      <ResultActions summaryText="Calnivo calculation result" disabled={tab === "covert" ? !cbResult : !hasResult} />

      <ExpandableSection
        title="Compare scenarios"
        subtitle="See how different inputs affect your result"
        badge="A/B"
      >
        <p className="text-sm text-brand-muted">Enter different values above to compare scenarios. Results update automatically.</p>
      </ExpandableSection>

      <LocalHistory calculatorId="body-fat" />
    </div>
  );
}
