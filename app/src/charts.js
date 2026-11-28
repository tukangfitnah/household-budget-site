// Charts drawn with plain CSS: horizontal bars for spending by category and
// a conic-gradient donut for the needs / wants / savings split. No library,
// no images, no canvas.

import { money, pct } from "./money.js";

const BAR_COLORS = ["#2f6f4f", "#3d8a5f", "#57a773", "#7fb069", "#a3c585", "#c2d6a4", "#8aa8a0", "#5d8a8a", "#476b6b", "#33524f", "#24413f", "#1c332f"];

export function barChart(rows) {
  const max = Math.max(1, ...rows.map((r) => r.value));
  return `<div class="bars">${rows
    .map(
      (r, i) => `<div class="bar-row">
        <span class="bar-label">${r.label}</span>
        <span class="bar-track"><span class="bar-fill" style="width:${Math.max(2, Math.round((r.value / max) * 100))}%;background:${BAR_COLORS[i % BAR_COLORS.length]}"></span></span>
        <span class="bar-value">${money(r.value)}${r.note ? ` <span class="bar-note">${r.note}</span>` : ""}</span>
      </div>`,
    )
    .join("")}</div>`;
}

export function donut(parts) {
  const total = parts.reduce((s, p) => s + p.value, 0) || 1;
  let acc = 0;
  const stops = parts.map((p) => {
    const from = (acc / total) * 360;
    acc += p.value;
    const to = (acc / total) * 360;
    return `${p.color} ${from}deg ${to}deg`;
  });
  const legend = parts
    .map((p) => `<li><span class="dot" style="background:${p.color}"></span>${p.label}: <strong>${money(p.value)}</strong> (${pct(p.value, total)}%)</li>`)
    .join("");
  return `<div class="donut-wrap">
    <div class="donut" style="background:conic-gradient(${stops.join(",")})"><span class="donut-center">${money(total)}<small>planned a month</small></span></div>
    <ul class="legend">${legend}</ul>
  </div>`;
}
