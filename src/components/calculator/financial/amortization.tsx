"use client";

import { useMemo, useState } from "react";
import {
  CalcCard,
  Field,
  TextInput,
  ResultCard,
} from "@/components/calculator/CalculatorShell";
import { fmtMoney, fmtNum, fmtPct, parseNum } from "@/lib/format";
import { DataTable } from "./_shared";
import { ResultActions } from "@/components/calculator/ResultActions";
import { ExplainResult } from "@/components/calculator/ExplainResult";
import { ExpandableSection } from "@/components/calculator/ExpandableSection";
import { LocalHistory } from "@/components/calculator/LocalHistory";

const paymentMonth = new Intl.DateTimeFormat("en-US", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

export function formatPaymentMonth(start: Date | null, installment: number) {
  if (!start || !Number.isFinite(start.getTime())) return `Month ${installment}`;
  // A date input represents a calendar date. Anchor on day 1 to avoid month-end rollover.
  const date = new Date(start.getTime());
  date.setUTCMonth(date.getUTCMonth() + installment, 1);
  return paymentMonth.format(date);
}

export default function AmortizationCalculator() {
  const [amount, setAmount] = useState("250000");
  const [rate, setRate] = useState("6.8");
  const [years, setYears] = useState("30");
  const [startDate, setStartDate] = useState("");

  const r = useMemo(() => {
    const P = parseNum(amount);
    const months = parseNum(years) * 12;
    const monthlyRate = parseNum(rate) / 100 / 12;
    let monthly = 0;
    if (months <= 0) {
      monthly = 0;
    } else if (monthlyRate === 0) {
      monthly = P / months;
    } else if (monthlyRate <= -1) {
      monthly = 0;
    } else {
      const f = Math.pow(1 + monthlyRate, months);
      if (!isFinite(f)) {
        monthly = P * monthlyRate; // asymptotic
      } else if (f !== 1) {
        monthly = (P * monthlyRate * f) / (f - 1);
      } else {
        monthly = P / months;
      }
    }
    if (!isFinite(monthly)) monthly = 0;
    const safeMonths = Math.min(months, 1200); // cap schedule iterations to avoid runaway loops
    const schedule: {
      month: number;
      date: string;
      principal: number;
      interest: number;
      balance: number;
    }[] = [];
    let balance = P;
    const start = startDate ? new Date(startDate) : null;
    for (let i = 1; i <= safeMonths && balance > 0.005; i++) {
      const interest = balance * monthlyRate;
      let principal = monthly - interest;
      if (principal > balance) principal = balance;
      balance = Math.max(0, balance - principal);
      schedule.push({
        month: i,
        date: formatPaymentMonth(start, i),
        principal,
        interest,
        balance,
      });
    }
    const totalPaid = monthly * months;
    const totalInterest = totalPaid - P;
    return { P, months, monthly, totalPaid, totalInterest, schedule };
  }, [amount, rate, years, startDate]);

  const rows = r.schedule.map((s) => [
    s.month,
    s.date,
    fmtMoney(s.principal),
    fmtMoney(s.interest),
    fmtMoney(s.balance),
  ]);

  return (
    <div className="space-y-4">
      <div className="grid gap-4 lg:grid-cols-[1fr_1fr]">
        <CalcCard title="Loan Inputs">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <Field label="Loan Amount">
              <TextInput
                type="text"
                inputMode="decimal"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
              />
            </Field>
            <Field label="Interest Rate (% / yr)">
              <TextInput
                type="text"
                inputMode="decimal"
                value={rate}
                onChange={(e) => setRate(e.target.value)}
              />
            </Field>
            <Field label="Term (years)">
              <TextInput
                type="text"
                inputMode="decimal"
                value={years}
                onChange={(e) => setYears(e.target.value)}
              />
            </Field>
            <Field label="Start Date (optional)">
              <TextInput
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
              />
            </Field>
          </div>
        </CalcCard>

        <div className="space-y-4">
          <ResultCard
            label="Monthly Payment"
            value={fmtMoney(r.monthly)}
            sub={`${fmtNum(r.months, 0)} payments • ${fmtMoney(r.totalPaid)} total`}
          />
          <div className="grid grid-cols-2 gap-3">
            <ResultCard
              label="Total Interest"
              value={fmtMoney(r.totalInterest)}
              highlight={false}
            />
            <ResultCard
              label="Interest / Principal"
              value={r.P > 0 ? fmtPct((r.totalInterest / r.P) * 100) : "0%"}
              highlight={false}
            />
          </div>
        </div>
      </div>

      <CalcCard title="Amortization Schedule">
        <DataTable
          headers={["#", "Date", "Principal", "Interest", "Balance"]}
          rows={rows}
        />
      </CalcCard>

      <ResultActions summaryText="Calnivo calculation result" disabled={false} />

      <ExpandableSection
        title="Compare scenarios"
        subtitle="See how different inputs affect your result"
        badge="A/B"
      >
        <p className="text-sm text-brand-muted">Enter different values above to compare scenarios. Results update automatically.</p>
      </ExpandableSection>

      <LocalHistory calculatorId="amortization" />
    </div>
  );
}
