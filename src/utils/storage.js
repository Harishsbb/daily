import { getBaseTasksForDate, STORAGE_KEY } from '../data/plannerData';

export function todayKey(date = new Date()) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(
    date.getDate()
  ).padStart(2, '0')}`;
}

export function formatDateLabel(key) {
  const [y, m, d] = key.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString(undefined, {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function readStore() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
  } catch {
    return {};
  }
}

export function writeStore(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export function loadDayState(dateKey) {
  const data = readStore();
  const day = data[dateKey] || {};
  const checks = {};
  getBaseTasksForDate(dateKey).forEach((task) => {
    checks[task.key] = !!day[task.key];
  });
  const custom = Array.isArray(day.custom)
    ? day.custom.map((item) => ({ text: String(item.text || ''), done: !!item.done }))
    : [];
  return { checks, custom };
}

export function getDayStats(day, dateKey) {
  const safe = day || {};
  const baseTasks = getBaseTasksForDate(dateKey);
  let done = 0;
  const tickedNames = [];

  baseTasks.forEach((task) => {
    if (safe[task.key]) {
      done++;
      tickedNames.push(task.title);
    }
  });

  const customList = Array.isArray(safe.custom) ? safe.custom : [];
  customList.forEach((item) => {
    if (item && item.done) {
      done++;
      tickedNames.push(item.text);
    }
  });

  const total = baseTasks.length + customList.length;
  return {
    done,
    total,
    pct: total ? Math.round((done / total) * 100) : 0,
    tickedNames,
  };
}

export function saveDayState(dateKey, checks, custom) {
  const data = readStore();
  const day = {};
  getBaseTasksForDate(dateKey).forEach((task) => {
    day[task.key] = !!checks[task.key];
  });
  day.custom = custom;
  const stats = getDayStats(day, dateKey);
  day.done = stats.done;
  day.total = stats.total;
  day.updatedAt = new Date().toISOString();
  data[dateKey] = day;
  writeStore(data);
}
