import { CRITERIA, CRITERION_TIPS, MISTAKES, PLAN, SKILLS } from './content.js';

export const RECENT = 5;

export const emptyState = () => ({
  version: 1,
  goals: { writing: 7, reading: 7, listening: 7, speaking: 7, examDate: '' },
  done: {},
  logs: [],
});

// Local calendar date. toISOString() would give the UTC day.
export function dateKey(d) {
  const p = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

const addDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);

export const tasksFor = (d) => PLAN[d.getDay()];

// A day counts if a task was ticked or a result logged. An idle Sunday does not break the streak.
export function streak(state, today) {
  const active = new Set(state.logs.map((l) => l.date));
  for (const [day, ids] of Object.entries(state.done)) if (ids.length) active.add(day);
  let day = active.has(dateKey(today)) ? today : addDays(today, -1);
  let count = 0;
  for (;;) {
    if (active.has(dateKey(day))) count += 1;
    else if (day.getDay() !== 0) return count;
    day = addDays(day, -1);
  }
}

// Newest first: by date, then by entry order.
export const recent = (logs, skills) =>
  logs.map((l, i) => [l, i])
    .filter(([l]) => skills.includes(l.skill))
    .sort(([a, i], [b, j]) => b.date.localeCompare(a.date) || j - i)
    .map(([l]) => l);

const mean = (xs) => xs.reduce((a, b) => a + b, 0) / xs.length;

export function criterionAverages(logs, skills) {
  const rows = recent(logs, skills);
  return Object.entries(CRITERIA[skills[0]]).flatMap(([key, label]) => {
    const scores = rows.map((l) => l.scores?.[key]).filter((s) => typeof s === 'number').slice(0, RECENT);
    return scores.length ? [{ key, label: key === 'task' ? 'Task score' : label, avg: mean(scores), n: scores.length }] : [];
  });
}

export function rawAverage(logs, skill) {
  const rows = recent(logs, [skill]).slice(0, RECENT);
  return rows.length ? { avg: mean(rows.map((l) => l.raw)), n: rows.length } : null;
}

export function topMistakes(logs, skills) {
  const rows = recent(logs, skills).slice(0, RECENT);
  const counts = {};
  for (const l of rows) for (const m of l.mistakes) counts[m] = (counts[m] || 0) + 1;
  return Object.entries(counts)
    .filter(([key]) => MISTAKES[skills[0]][key])
    .sort((a, b) => b[1] - a[1])
    .map(([key, count]) => ({ key, count, of: rows.length, label: MISTAKES[skills[0]][key][0], tip: MISTAKES[skills[0]][key][1] }));
}

export function nextSteps(logs, skills) {
  const steps = [];
  if (CRITERIA[skills[0]]) {
    const averages = criterionAverages(logs, skills);
    const min = Math.min(...averages.map((c) => c.avg));
    const lowest = averages.filter((c) => c.avg === min);
    if (lowest.length) {
      const names = lowest.map((c) => c.label).join(', ');
      steps.push(`Lowest: ${names} (${min.toFixed(1)}). ${CRITERION_TIPS[lowest[0].key]}`);
    }
  }
  const top = topMistakes(logs, skills)[0];
  if (top) steps.push(`Most repeated: ${top.label.toLowerCase()}. ${top.tip}`);
  return steps;
}

export function missingBaseline(logs) {
  return ['writing1', 'writing2', 'reading', 'listening']
    .filter((s) => !logs.some((l) => l.skill === s))
    .map((s) => SKILLS[s]);
}

// Google Calendar link for a Monday-Saturday repeating event at local time "HH:MM".
export function calendarUrl(time, siteUrl, now) {
  const [h, m] = time.split(':').map(Number);
  let start = new Date(now.getFullYear(), now.getMonth(), now.getDate(), h, m);
  while (start <= now || start.getDay() === 0) start = addDays(start, 1), start.setHours(h, m);
  const stamp = (d) => `${dateKey(d).replaceAll('-', '')}T${String(d.getHours()).padStart(2, '0')}${String(d.getMinutes()).padStart(2, '0')}00`;
  const end = new Date(start.getTime() + 60 * 60 * 1000);
  const q = new URLSearchParams({
    action: 'TEMPLATE',
    text: 'IELTS study',
    details: siteUrl,
    dates: `${stamp(start)}/${stamp(end)}`,
    recur: 'RRULE:FREQ=WEEKLY;BYDAY=MO,TU,WE,TH,FR,SA',
  });
  return `https://calendar.google.com/calendar/render?${q}`;
}

const isDate = (s) => typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s);
const isObject = (o) => !!o && typeof o === 'object' && !Array.isArray(o);

// Returns a clean state, or throws if the data is not a backup from this site.
export function parseState(data) {
  const bad = () => { throw new Error('Not an IELTS Companion backup.'); };
  if (!isObject(data) || data.version !== 1 || !Array.isArray(data.logs) || !isObject(data.done)) bad();
  for (const l of data.logs) {
    if (!isObject(l) || !SKILLS[l.skill] || !isDate(l.date) || !Array.isArray(l.mistakes)) bad();
    if (CRITERIA[l.skill] ? !isObject(l.scores) : typeof l.raw !== 'number') bad();
  }
  if (!Object.values(data.done).every(Array.isArray)) bad();
  return { ...emptyState(), ...data, goals: { ...emptyState().goals, ...data.goals } };
}

export const PAGES = ['today', 'writing', 'speaking', 'reading', 'listening', 'progress', 'settings'];
const OLD_PAGES = { log: 'progress', feedback: 'progress', library: 'writing' };

// "#writing/fix/overview" -> { page: 'writing', parts: ['fix', 'overview'] }
export function parseRoute(hash) {
  const [name, ...parts] = hash.replace(/^#/, '').split('/');
  const page = OLD_PAGES[name] || name;
  return { page: PAGES.includes(page) ? page : 'today', parts };
}
