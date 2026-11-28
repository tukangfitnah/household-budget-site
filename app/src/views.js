// The pages. Each view is a function of the current state that returns its
// HTML; main.js mounts it and wires the controls. Every page shows real
// figures from the sample household, and every control does what it says.

import { money, pct, ruleSplit, sumByCategory, total, payoff, payoffDate, monthName } from "./money.js";
import { barChart, donut } from "./charts.js";

function esc(s) {
  return String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function groupTotals(plan, spent) {
  const out = { needs: 0, wants: 0, savings: 0 };
  for (const p of plan) out[p.group] += spent[p.category] || 0;
  return out;
}

export function dashboard(state) {
  const { plan, expenses, bills, goals, takeHome } = state;
  const spent = sumByCategory(expenses);
  const spentTotal = total(expenses);
  const remaining = takeHome - spentTotal;
  const groups = groupTotals(plan, spent);
  const saved = plan.find((p) => p.category === "Savings").planned;
  const unpaid = bills.filter((b) => !b.paid);
  const rows = plan
    .filter((p) => p.category !== "Savings")
    .map((p) => ({ label: p.category, value: spent[p.category] || 0, note: `of ${money(p.planned)} planned` }))
    .sort((a, b) => b.value - a.value);
  return `
  <section class="hero">
    <h2>November at a glance</h2>
    <p class="lede">${esc(state.household.name)} · take-home pay ${money(takeHome)} a month · 28 days into November</p>
    <div class="stat-grid">
      <div class="stat"><span class="stat-label">Take-home pay</span><span class="stat-value">${money(takeHome)}</span></div>
      <div class="stat"><span class="stat-label">Spent so far</span><span class="stat-value">${money(spentTotal)}</span></div>
      <div class="stat"><span class="stat-label">Left this month</span><span class="stat-value good">${money(remaining)}</span></div>
      <div class="stat"><span class="stat-label">Planned savings</span><span class="stat-value">${money(saved)}</span></div>
    </div>
  </section>
  <div class="two-col">
    <section class="panel">
      <h3>Where the money went</h3>
      ${donut([
        { label: "Needs", value: groups.needs, color: "#2f6f4f" },
        { label: "Wants", value: groups.wants, color: "#d9a441" },
        { label: "Savings", value: groups.savings || saved, color: "#476b6b" },
      ])}
      <p class="hint">Needs ${pct(groups.needs, takeHome)}% · Wants ${pct(groups.wants, takeHome)}% · Savings ${pct(saved, takeHome)}% of take-home pay. The 50/30/20 rule aims for 50 / 30 / 20.</p>
    </section>
    <section class="panel">
      <h3>Spending by category</h3>
      ${barChart(rows)}
    </section>
  </div>
  <div class="two-col">
    <section class="panel">
      <h3>Bills still to pay</h3>
      ${unpaid.length === 0 ? `<p class="ok">All November bills are paid.</p>` : `<ul class="bill-list">${unpaid.map((b) => `<li><span>${esc(b.name)} — due Nov ${b.due}</span><strong>${money(b.amount)}</strong></li>`).join("")}</ul>`}
      <p><a class="link-btn" href="#/bills">See all bills and subscriptions →</a></p>
    </section>
    <section class="panel">
      <h3>Savings goals</h3>
      ${goals.map((g) => `<div class="goal-mini"><div class="goal-head"><span>${esc(g.name)}</span><span>${money(g.saved)} of ${money(g.target)}</span></div><div class="progress"><span style="width:${Math.min(100, pct(g.saved, g.target))}%"></span></div></div>`).join("")}
      <p><a class="link-btn" href="#/goals">Open savings goals →</a></p>
    </section>
  </div>`;
}

export function planner(state) {
  const { plan, takeHome } = state;
  const rule = ruleSplit(takeHome);
  const groups = { needs: 0, wants: 0, savings: 0 };
  for (const p of plan) groups[p.group] += p.planned;
  const verdict = (planned, target) => {
    const d = planned - target;
    if (d === 0) return `<span class="tag ok">On target</span>`;
    if (d > 0) return `<span class="tag over">${money(d)} over</span>`;
    return `<span class="tag under">${money(-d)} under</span>`;
  };
  return `
  <section class="hero">
    <h2>Budget planner</h2>
    <p class="lede">Plan the month before it happens. The 50/30/20 rule is the starting point — needs half, wants three-tenths, savings a fifth — then adjust each line to fit your household.</p>
    <label class="inline-field">Monthly take-home pay <input id="take-home" type="number" min="0" step="10" value="${takeHome}"> <button class="btn" data-action="set-take-home">Update</button></label>
  </section>
  <div class="three-col">
    ${["needs", "wants", "savings"].map((g) => `
    <section class="panel">
      <h3>${g[0].toUpperCase() + g.slice(1)} — ${g === "needs" ? "50%" : g === "wants" ? "30%" : "20%"}</h3>
      <p class="big">${money(groups[g])} <span class="muted">planned of ${money(rule[g])} target</span></p>
      ${verdict(groups[g], rule[g])}
    </section>`).join("")}
  </div>
  <section class="panel">
    <h3>Monthly plan, by category</h3>
    <table class="plan-table">
      <thead><tr><th>Category</th><th>Group</th><th>Planned</th><th>What it's for</th><th></th></tr></thead>
      <tbody>
      ${plan.map((p, i) => `<tr>
        <td><strong>${esc(p.category)}</strong></td>
        <td>${p.group}</td>
        <td><input class="num" type="number" min="0" step="5" value="${p.planned}" data-plan="${i}" aria-label="Planned ${esc(p.category)}"></td>
        <td class="muted">${esc(p.note)}</td>
        <td><button class="btn small" data-action="save-plan" data-idx="${i}">Save</button></td>
      </tr>`).join("")}
      </tbody>
    </table>
    <p class="hint">Total planned: <strong>${money(plan.reduce((s, p) => s + p.planned, 0))}</strong> of ${money(takeHome)} take-home pay. Anything unplanned is unassigned money — give it a job.</p>
    <p><a class="link-btn" href="#/expenses">Track what you actually spend →</a></p>
  </section>`;
}

export function expensesView(state, filter) {
  const { expenses, plan } = state;
  const cats = ["All", ...plan.map((p) => p.category)];
  const list = expenses
    .filter((e) => filter === "All" || e.category === filter)
    .slice()
    .sort((a, b) => (a.date < b.date ? 1 : -1));
  const spent = sumByCategory(expenses);
  return `
  <section class="hero">
    <h2>Expense tracker</h2>
    <p class="lede">Every dollar out, in one list. Add an expense as it happens and the totals update at once.</p>
    <form id="add-expense" class="add-form">
      <input name="title" required placeholder="What was it? e.g. Weekly groceries" aria-label="Expense description">
      <input name="amount" type="number" min="0.01" step="0.01" required placeholder="Amount" aria-label="Amount">
      <select name="category" aria-label="Category">${plan.map((p) => `<option>${p.category}</option>`).join("")}</select>
      <input name="date" type="date" value="2026-11-28" required aria-label="Date">
      <button class="btn" type="submit">Add expense</button>
    </form>
  </section>
  <section class="panel">
    <div class="filter-row">
      <label>Category <select id="expense-filter">${cats.map((c) => `<option${c === filter ? " selected" : ""}>${c}</option>`).join("")}</select></label>
      <span class="summary-line">${list.length} expenses · ${money(total(list))} in this view · ${money(total(expenses))} spent in November</span>
    </div>
    <table class="exp-table">
      <thead><tr><th>Date</th><th>What</th><th>Category</th><th class="r">Amount</th><th></th></tr></thead>
      <tbody>
      ${list.map((e, i) => `<tr>
        <td>${monthName(e.date)}</td>
        <td>${esc(e.title)}</td>
        <td>${esc(e.category)}</td>
        <td class="r"><strong>${money(e.amount)}</strong></td>
        <td><button class="btn small danger" data-action="del-expense" data-title="${esc(e.title)}" data-date="${e.date}">Delete</button></td>
      </tr>`).join("")}
      </tbody>
    </table>
    <h3>Spent vs planned</h3>
    ${barChart(plan.filter((p) => p.category !== "Savings").map((p) => ({ label: p.category, value: spent[p.category] || 0, note: `of ${money(p.planned)}` })))}
  </section>`;
}

export function billsView(state) {
  const { bills, subscriptions } = state;
  const monthlyBills = bills.reduce((s, b) => s + b.amount, 0);
  const monthlySubs = subscriptions.filter((s) => s.status === "active").reduce((s, x) => s + x.amount, 0);
  return `
  <section class="hero">
    <h2>Bills &amp; subscriptions</h2>
    <p class="lede">Everything that repeats, in one place. Tick a bill off when it's paid; cancel a subscription you no longer use and the monthly total drops at once.</p>
    <div class="stat-grid">
      <div class="stat"><span class="stat-label">Bills this month</span><span class="stat-value">${money(monthlyBills)}</span></div>
      <div class="stat"><span class="stat-label">Subscriptions</span><span class="stat-value">${money(monthlySubs)}<small> /mo</small></span></div>
      <div class="stat"><span class="stat-label">Unpaid bills</span><span class="stat-value">${bills.filter((b) => !b.paid).length}</span></div>
    </div>
  </section>
  <div class="two-col">
    <section class="panel">
      <h3>Monthly bills</h3>
      <ul class="bill-list big">
      ${bills.map((b, i) => `<li>
        <label class="bill-check"><input type="checkbox" data-action="toggle-bill" data-idx="${i}"${b.paid ? " checked" : ""}> <span>${esc(b.name)} — due Nov ${b.due}</span></label>
        <strong>${money(b.amount)}</strong> <span class="tag ${b.paid ? "ok" : "over"}">${b.paid ? "Paid" : "Due"}</span>
      </li>`).join("")}
      </ul>
    </section>
    <section class="panel">
      <h3>Subscriptions</h3>
      <ul class="bill-list big">
      ${subscriptions.map((s, i) => `<li>
        <span>${esc(s.name)} <span class="muted">· ${s.period}</span></span>
        <strong>${s.amount ? money(s.amount) : "—"}</strong>
        ${s.status === "active"
          ? `<button class="btn small" data-action="cancel-sub" data-idx="${i}">Cancel</button>`
          : `<span class="tag">Cancelled</span>`}
      </li>`).join("")}
      </ul>
      <p class="hint">Cancelling the meal kit already saves this household ${money(0)} — it was cancelled last month. Check the list every month: a forgotten $11 subscription is $132 a year.</p>
    </section>
  </div>`;
}

export function goalsView(state) {
  const { goals } = state;
  const monthlySave = 970;
  return `
  <section class="hero">
    <h2>Savings goals</h2>
    <p class="lede">Name the goal, set the number, watch the bar move. This household saves ${money(monthlySave)} a month toward these three goals.</p>
  </section>
  <div class="goal-grid">
  ${goals.map((g, i) => {
    const left = g.target - g.saved;
    const months = Math.max(0, Math.ceil(left / 320));
    return `<section class="panel goal-card">
      <h3>${esc(g.name)}</h3>
      <p class="muted">${esc(g.note)}</p>
      <p class="big">${money(g.saved)} <span class="muted">of ${money(g.target)}</span></p>
      <div class="progress tall"><span style="width:${Math.min(100, pct(g.saved, g.target))}%"></span></div>
      <p>${pct(g.saved, g.target)}% there · ${money(left)} to go · about ${months} month${months === 1 ? "" : "s"} at $320 a month</p>
      <div class="goal-actions">
        <button class="btn small" data-action="add-goal" data-idx="${i}" data-amt="50">+ $50</button>
        <button class="btn small" data-action="add-goal" data-idx="${i}" data-amt="100">+ $100</button>
        <button class="btn small" data-action="add-goal" data-idx="${i}" data-amt="250">+ $250</button>
      </div>
    </section>`;
  }).join("")}
  </div>
  <section class="panel">
    <h3>Add a goal of your own</h3>
    <form id="add-goal" class="add-form">
      <input name="name" required placeholder="Goal name, e.g. New roof" aria-label="Goal name">
      <input name="target" type="number" min="1" step="10" required placeholder="Target $" aria-label="Target amount">
      <input name="saved" type="number" min="0" step="10" value="0" aria-label="Already saved">
      <button class="btn" type="submit">Add goal</button>
    </form>
  </section>`;
}

export function debtView(state) {
  const { debt } = state;
  const options = [debt.minimum, 100, 150, 250];
  return `
  <section class="hero">
    <h2>Debt payoff calculator</h2>
    <p class="lede">A minimum payment mostly pays interest. See what an extra payment does to the same debt.</p>
    <form id="debt-form" class="add-form">
      <label>Balance $ <input name="balance" type="number" min="0" step="10" value="${debt.balance}" aria-label="Balance"></label>
      <label>APR % <input name="apr" type="number" min="0" step="0.1" value="${debt.apr}" aria-label="APR"></label>
      <label>Monthly payment $ <input name="payment" type="number" min="1" step="5" value="150" aria-label="Monthly payment"></label>
      <button class="btn" type="submit">Calculate</button>
    </form>
    <div id="debt-result">${debtResult(debt.balance, debt.apr, 150)}</div>
  </section>
  <section class="panel">
    <h3>Same debt, different payments</h3>
    <table class="plan-table">
      <thead><tr><th>Monthly payment</th><th>Time to pay off</th><th>Interest paid</th><th>Total paid</th><th>Debt-free</th></tr></thead>
      <tbody>
      ${options.map((p) => {
        const r = payoff(debt.balance, debt.apr, p);
        return `<tr><td><strong>${money(p)}</strong>${p === debt.minimum ? " (minimum)" : ""}</td>
        <td>${r ? `${r.months} months` : "Never — payment covers interest only"}</td>
        <td>${r ? money(r.interest) : "—"}</td>
        <td>${r ? money(r.total) : "—"}</td>
        <td>${r ? payoffDate(r.months) : "—"}</td></tr>`;
      }).join("")}
      </tbody>
    </table>
    <p class="hint">Paying $150 instead of the $45 minimum on this ${money(debt.balance)} card at ${debt.apr}% APR saves roughly ${money((payoff(debt.balance, debt.apr, 45)?.interest ?? 0) - (payoff(debt.balance, debt.apr, 150)?.interest ?? 0))} in interest and clears the debt years sooner.</p>
  </section>`;
}

export function debtResult(balance, apr, payment) {
  const r = payoff(balance, apr, payment);
  if (!r) return `<p class="warn">That payment does not cover the monthly interest — the balance would grow. Raise the payment above ${money((balance * apr) / 100 / 12)} a month.</p>`;
  return `<p class="result-line">Paying <strong>${money(payment)}</strong> a month clears <strong>${money(balance)}</strong> in <strong>${r.months} months</strong> (debt-free by ${payoffDate(r.months)}), with <strong>${money(r.interest)}</strong> of interest — ${money(r.total)} in total.</p>`;
}

export function emergencyView(state) {
  const { plan, goals } = state;
  const essentials = plan.filter((p) => p.group === "needs").reduce((s, p) => s + p.planned, 0);
  const saved = goals.find((g) => g.name === "Emergency fund")?.saved ?? 0;
  const months = saved / essentials;
  return `
  <section class="hero">
    <h2>Emergency fund</h2>
    <p class="lede">The fund that keeps a broken car from becoming credit-card debt. Aim for 3 months of essential spending, then 6.</p>
    <form id="emergency-form" class="add-form">
      <label>Monthly essentials $ <input name="essentials" type="number" min="0" step="10" value="${essentials}" aria-label="Monthly essentials"></label>
      <label>Already saved $ <input name="saved" type="number" min="0" step="10" value="${saved}" aria-label="Already saved"></label>
      <button class="btn" type="submit">Calculate</button>
    </form>
    <div id="emergency-result">${emergencyResult(essentials, saved)}</div>
  </section>
  <section class="panel">
    <h3>What counts as essential?</h3>
    <p>Rent, utilities, groceries, transport, insurance and basic health costs — the bills that do not stop when income does. This household's essentials are ${money(essentials)} a month: housing ${money(1450)}, utilities ${money(210)}, groceries ${money(520)}, transport ${money(180)} and health ${money(65)}.</p>
    <p class="hint">Start small if 3 months feels far away: $500 covers most car repairs, and $1,000 covers most of life's smaller emergencies. Save it in a separate account you do not see every day.</p>
  </section>`;
}

export function emergencyResult(essentials, saved) {
  const months = essentials ? saved / essentials : 0;
  return `<p class="result-line">You have <strong>${money(saved)}</strong> saved — that's <strong>${months.toFixed(1)} months</strong> of essentials. A 3-month fund is <strong>${money(essentials * 3)}</strong> (${money(Math.max(0, essentials * 3 - saved))} to go); a 6-month fund is <strong>${money(essentials * 6)}</strong>.</p>`;
}
