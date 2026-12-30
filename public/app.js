import { CRITERIA, LINKS, MISTAKES, SKILLS } from './content.js';
import { LIBRARY } from './library.js';
import { OFFICIAL } from './writing.js';
import * as L from './logic.js';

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
        key && link(key))))),
    missing.length && card('Baseline', el('p', {}, `Still to log once: ${missing.join(', ')}.`)),
  ];
}

let logSkill = 'writing2';

function logView() {
  const form = el('form', {
    onsubmit: (e) => {
      e.preventDefault();
      const data = new FormData(e.target);
      const entry = { skill: logSkill, date: data.get('date'), mistakes: data.getAll('mistake'), note: data.get('note').trim() };
      if (CRITERIA[logSkill]) {
        entry.scores = {};
        for (const key of Object.keys(CRITERIA[logSkill])) if (data.get(key)) entry.scores[key] = Number(data.get(key));
        if (!Object.keys(entry.scores).length) return alert('Enter at least one score.');
      } else {
        entry.raw = Number(data.get('raw'));
      }
      state.logs.push(entry);
      save();
      location.hash = '#feedback';
    },
  },
  el('label', {}, 'Skill', el('select', { onchange: (e) => { logSkill = e.target.value; render(); } },
    Object.entries(SKILLS).map(([k, v]) => el('option', { value: k, selected: k === logSkill }, v)))),
  el('label', {}, 'Date', el('input', { type: 'date', name: 'date', value: L.dateKey(new Date()), required: true })),
  CRITERIA[logSkill]
    ? el('div', { class: 'grid' }, Object.entries(CRITERIA[logSkill]).map(([key, label]) =>
      el('label', {}, label, el('input', { type: 'number', name: key, min: 0, max: 9, step: 0.5, required: logSkill !== 'speaking' }))))
    : el('label', {}, 'Correct answers out of 40', el('input', { type: 'number', name: 'raw', min: 0, max: 40, step: 1, required: true })),
  el('fieldset', {}, el('legend', {}, 'What went wrong?'),
    Object.entries(MISTAKES[logSkill]).map(([key, [label]]) =>
      el('label', { class: 'chip' }, el('input', { type: 'checkbox', name: 'mistake', value: key }), el('span', {}, label)))),
  el('label', {}, 'Note (optional)', el('textarea', { name: 'note', rows: 2 })),
  el('button', {}, 'Save result'));

  return [card('Log a result', form), history()];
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

function feedback() {
  const groups = [['Writing', ['writing2', 'writing1'], 'writing'], ['Reading', ['reading'], 'reading'],
    ['Listening', ['listening'], 'listening'], ['Speaking', ['speaking'], 'speaking']];
  return groups.map(([title, skills, goal]) => {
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
        goal === 'writing' && [' ', el('a', { href: '#library', onclick: () => { libTag = m.key; libSection = 'traps'; } }, 'See in Library')])))] : null,
      steps.length ? [el('h3', {}, 'Practise next'), el('ul', {}, steps.map((s) => el('li', {}, s)))] : null);
  });
}

let libTag = '';
let libSection = 'strategies';
const SECTIONS = { strategies: 'Strategies', checklist: 'Checklist', samples: 'Samples', topics: 'Topics', phrases: 'Phrases', traps: 'Traps', tips: 'Tips' };

function library() {
  const match = (list) => list.filter((x) => !libTag || x.tags.includes(libTag));
  const where = { writing1: 'Task 1', writing2: 'Task 2', both: 'Task 1 and 2' };
  const item = (title, ...lines) => el('li', {}, el('strong', {}, title), lines);
  const group = (title, list, draw) => list.length && card(`${title} (${list.length})`,
    el('ul', { class: 'library' }, list.map(draw)));
  const fold = (title, ...body) => el('li', {}, el('details', {}, el('summary', {}, el('strong', {}, title)), ...body));
  const select = (label, options, value, set) => el('label', {}, label,
    el('select', { onchange: (e) => { set(e.target.value); render(); } },
      options.map(([k, text]) => el('option', { value: k, selected: k === value }, text))));
  const phrase = (p) => item(p.function, el('br'), p.pattern, el('small', {}, p.example),
    p.caution && el('small', {}, `Careful: ${p.caution}`));

  const sections = {
    strategies: () => group('Strategies', match(LIBRARY.strategies), (s) =>
      fold(s.title, el('ul', {}, s.steps.map((x) => el('li', {}, x))))),
    checklist: () => group('Before you submit', match(LIBRARY.checklist), (c) =>
      item(c.title, el('small', {}, where[c.task]), el('div', {}, c.how))),
    samples: () => [
      card('Official samples', el('ul', {}, OFFICIAL.map(([text, href]) =>
        el('li', {}, el('a', { href, target: '_blank', rel: 'noopener' }, text))))),
      group('Model answers', match(LIBRARY.samples), (m) => fold(`${where[m.task]} · ${m.title}`,
        el('p', { class: 'muted' }, m.prompt), m.text.map((x) => el('p', {}, x)),
        el('small', {}, `Why it works: ${m.why} AI-written with invented data; not examiner-marked.`))),
    ],
    topics: () => group('Topic bank', match(LIBRARY.topics), (t) => fold(t.title,
      el('ul', {}, t.ideas.map((x) => el('li', {}, x))), el('small', {}, t.words.join(' · ')))),
    phrases: () => [
      group('Task 1 phrases', match(LIBRARY.phrases).filter((p) => p.task === 'writing1'), phrase),
      group('Task 2 phrases', match(LIBRARY.phrases).filter((p) => p.task === 'writing2'), phrase),
    ],
    traps: () => group('Traps', match(LIBRARY.traps), (t) => item(t.title, el('small', {}, `${where[t.task]} · ${t.why}`),
      el('div', {}, `Weak: ${t.bad}`), el('div', {}, `Better: ${t.good}`))),
    tips: () => group('Tips', match(LIBRARY.tips), (t) => item(t.title, el('small', {}, where[t.task]), el('div', {}, t.how))),
  };

  const body = [sections[libSection]()].flat().filter(Boolean);
  return [
    card('Writing library',
      select('Section', Object.entries(SECTIONS), libSection, (v) => { libSection = v; }),
      select('Show entries for', [['', 'All mistakes'], ...Object.entries(MISTAKES.writing2).map(([k, [label]]) => [k, label])],
        libTag, (v) => { libTag = v; })),
    body.length ? body : card('Nothing here', el('p', { class: 'muted' }, 'No entry in this section for that mistake.')),
  ];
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

const VIEWS = { today, log: logView, feedback, library, settings };

function render() {
  const name = VIEWS[location.hash.slice(1)] ? location.hash.slice(1) : 'today';
  view.replaceChildren(...VIEWS[name]().flat().filter(Boolean));
  for (const a of document.querySelectorAll('#nav a')) a.toggleAttribute('aria-current', a.hash === `#${name}`);
}

addEventListener('hashchange', render);
// Another tab saved: reload so this tab does not overwrite it.
addEventListener('storage', (e) => { if (e.key === KEY) { state = load(); render(); } });
// Roll over to the new day when the tab is left open overnight.
document.addEventListener('visibilitychange', () => { if (!document.hidden && ['', '#today'].includes(location.hash)) render(); });
render();
