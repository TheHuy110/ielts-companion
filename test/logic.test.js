import test from 'node:test';
import assert from 'node:assert/strict';
import * as L from '../public/logic.js';
import { LIBRARY } from '../public/library.js';
import { GOTO, MISTAKES, PARTS, PLAN, TYPES } from '../public/content.js';
import listening from '../public/listening.js';
import reading from '../public/reading.js';
import speaking from '../public/speaking.js';

const w = (date, grammar, mistakes = []) => ({ skill: 'writing2', date, mistakes, scores: { task: 6, coherence: 6, lexical: 6, grammar } });

test('dateKey uses the local day', () => {
  assert.equal(L.dateKey(new Date(2026, 11, 30, 0, 5)), '2026-12-30');
});

test('streak skips an idle Sunday but not an idle weekday', () => {
  const s = { ...L.emptyState(), done: { '2027-01-02': ['a'], '2027-01-04': ['b'] } };
  assert.equal(L.streak(s, new Date(2027, 0, 4)), 2); // Sat, (Sun), Mon
  assert.equal(L.streak(s, new Date(2027, 0, 5)), 2); // today not done yet
  assert.equal(L.streak(s, new Date(2027, 0, 6)), 0); // Tuesday missed
  assert.equal(L.streak(L.emptyState(), new Date(2027, 0, 4)), 0);
});

test('averages use the five newest results', () => {
  const logs = [w('2027-01-01', 1), ...[2, 3, 4, 5, 6].map((d) => w(`2027-01-0${d}`, 7))];
  assert.equal(L.criterionAverages(logs, ['writing2', 'writing1']).find((c) => c.key === 'grammar').avg, 7);
});

test('next steps name the lowest criterion and most repeated mistake', () => {
  const logs = [w('2027-01-01', 5, ['memorised']), w('2027-01-02', 5, ['memorised', 'spelling'])];
  const [a, b] = L.nextSteps(logs, ['writing2', 'writing1']);
  assert.match(a, /Lowest: Grammar \(5\.0\)/);
  assert.match(b, /memorised phrases/);
});

test('calendar starts at the next Monday-Saturday slot', () => {
  const url = new URL(L.calendarUrl('19:00', 'https://x.test', new Date(2027, 0, 2, 20, 0))); // Saturday evening
  assert.equal(url.searchParams.get('dates'), '20270104T190000/20270104T200000');
});

test('import rejects foreign or broken files', () => {
  for (const bad of [null, [], {}, { version: 1, logs: [{}], done: {} }]) assert.throws(() => L.parseState(bad));
  const ok = { ...L.emptyState(), logs: [w('2027-01-01', 6)] };
  assert.deepEqual(L.parseState(JSON.parse(JSON.stringify(ok))), ok);
});

test('library tags match Writing mistakes and every mistake has an entry', () => {
  const keys = Object.keys(MISTAKES.writing2);
  const used = Object.values(LIBRARY).flat().flatMap((x) => x.tags);
  assert.deepEqual(used.filter((t) => !keys.includes(t)), []);
  assert.deepEqual(keys.filter((k) => !used.includes(k)), []);
});

test('every strategy and model answer has a Writing page, and every Today task has a target', () => {
  assert.deepEqual(TYPES.map((t) => t.strategy).sort(), LIBRARY.strategies.map((s) => s.title).sort());
  assert.deepEqual(TYPES.map((t) => t.sample).filter(Boolean).sort(), LIBRARY.samples.map((s) => s.title).sort());
  for (const [id] of PLAN.flat()) assert.ok(L.PAGES.includes(L.parseRoute(GOTO[id]).page) && GOTO[id], id);
});

test('routes keep old links working', () => {
  assert.equal(L.parseRoute('#library').page, 'writing');
  assert.equal(L.parseRoute('#log').page, 'progress');
  assert.equal(L.parseRoute('#nope').page, 'today');
  assert.deepEqual(L.parseRoute('#writing/fix/overview').parts, ['fix', 'overview']);
});

test('skill material uses known tags and pages, with one strategy per page', () => {
  for (const [skill, data] of Object.entries({ speaking, reading, listening })) {
    const ids = PARTS[skill].map(([id]) => id);
    const entries = Object.values(data).flat();
    const tags = entries.flatMap((x) => x.tags);
    assert.deepEqual(tags.filter((t) => !MISTAKES[skill][t]), [], skill);
    assert.deepEqual(Object.keys(MISTAKES[skill]).filter((k) => !tags.includes(k)), [], skill);
    assert.deepEqual(entries.filter((x) => x.type && !ids.includes(x.type)), [], skill);
    assert.deepEqual(data.strategies.map((s) => s.type).sort(), [...ids].sort(), skill);
  }
});
