import { CRITERIA, GOTO, LINKS, MISTAKES, PARTS, PRACTICE, SKILLS, TYPES } from './content.js';
import { LIBRARY } from './library.js';
import listening from './listening.js';
import reading from './reading.js';
import speaking from './speaking.js';
import { OFFICIAL } from './writing.js';
import * as L from './logic.js';

const MATERIAL = { speaking, reading, listening };

const KEY = 'ielts-companion';
const view = document.getElementById('view');

function warn(text) {
  const box = document.getElementById('warning');
  box.textContent = text;
  box.hidden = false;
}

function load() {
  let text = null;
  try {
    text = localStorage.getItem(KEY);
    return text ? L.parseState(JSON.parse(text)) : L.emptyState();
  } catch {
    // Keep unreadable data aside so the next save does not destroy it.
    try { if (text) localStorage.setItem(`${KEY}-unreadable`, text); } catch { /* storage unavailable */ }
    warn('Saved data could not be read. Import a backup to restore it.');
    return L.emptyState();
  }
}

let state = load();

function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    warn('This browser is not saving data. Export a backup before closing.');
  }
}

function el(tag, attrs = {}, ...children) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k.startsWith('on')) node.addEventListener(k.slice(2), v);
    else if (v !== false && v != null) node.setAttribute(k, v === true ? '' : v);
  }
  node.append(...children.flat().filter((c) => c != null && c !== false));
  return node;
}

const card = (title, ...body) => el('section', {}, el('h2', {}, title), ...body);
const link = (key) => el('a', { href: LINKS[key][1], target: '_blank', rel: 'noopener' }, `Open ${LINKS[key][0]}`);

function today() {
  const now = new Date();
  const day = L.dateKey(now);
  const done = new Set(state.done[day] || []);
  const missing = L.missingBaseline(state.logs);
  const exam = state.goals.examDate;
  const daysLeft = exam ? Math.round((new Date(`${exam}T00:00`) - new Date(`${day}T00:00`)) / 864e5) : null;

  return [
    card(now.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' }),
      el('p', { class: 'muted' }, `Streak: ${L.streak(state, now)} day(s)`, daysLeft >= 0 && daysLeft !== null ? ` · Exam in ${daysLeft} day(s)` : ''),
      el('ul', { class: 'tasks' }, L.tasksFor(now).map(([id, label, key]) => el('li', {},
        el('label', {},
          el('input', {
            type: 'checkbox', checked: done.has(id),
            onchange: (e) => {
              e.target.checked ? done.add(id) : done.delete(id);
              state.done[day] = [...done];
              save();
              render();
            },
          }),
          el('span', {}, label)),
        el('span', { class: 'actions' }, el('a', { href: `#${GOTO[id]}` }, 'Go'), key && link(key)))))),
    missing.length && card('Baseline', el('p', {}, `Still to log once: ${missing.join(', ')}.`)),
  ];
}

function logForm(skill) {
  return el('form', {
    onsubmit: (e) => {
      e.preventDefault();
      const data = new FormData(e.target);
      const entry = { skill, date: data.get('date'), mistakes: data.getAll('mistake'), note: data.get('note').trim() };
      if (CRITERIA[skill]) {
        entry.scores = {};
        for (const key of Object.keys(CRITERIA[skill])) if (data.get(key)) entry.scores[key] = Number(data.get(key));
        if (!Object.keys(entry.scores).length) return alert('Enter at least one score.');
      } else {
        entry.raw = Number(data.get('raw'));
      }
      state.logs.push(entry);
      save();
      location.hash = '#progress';
    },
  },
  el('label', {}, 'Date', el('input', { type: 'date', name: 'date', value: L.dateKey(new Date()), required: true })),
  CRITERIA[skill]
    ? el('div', { class: 'grid' }, Object.entries(CRITERIA[skill]).map(([key, label]) =>
      el('label', {}, label, el('input', { type: 'number', name: key, min: 0, max: 9, step: 0.5, required: skill !== 'speaking' }))))
    : el('label', {}, 'Correct answers out of 40', el('input', { type: 'number', name: 'raw', min: 0, max: 40, step: 1, required: true })),
  el('fieldset', {}, el('legend', {}, 'What went wrong?'),
    Object.entries(MISTAKES[skill]).map(([key, [label]]) =>
      el('label', { class: 'chip' }, el('input', { type: 'checkbox', name: 'mistake', value: key }), el('span', {}, label)))),
  el('label', {}, 'Note (optional)', el('textarea', { name: 'note', rows: 2 })),
  el('button', {}, 'Save result'));
}

function history() {
  const rows = L.recent(state.logs, Object.keys(SKILLS)).slice(0, 20);
  if (!rows.length) return null;
  return card('Recent entries', el('ul', { class: 'history' }, rows.map((l) => el('li', {},
    el('span', {}, `${l.date} · ${SKILLS[l.skill]} · `,
      l.scores ? Object.values(l.scores).join(' / ') : `${l.raw}/40`,
      l.note ? el('small', {}, l.note) : null),
    el('button', {
      class: 'plain', onclick: () => {
        if (!confirm('Delete this entry?')) return;
        state.logs.splice(state.logs.indexOf(l), 1);
        save();
        render();
      },
    }, 'Delete')))));
}

function progress() {
  const groups = [['Writing', ['writing2', 'writing1'], 'writing'], ['Reading', ['reading'], 'reading'],
    ['Listening', ['listening'], 'listening'], ['Speaking', ['speaking'], 'speaking']];
  return [...groups.map(([title, skills, goal]) => {
    if (!state.logs.some((l) => skills.includes(l.skill))) return card(title, el('p', { class: 'muted' }, 'No results logged yet.'));
    const target = state.goals[goal];
    const raw = CRITERIA[skills[0]] ? null : L.rawAverage(state.logs, skills[0]);
    const mistakes = L.topMistakes(state.logs, skills).slice(0, 3);
    const steps = L.nextSteps(state.logs, skills);
    return card(title,
      el('p', { class: 'muted' }, `Target ${target} · last ${L.RECENT} results`),
      raw
        ? el('p', {}, `Average ${raw.avg.toFixed(1)}/40. Rough guide: about 30 for band 7, 35 for band 8.`)
        : el('table', {}, L.criterionAverages(state.logs, skills).map((c) =>
          el('tr', {}, el('th', {}, c.label), el('td', { class: c.avg < target ? 'below' : 'met' }, c.avg.toFixed(1))))),
      mistakes.length ? [el('h3', {}, 'Repeated mistakes'), el('ul', {}, mistakes.map((m) =>
        el('li', {}, el('strong', {}, `${m.label} (${m.count} of ${m.of})`), el('br'), m.tip,
        ' ', el('a', { href: `#${goal}/fix/${m.key}` }, 'How to fix'))))] : null,
      steps.length ? [el('h3', {}, 'Practise next'), el('ul', {}, steps.map((s) => el('li', {}, s)))] : null);
  }), history()];
}

const WHERE = { writing1: 'Task 1', writing2: 'Task 2', both: 'Task 1 and 2' };
const item = (title, ...lines) => el('li', {}, el('strong', {}, title), lines);
const list = (rows, draw) => el('ul', { class: 'library' }, rows.map((x) => draw(x)));
const fold = (title, ...body) => el('details', {}, el('summary', {}, title), ...body);
const steps = (s) => el('ul', {}, s.steps.map((x) => el('li', {}, x)));
const anchor = (href, text) => el('a', { href, target: '_blank', rel: 'noopener' }, text);

const DRAW = {
  strategies: (s) => item(s.title, steps(s)),
  checklist: (c) => item(c.title, el('div', {}, c.how)),
  samples: (m, label = 'Model answer') => el('li', {}, fold(`${label}: ${m.title}`,
    el('p', { class: 'muted pre' }, m.prompt), m.text.map((x) => el('p', { class: 'pre' }, x)),
    el('small', {}, `Why it works: ${m.why} AI-written with invented data; not examiner-marked.`))),
  topics: (t) => el('li', {}, fold(t.title,
    el('ul', {}, t.ideas.map((x) => el('li', {}, x))), el('small', {}, t.words.join(' · ')))),
  phrases: (p) => item(p.function, el('br'), p.pattern, el('small', {}, p.example),
    p.caution && el('small', {}, `Careful: ${p.caution}`)),
  traps: (t) => item(t.title, el('small', {}, t.why), el('div', {}, `Weak: ${t.bad}`), el('div', {}, `Better: ${t.good}`)),
  tips: (t) => item(t.title, el('div', {}, t.how)),
};

const folded = (title, key, rows) => rows.length > 0 && fold(`${title} (${rows.length})`, list(rows, DRAW[key]));

// Everything tagged with one mistake, reached from Progress.
function fixList(tag) {
  const names = { strategies: 'Strategies', checklist: 'Checklist', samples: 'Model answers', topics: 'Topic ideas', phrases: 'Phrases', traps: 'Traps', tips: 'Tips' };
  return [
    card(`Fix: ${MISTAKES.writing2[tag][0]}`, el('p', {}, MISTAKES.writing2[tag][1])),
    ...Object.entries(names).map(([key, name]) => {
      const rows = LIBRARY[key].filter((x) => x.tags.includes(tag));
      return rows.length ? card(name, list(rows, (x) => DRAW[key](x))) : null;
    }),
  ];
}

function typePage(type) {
  const task = type.task;
  const forTask = (key) => LIBRARY[key].filter((x) => x.task === task || x.task === 'both');
  const strategy = LIBRARY.strategies.find((s) => s.title === type.strategy);
  const general = TYPES.find((t) => t.task === task);
  const sample = LIBRARY.samples.find((m) => m.task === task && m.title === type.sample);
  // The "Every Task" page lists all model answers for that task.
  const samples = type === general ? forTask('samples') : sample ? [sample] : [];
  return [
    card(`1. Learn: ${type.label}`, steps(strategy),
      type !== general && el('p', {}, el('a', { href: `#writing/${general.id}` }, `Timing and plan for ${general.label.toLowerCase()}`))),
    card('2. Practise',
      folded('Phrases', 'phrases', forTask('phrases')),
      task === 'writing2' && folded('Topic ideas', 'topics', LIBRARY.topics),
      samples.length ? list(samples, DRAW.samples) : el('p', { class: 'muted' }, 'No model answer for this type yet.'),
      el('p', {}, OFFICIAL.map(([text, href]) => el('small', {}, anchor(href, text))))),
    card('3. Check', list(forTask('checklist'), DRAW.checklist),
      folded('Traps', 'traps', forTask('traps')),
      folded('Tips', 'tips', forTask('tips'))),
    card(`4. Log this ${WHERE[task]}`, el('p', {}, link('examinai')), logForm(task)),
  ];
}

let lastType = 'task2';

function writing([first, tag]) {
  const fixing = first === 'fix' && MISTAKES.writing2[tag];
  const type = TYPES.find((t) => t.id === first) || TYPES.find((t) => t.id === lastType);
  if (!fixing) lastType = type.id;
  const menu = el('nav', { class: 'side', 'aria-label': 'Question types' }, ['writing2', 'writing1'].map((task) => [
    el('h3', {}, WHERE[task]),
    TYPES.filter((t) => t.task === task).map((t) =>
      el('a', { href: `#writing/${t.id}`, 'aria-current': !fixing && t === type && 'page' }, t.label)),
  ]).flat(2));
  return el('div', { class: 'split' }, menu, el('div', {}, (fixing ? fixList(tag) : typePage(type)).filter(Boolean)));
}

const NAMES = { strategies: 'Strategies', checklist: 'Checklist', samples: 'Examples', topics: 'Topic ideas', phrases: 'Phrases', traps: 'Traps', tips: 'Tips' };

function skillFix(skill, tag) {
  return [
    card(`Fix: ${MISTAKES[skill][tag][0]}`, el('p', {}, MISTAKES[skill][tag][1])),
    ...Object.entries(NAMES).map(([key, name]) => {
      const rows = MATERIAL[skill][key].filter((x) => x.tags.includes(tag));
      const draw = key === 'samples' && skill !== 'speaking' ? (x) => DRAW.samples(x, 'Worked example') : DRAW[key];
      return rows.length ? card(name, list(rows, draw)) : null;
    }),
  ];
}

function partPage(skill, id, label) {
  const data = MATERIAL[skill];
  const pick = (key) => data[key].filter((x) => id === 'all' || x.type === id || x.type === 'all');
  const own = data.strategies.find((s) => s.type === id);
  const samples = data.samples.filter((x) => id === 'all' || x.type === id);
  const sampleLabel = skill === 'speaking' ? 'Model answer' : 'Worked example';
  return [
    card(`1. Learn: ${label}`, steps(own),
      id !== 'all' && el('p', {}, el('a', { href: `#${skill}/all` }, `${PARTS[skill][0][1]}: general strategy`))),
    card('2. Practise',
      folded('Phrases', 'phrases', pick('phrases')),
      folded('Topic ideas', 'topics', data.topics),
      samples.length ? list(samples, (x) => DRAW.samples(x, sampleLabel)) : null,
      el('p', {}, link(PRACTICE[skill]))),
    card('3. Check', list(pick('checklist'), DRAW.checklist),
      folded('Traps', 'traps', pick('traps')),
      folded('Tips', 'tips', pick('tips'))),
    card('4. Log this session', logForm(skill)),
  ];
}

const lastPart = {};

function skillPage(skill, [first, tag]) {
  const fixing = first === 'fix' && MISTAKES[skill][tag];
  const find = (id) => PARTS[skill].find(([x]) => x === id);
  const [id, label] = find(first) || find(lastPart[skill]) || PARTS[skill][0];
  if (!fixing) lastPart[skill] = id;
  const menu = el('nav', { class: 'side', 'aria-label': 'Question types' }, el('h3', {}, SKILLS[skill]),
    PARTS[skill].map(([x, text]) => el('a', { href: `#${skill}/${x}`, 'aria-current': !fixing && x === id && 'page' }, text)));
  return el('div', { class: 'split' }, menu, el('div', {}, (fixing ? skillFix(skill, tag) : partPage(skill, id, label)).filter(Boolean)));
}

function settings() {
  const goals = el('form', {
    onsubmit: (e) => {
      e.preventDefault();
      const data = new FormData(e.target);
      for (const k of ['writing', 'reading', 'listening', 'speaking']) state.goals[k] = Number(data.get(k));
      state.goals.examDate = data.get('examDate');
      save();
      e.target.querySelector('button').textContent = 'Saved';
    },
  },
  el('div', { class: 'grid' }, ['writing', 'reading', 'listening', 'speaking'].map((k) =>
    el('label', {}, `${k[0].toUpperCase()}${k.slice(1)} target`,
      el('input', { type: 'number', name: k, min: 4, max: 9, step: 0.5, value: state.goals[k], required: true })))),
  el('label', {}, 'Exam date (leave empty if not booked)', el('input', { type: 'date', name: 'examDate', value: state.goals.examDate })),
  el('button', {}, 'Save goals'));

  const time = el('input', { type: 'time', value: '19:00' });
  const reminder = [
    el('label', {}, 'Study time', time),
    el('button', {
      onclick: () => window.open(L.calendarUrl(time.value || '19:00', location.origin, new Date()), '_blank', 'noopener'),
    }, 'Add to Google Calendar'),
    el('p', { class: 'muted' }, 'Repeats Monday to Saturday.'),
  ];

  const backup = [
    el('button', {
      onclick: () => {
        const url = URL.createObjectURL(new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' }));
        el('a', { href: url, download: `ielts-backup-${L.dateKey(new Date())}.json` }).click();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
      },
    }, 'Export backup'),
    el('label', {}, 'Import backup (replaces current data)', el('input', {
      type: 'file', accept: '.json,application/json',
      onchange: async (e) => {
        try {
          const next = L.parseState(JSON.parse(await e.target.files[0].text()));
          if (!confirm(`Replace current data with ${next.logs.length} logged result(s)?`)) return;
          state = next;
          save();
          location.hash = '#today';
        } catch (err) {
          alert(`Import failed. ${err.message}`);
        }
      },
    })),
  ];

  return [card('Goals', goals), card('Daily reminder', ...reminder), card('Backup', ...backup)];
}

const VIEWS = {
  today, writing, progress, settings,
  speaking: (parts) => skillPage('speaking', parts),
  reading: (parts) => skillPage('reading', parts),
  listening: (parts) => skillPage('listening', parts),
};

function render() {
  const { page, parts } = L.parseRoute(location.hash);
  view.replaceChildren(...[VIEWS[page](parts)].flat().filter(Boolean));
  for (const a of document.querySelectorAll('#nav a')) a.toggleAttribute('aria-current', a.hash === `#${page}`);
}

addEventListener('hashchange', () => { render(); scrollTo(0, 0); });
// Another tab saved: reload so this tab does not overwrite it.
addEventListener('storage', (e) => { if (e.key === KEY) { state = load(); render(); } });
// Roll over to the new day when the tab is left open overnight.
document.addEventListener('visibilitychange', () => { if (!document.hidden && L.parseRoute(location.hash).page === 'today') render(); });
render();
