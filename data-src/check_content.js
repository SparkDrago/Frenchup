/* Content sanity checks: node data-src/check_content.js
   Loads every data file the way the browser does and checks structure, ids, quizzes, markup and TCF data. */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..');
const win = {};
const ctx = vm.createContext({ window: win, console });
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const files = [...html.matchAll(/src="(js\/(?:fr|data\/[^"]+)\.js)"/g)].map((m) => m[1]);
for (const f of files) vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx, { filename: f });

const errs = [], warns = [];
const err = (w, m) => errs.push(`${w}: ${m}`);
const FR = win.FR;
const BLOCKS = new Set(['h', 'p', 'eli5', 'tip', 'warn', 'list', 'compare', 'table', 'vocab', 'ex', 'dialog', 'letters', 'sounds', 'widget']);
const WIDGETS = new Set(['conj', 'numbers', 'readdrill', 'ncl']);

function markup(where, s) {
  if (typeof s !== 'string') return;
  const open = (s.match(/\[\[/g) || []).length, close = (s.match(/\]\]/g) || []).length;
  if (open !== close) err(where, `unbalanced [[ ]] in “${s.slice(0, 60)}”`);
  if (/\*\*/.test(s) && (s.match(/\*\*/g) || []).length % 2) err(where, `odd ** in “${s.slice(0, 60)}”`);
  if (/ {2,}/.test(s.replace(/\n/g, ''))) warns.push(`${where}: double space in “${s.slice(0, 50)}”`);
  if (/\s[?!:;]/.test(s) === false && /[a-zé][?!;](\s|$)/.test(s) && /\[\[[^\]]*[a-zé][?!;]\]\]/.test(s)) warns.push(`${where}: French ?!; usually takes a (narrow) space before it: “${s.slice(0, 60)}”`);
}
function walk(where, v) {
  if (typeof v === 'string') markup(where, v);
  else if (Array.isArray(v)) v.forEach((x, i) => walk(where, x));
  else if (v && typeof v === 'object') Object.values(v).forEach((x) => walk(where, x));
}
function quiz(where, qs) {
  if (!Array.isArray(qs) || qs.length < 3) err(where, 'quiz has fewer than 3 questions');
  (qs || []).forEach((q, i) => {
    const w = `${where} q${i + 1}`;
    if (!q.q) err(w, 'missing question text');
    const t = q.t || (q.o ? 'mc' : q.a ? 'type' : '?');
    if (t === 'mc') {
      if (!Array.isArray(q.o) || q.o.length < 2) err(w, 'mc needs ≥2 options');
      else if (new Set(q.o.map((x) => String(x).trim())).size !== q.o.length) err(w, 'duplicate mc options');
    } else if (t === 'type') {
      const a = Array.isArray(q.a) ? q.a : [q.a];
      if (!a.length || a.some((x) => !x || typeof x !== 'string')) err(w, 'type needs string answers');
    } else if (t === 'order') {
      if (typeof q.a !== 'string' || q.a.trim().split(/\s+/).length < 2) err(w, 'order needs a sentence of ≥2 words');
      if (q.a !== q.a.trim()) err(w, 'order answer has leading/trailing spaces');
    } else err(w, 'unknown question type ' + t);
  });
}

/* ------------------------------- Course -------------------------------- */
const C = win.COURSE;
const ids = new Map();
const nums = C.stages.map((s) => s.n).sort((a, b) => a - b);
nums.forEach((n, i) => { if (n !== i) err('course', `stage numbers not 0..N (got ${nums.join(',')})`); });
let nl = 0;
for (const st of C.stages) {
  for (const k of ['title', 'fr', 'level', 'blurb']) if (!st[k]) err(`stage ${st.n}`, `missing ${k}`);
  for (const L of st.lessons) {
    nl++;
    const w = `lesson ${L.id}`;
    if (ids.has(L.id)) err(w, 'duplicate id'); ids.set(L.id, st.n);
    for (const k of ['id', 'title', 'fr', 'minutes', 'goals', 'blocks']) if (!L[k]) err(w, `missing ${k}`);
    if (!/^[a-z0-9-]+$/.test(L.id)) err(w, 'id must be lowercase-dashed');
    (L.blocks || []).forEach((b, i) => {
      if (!BLOCKS.has(b.t)) err(`${w} block ${i}`, `unknown block type ${b.t}`);
      if (b.t === 'widget' && !WIDGETS.has(b.name)) err(`${w} block ${i}`, `unknown widget ${b.name}`);
      if (b.t === 'widget' && b.name === 'conj') String(b.verbs || '').split(',').filter(Boolean).forEach((v) => { if (!FR.conjugate(v, b.tense || 'present')) err(`${w} block ${i}`, `engine can’t conjugate ${v}`); });
      if (b.t === 'table') { (b.rows || []).forEach((r, j) => { if (r.length !== b.cols.length) err(`${w} block ${i}`, `table row ${j} has ${r.length} cells for ${b.cols.length} columns`); }); }
      if ((b.t === 'vocab' || b.t === 'ex') && !(b.items || []).length) err(`${w} block ${i}`, 'empty items');
      if (b.t === 'dialog' && !(b.lines || []).length) err(`${w} block ${i}`, 'empty dialog');
    });
    if (st.n > 0) quiz(w, L.quiz);
    walk(w, L);
  }
}

/* ------------------------------- Readers ------------------------------- */
const rids = new Set();
for (const R of win.READERS || []) {
  const w = `reader ${R.id}`;
  if (rids.has(R.id)) err(w, 'duplicate id'); rids.add(R.id);
  if (!['A1', 'A2', 'B1', 'B2', 'C1'].includes(R.level)) err(w, 'bad level');
  if (!(R.paras || []).length) err(w, 'no paragraphs');
  (R.paras || []).forEach((p, i) => p.forEach((s, j) => { if (!Array.isArray(s) || s.length < 2 || !s[0] || !s[1]) err(w, `para ${i} sentence ${j} needs [fr, en]`); }));
  if (R.quiz) quiz(w, R.quiz);
  walk(w, R);
}

/* ------------------------------- Canada -------------------------------- */
for (const id of Object.keys(win.CANADA_NOTES || {})) if (!ids.has(id)) err('CANADA_NOTES', `unknown lesson id ${id}`);
walk('canada', win.CANADA_NOTES); walk('canada page', win.CANADA_PAGE);

/* --------------------------------- TCF ---------------------------------- */
const T = win.TCF, LV = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
const wc = (s) => s.trim().split(/\s+/).length;
(T.co || []).forEach((x, i) => {
  const w = `TCF co ${i + 1}`;
  if (!LV.includes(x.lv)) err(w, 'bad level');
  if (!(x.lines || []).length || x.lines.some((l) => l.length !== 2 || !l[1])) err(w, 'lines must be [speaker, text]');
  if (!x.q || !Array.isArray(x.o) || x.o.length !== 4) err(w, 'needs a question and 4 options');
  if (new Set(x.o).size !== x.o.length) err(w, 'duplicate options');
  if (!x.why) err(w, 'missing explanation');
});
(T.ce || []).forEach((x, i) => {
  const w = `TCF ce ${i + 1}`;
  if (!LV.includes(x.lv)) err(w, 'bad level');
  if (!x.text || !x.q || !Array.isArray(x.o) || x.o.length !== 4) err(w, 'needs text, question and 4 options');
  if (new Set(x.o).size !== x.o.length) err(w, 'duplicate options');
  if (!x.why) err(w, 'missing explanation');
});
const RANGE = { 1: [60, 120], 2: [120, 150], 3: [120, 180] };
for (const t of [1, 2, 3]) (T.ee[t] || []).forEach((p, i) => {
  const w = `TCF ee task ${t} prompt ${i + 1}`;
  if (!p.p) err(w, 'missing prompt');
  if (t === 3 && (!p.docs || p.docs.length !== 2)) err(w, 'task 3 needs 2 documents');
  if (p.model) { const n = wc(p.model); if (n < RANGE[t][0] || n > RANGE[t][1]) err(w, `model has ${n} words, outside ${RANGE[t].join('–')}`); }
});
if (!(T.eo.t1 || []).length || !(T.eo.t2 || []).length || !(T.eo.t3 || []).length) err('TCF eo', 'empty task list');
(T.eo.t2 || []).forEach((c, i) => { if (!c.s || !(c.tips || []).length) err(`TCF eo t2 ${i + 1}`, 'needs s and tips'); });

/* ------------------------------ Lexicon -------------------------------- */
const lexN = win.LEXICON ? (win.LEXICON.rows || []).length : 0;
if (lexN < 3000) err('lexicon', `only ${lexN} entries`);

console.log(`${C.stages.length} stages, ${nl} lessons, ${rids.size} readers, ${(T.co || []).length}+${(T.ce || []).length} TCF MCQ, ${lexN} lexicon lemmas`);
if (warns.length) console.log(`${warns.length} warnings:\n  ` + warns.slice(0, 30).join('\n  ') + (warns.length > 30 ? '\n  …' : ''));
if (errs.length) { console.log(`\n${errs.length} ERRORS:\n  ` + errs.join('\n  ')); process.exit(1); }
console.log('Content OK');
