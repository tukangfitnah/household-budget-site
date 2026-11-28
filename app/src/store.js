// Persistence: the tracker pages keep their state in localStorage so a
// household's edits survive a reload. The seed data is only the starting
// point; every list the user changes is theirs afterwards.

const KEY = "nest-egg-v1";

function readAll() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || {};
  } catch {
    return {};
  }
}

function writeAll(state) {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // Private mode or a full store: the page still works in memory.
  }
}

export function loadList(name, seed) {
  const all = readAll();
  if (Array.isArray(all[name])) return all[name];
  return seed.map((x) => ({ ...x }));
}

export function saveList(name, list) {
  const all = readAll();
  all[name] = list;
  writeAll(all);
}

export function loadValue(name, fallback) {
  const all = readAll();
  return all[name] ?? fallback;
}

export function saveValue(name, value) {
  const all = readAll();
  all[name] = value;
  writeAll(all);
}

export function resetAll() {
  try {
    localStorage.removeItem(KEY);
  } catch {
    // Nothing to clear.
  }
}
