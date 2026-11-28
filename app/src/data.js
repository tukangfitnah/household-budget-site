// Nest Egg's sample household: a two-adult, one-child household with a
// take-home pay of $4,850 a month, in November 2026. Every figure is a real,
// worked number: the planned budget follows the 50/30/20 rule, the expenses
// are the month's actual spending so far, and the bills, goals and debt are
// the household's own. The tracker pages let the user change all of it; the
// seed is only the starting point.

export const HOUSEHOLD = {
  name: "The Alvarez household",
  members: "Two adults, one child",
  month: "November 2026",
  takeHome: 4850,
};

// Planned monthly budget, by category. group is needs / wants / savings,
// matching the 50/30/20 rule: needs $2,425, wants $1,455, savings $970.
export const PLAN = [
  { category: "Housing", group: "needs", planned: 1450, note: "Rent, 2-bed apartment" },
  { category: "Utilities", group: "needs", planned: 210, note: "Electric, water, internet" },
  { category: "Groceries", group: "needs", planned: 520, note: "Weekly shop, 3 people" },
  { category: "Transport", group: "needs", planned: 180, note: "Gas + car insurance" },
  { category: "Health", group: "needs", planned: 65, note: "Pharmacy + copays" },
  { category: "Dining", group: "wants", planned: 320, note: "Eating out, 2x a week" },
  { category: "Fun", group: "wants", planned: 225, note: "Streaming, movies, games" },
  { category: "Clothing", group: "wants", planned: 150, note: "Seasonal, one child growing" },
  { category: "Kids", group: "wants", planned: 180, note: "Soccer + school activities" },
  { category: "Personal", group: "wants", planned: 200, note: "Haircuts, gifts, odds and ends" },
  { category: "Travel", group: "wants", planned: 380, note: "Holiday trip fund" },
  { category: "Savings", group: "savings", planned: 970, note: "Emergency + goals + retirement" },
];

// November's actual spending so far (1–28 Nov 2026).
export const EXPENSES = [
  { date: "2026-11-01", title: "Rent — 2-bed apartment", category: "Housing", amount: 1450 },
  { date: "2026-11-02", title: "Electric bill", category: "Utilities", amount: 86 },
  { date: "2026-11-02", title: "Internet", category: "Utilities", amount: 65 },
  { date: "2026-11-03", title: "Weekly groceries — Market St", category: "Groceries", amount: 142 },
  { date: "2026-11-05", title: "Gas — Shell", category: "Transport", amount: 48 },
  { date: "2026-11-07", title: "Weekly groceries — Market St", category: "Groceries", amount: 118 },
  { date: "2026-11-08", title: "Dinner out — La Taqueria", category: "Dining", amount: 64 },
  { date: "2026-11-10", title: "Water bill", category: "Utilities", amount: 42 },
  { date: "2026-11-11", title: "Weekly groceries — Market St", category: "Groceries", amount: 96 },
  { date: "2026-11-12", title: "Pharmacy — cold medicine", category: "Health", amount: 38 },
  { date: "2026-11-13", title: "Kids soccer — fall fees", category: "Kids", amount: 75 },
  { date: "2026-11-14", title: "Dinner out — Pizza night", category: "Dining", amount: 52 },
  { date: "2026-11-15", title: "Weekly groceries — Market St", category: "Groceries", amount: 128 },
  { date: "2026-11-16", title: "Gas — Shell", category: "Transport", amount: 44 },
  { date: "2026-11-17", title: "Streaming — monthly", category: "Fun", amount: 15.49 },
  { date: "2026-11-18", title: "Kids winter jacket", category: "Clothing", amount: 86 },
  { date: "2026-11-19", title: "Weekly groceries — Market St", category: "Groceries", amount: 104 },
  { date: "2026-11-21", title: "Dinner out — Thai place", category: "Dining", amount: 71 },
  { date: "2026-11-22", title: "Car insurance — monthly", category: "Transport", amount: 65 },
  { date: "2026-11-23", title: "Weekly groceries — Market St", category: "Groceries", amount: 89 },
  { date: "2026-11-24", title: "Haircut", category: "Personal", amount: 42 },
  { date: "2026-11-25", title: "Movie night — two tickets", category: "Fun", amount: 60 },
  { date: "2026-11-26", title: "Thanksgiving groceries", category: "Groceries", amount: 112 },
  { date: "2026-11-27", title: "Black Friday lunch out", category: "Dining", amount: 48 },
  { date: "2026-11-28", title: "Gas — Shell", category: "Transport", amount: 39 },
];

// Recurring monthly bills. paid is the November state.
export const BILLS = [
  { name: "Rent", amount: 1450, due: 1, paid: true },
  { name: "Gym membership", amount: 35, due: 3, paid: true },
  { name: "Internet", amount: 65, due: 5, paid: true },
  { name: "Electric", amount: 90, due: 12, paid: true },
  { name: "Water", amount: 45, due: 15, paid: true },
  { name: "Streaming", amount: 15.49, due: 17, paid: true },
  { name: "Car insurance", amount: 65, due: 22, paid: true },
  { name: "Phone plan", amount: 110, due: 28, paid: false },
];

export const SUBSCRIPTIONS = [
  { name: "Streaming", amount: 15.49, period: "monthly", status: "active" },
  { name: "Music", amount: 10.99, period: "monthly", status: "active" },
  { name: "Cloud storage", amount: 2.99, period: "monthly", status: "active" },
  { name: "Gym", amount: 35, period: "monthly", status: "active" },
  { name: "Meal kit", amount: 0, period: "monthly", status: "cancelled" },
];

export const GOALS = [
  { name: "Emergency fund", target: 7500, saved: 4200, note: "3 months of essentials" },
  { name: "Holiday trip", target: 1800, saved: 950, note: "Beach week in July" },
  { name: "New car down payment", target: 5000, saved: 1250, note: "Replace the 2014 sedan" },
];

export const DEBT = {
  name: "Credit card",
  balance: 1850,
  apr: 24.99,
  minimum: 45,
};

export const CATEGORIES = [...new Set(PLAN.map((p) => p.category))];
