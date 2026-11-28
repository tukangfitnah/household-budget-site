// Nest Egg wiring: hash routing between the seven pages, the shared household
// state (seeded from data.js, kept in localStorage once the user changes
// it), and one delegated handler for every control on the site.

import { HOUSEHOLD, PLAN, EXPENSES, BILLS, SUBSCRIPTIONS, GOALS, DEBT } from "./data.js";
import { loadList, saveList, loadValue, saveValue, resetAll } from "./store.js";
import { dashboard, planner, expensesView, billsView, goalsView, debtView, debtResult, emergencyView, emergencyResult } from "./views.js";

const $ = (id) => document.getElementById(id);

const PAGES = [
  { hash: "#/", label: "Dashboard", render: (s) => dashboard(s) },
  { hash: "#/planner", label: "Budget planner", render: (s) => planner(s) },
  { hash: "#/expenses", label: "Expenses", render: (s) => expensesView(s, state.expenseFilter) },
  { hash: "#/bills", label: "Bills", render: (s) => billsView(s) },
  { hash: "#/goals", label: "Savings goals", render: (s) => goalsView(s) },
  { hash: "#/debt", label: "Debt payoff", render: (s) => debtView(s) },
  { hash: "#/emergency", label: "Emergency fund", render: (s) => emergencyView(s) },
];

const state = {
  household: HOUSEHOLD,
  takeHome: loadValue("takeHome", HOUSEHOLD.takeHome),
  plan: loadList("plan", PLAN),
  expenses: loadList("expenses", EXPENSES),
  bills: loadList("bills", BILLS),
  subscriptions: loadList("subscriptions", SUBSCRIPTIONS),
  goals: loadList("goals", GOALS),
  debt: { ...DEBT },
  expenseFilter: "All",
};

function currentPage() {
  const h = location.hash || "#/";
  return PAGES.find((p) => p.hash === h) ?? PAGES[0];
}

function renderNav() {
  $("nav").innerHTML = PAGES.map(
    (p) => `<a href="${p.hash}" class="${p.hash === (location.hash || "#/") ? "active" : ""}">${p.label}</a>`,
  ).join("");
}

function render() {
  renderNav();
  const page = currentPage();
  $("page").innerHTML = page.render(state);
  $("page-title").textContent = page.label;
}

function saveAll() {
  saveValue("takeHome", state.takeHome);
  saveList("plan", state.plan);
  saveList("expenses", state.expenses);
  saveList("bills", state.bills);
  saveList("subscriptions", state.subscriptions);
  saveList("goals", state.goals);
}

document.addEventListener("click", (e) => {
  const el = e.target.closest("[data-action]");
  if (!el) return;
  const action = el.dataset.action;
  if (action === "set-take-home") {
    const v = Number($("take-home").value);
    if (v > 0) { state.takeHome = v; saveAll(); render(); }
  }
  if (action === "save-plan") {
    const idx = Number(el.dataset.idx);
    const input = document.querySelector(`[data-plan="${idx}"]`);
    const v = Number(input.value);
    if (v >= 0) { state.plan[idx].planned = v; saveAll(); render(); }
  }
  if (action === "del-expense") {
    const i = state.expenses.findIndex((x) => x.title === el.dataset.title && x.date === el.dataset.date);
    if (i >= 0) { state.expenses.splice(i, 1); saveAll(); render(); }
  }
  if (action === "toggle-bill") {
    const idx = Number(el.dataset.idx);
    state.bills[idx].paid = el.checked;
    saveAll();
    render();
  }
  if (action === "cancel-sub") {
    const idx = Number(el.dataset.idx);
    state.subscriptions[idx].status = "cancelled";
    saveAll();
    render();
  }
  if (action === "add-goal") {
    const idx = Number(el.dataset.idx);
    state.goals[idx].saved += Number(el.dataset.amt);
    saveAll();
    render();
  }
});

document.addEventListener("submit", (e) => {
  e.preventDefault();
  const form = e.target;
  if (form.id === "add-expense") {
    const f = new FormData(form);
    state.expenses.push({
      date: String(f.get("date")),
      title: String(f.get("title")).trim(),
      category: String(f.get("category")),
      amount: Number(f.get("amount")),
    });
    saveAll();
    render();
  }
  if (form.id === "add-goal") {
    const f = new FormData(form);
    state.goals.push({
      name: String(f.get("name")).trim(),
      target: Number(f.get("target")),
      saved: Number(f.get("saved")) || 0,
      note: "Your goal",
    });
    saveAll();
    render();
  }
  if (form.id === "debt-form") {
    const f = new FormData(form);
    const balance = Number(f.get("balance"));
    const apr = Number(f.get("apr"));
    const payment = Number(f.get("payment"));
    state.debt.balance = balance;
    state.debt.apr = apr;
    $("debt-result").innerHTML = debtResult(balance, apr, payment);
  }
  if (form.id === "emergency-form") {
    const f = new FormData(form);
    const essentials = Number(f.get("essentials"));
    const saved = Number(f.get("saved"));
    $("emergency-result").innerHTML = emergencyResult(essentials, saved);
  }
});

document.addEventListener("change", (e) => {
  if (e.target.id === "expense-filter") {
    state.expenseFilter = e.target.value;
    render();
  }
});

$("reset-data").addEventListener("click", () => {
  resetAll();
  state.takeHome = HOUSEHOLD.takeHome;
  state.plan = PLAN.map((x) => ({ ...x }));
  state.expenses = EXPENSES.map((x) => ({ ...x }));
  state.bills = BILLS.map((x) => ({ ...x }));
  state.subscriptions = SUBSCRIPTIONS.map((x) => ({ ...x }));
  state.goals = GOALS.map((x) => ({ ...x }));
  state.debt = { ...DEBT };
  state.expenseFilter = "All";
  render();
});

window.addEventListener("hashchange", render);

render();
