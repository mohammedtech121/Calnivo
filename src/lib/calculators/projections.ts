// Accept ordinary decimal input, including grouped dollars, without treating
// blanks, incomplete edits or malformed numbers as zero.
function decimal(text: string, unit?: "$" | "%") {
  let value = text.trim();
  if (unit === "$") value = value.replace(/^\$\s*/, "");
  if (unit === "%") value = value.replace(/\s*%$/, "");
  if (!/^[+-]?(?:(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.\d*)?|\.\d+)$/.test(value)) return NaN;
  return Number(value.replaceAll(",", ""));
}

export function investmentProjection(initial: string, monthly: string, years: string, rate: string) {
  const start = decimal(initial, "$");
  const deposit = decimal(monthly, "$");
  const duration = decimal(years) * 12;
  const months = Math.round(duration);
  const r = decimal(rate, "%") / 1200;
  if (![start, deposit, duration, r].every(Number.isFinite) ||
      start < 0 || deposit < 0 || duration < 0 || r <= -1 ||
      !Number.isSafeInteger(months) || Math.abs(duration - months) > 1e-6) return null;

  // Deposits occur after each month's return. expm1 retains precision near 0%.
  function balanceAt(m: number) {
    if (r === 0) return start + deposit * m;
    const exponent = m * Math.log1p(r);
    return start * Math.exp(exponent) + deposit * (Math.expm1(exponent) / r);
  }
  const fv = balanceAt(months);
  const invested = start + deposit * months;
  if (!Number.isFinite(fv) || !Number.isFinite(invested)) return null;

  // Bound chart size without truncating its time horizon.
  const intervals = Math.min(months, 100);
  const chart = Array.from({ length: intervals + 1 }, (_, index) =>
    index === intervals ? fv : balanceAt(Math.round(months * (index / intervals))),
  );
  const durationLabel = months % 12 === 0
    ? `${months / 12} ${months === 12 ? "year" : "years"}`
    : `${months} ${months === 1 ? "month" : "months"}`;
  return { months, durationLabel, fv, invested, earnings: fv - invested, chart };
}

export function inflationProjection(amount: string, years: string, rate: string) {
  const a = decimal(amount, "$");
  const n = decimal(years);
  const i = decimal(rate, "%") / 100;
  if (![a, n, i].every(Number.isFinite) || a < 0 || n < 0 || i <= -1) return null;
  const factor = (1 + i) ** n;
  const futureCost = a * factor;
  const purchasingPower = a / factor;
  const realValueLoss = (1 - 1 / factor) * 100;
  if (![factor, futureCost, purchasingPower, realValueLoss].every(Number.isFinite)) return null;
  return { a, n, i, futureCost, purchasingPower, realValueLoss };
}
