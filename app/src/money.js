// Money helpers and the budget math. All figures are plain numbers (USD);
// nothing here touches the network.

export function money(n) {
  const v = Number(n) || 0;
  const s = v.toFixed(2);
  return "$" + (s.endsWith(".00") ? s.slice(0, -3) : s);
}

export function pct(part, whole) {
  if (!whole) return 0;
  return Math.round((part / whole) * 100);
}

// The 50/30/20 rule for a given take-home pay.
export function ruleSplit(takeHome) {
  return {
    needs: takeHome * 0.5,
    wants: takeHome * 0.3,
    savings: takeHome * 0.2,
  };
}

export function groupOf(category, plan) {
  const row = plan.find((p) => p.category === category);
  return row ? row.group : "wants";
}

export function sumByCategory(expenses) {
  const out = {};
  for (const e of expenses) out[e.category] = (out[e.category] || 0) + e.amount;
  return out;
}

export function total(expenses) {
  return expenses.reduce((s, e) => s + e.amount, 0);
}

// Months to pay a balance off at a fixed monthly payment, and the total
// interest paid. Returns null when the payment never covers the interest.
export function payoff(balance, apr, payment) {
  const r = apr / 100 / 12;
  if (payment <= balance * r) return null;
  let b = balance;
  let months = 0;
  let interest = 0;
  while (b > 0 && months < 600) {
    const i = b * r;
    interest += i;
    b = b + i - payment;
    months += 1;
  }
  return { months, interest, total: balance + interest };
}

export function monthName(iso) {
  const d = new Date(iso + "T00:00:00Z");
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" });
}

export function payoffDate(months) {
  const d = new Date(Date.UTC(2026, 10, 28));
  d.setUTCMonth(d.getUTCMonth() + months);
  return d.toLocaleDateString("en-US", { month: "long", year: "numeric", timeZone: "UTC" });
}
