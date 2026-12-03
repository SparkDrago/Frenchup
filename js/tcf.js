/* ==========================================================================
   TCF Canada centre
   #tcf       hub: format, NCLC calculator, strategy lessons
   #tcf-co    listening practice (recordings played once, as in the exam)
   #tcf-ce    reading practice
   #tcf-ee    writing trainer: 3 tasks, timer, TCF word counter, models
   #tcf-eo    speaking trainer: 3 tasks with official timings, recording
   #tcf-mock  mini mock (listening + reading) with an estimated level
   Format and NCLC table: France Éducation international; IRCC (Dec 2026).
   ========================================================================== */
(window.KG_PLUGINS = window.KG_PLUGINS || []).push(function (A) {
  'use strict';
  const { store, $, $$, esc, rich, toast, shuffle } = A;
  const FR = window.FR, D = window.TCF;
  if (!D) return;
  const page = (title, sub, lede, crumbs) => `<header class="page-head"><div class="wrap">${crumbs ? `<div class="crumbs">${crumbs}</div>` : ''}<h1>${esc(title)}</h1>${sub ? `<div class="kgt">${esc(sub)}</div>` : ''}${lede ? `<p>${lede}</p>` : ''}</div></header>`;
  const CRUMB = '<a href="#tcf">TCF Canada</a>';
  const LV = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

  /* ------------------------------ NCLC table ------------------------------ */
  // IRCC equivalency chart for TCF Canada (canada.ca, Dec 2026). [nclc, reading, writing, listening, speaking] minimums
  const NCLC = [[10, 549, 16, 549, 16], [9, 524, 14, 523, 14], [8, 499, 12, 503, 12], [7, 453, 10, 458, 10], [6, 406, 7, 398, 7], [5, 375, 6, 369, 6], [4, 342, 4, 331, 4]];
  const SKILL = { ce: 1, ee: 2, co: 3, eo: 4 };
  function nclcOf(skill, score) {
    const col = SKILL[skill];
    if (score == null || isNaN(score)) return null;
    for (const row of NCLC) if (score >= row[col]) return row[0];
    return 0; // below NCLC 4
  }
  A.HOOKS.nclWidget = function (el) {
    const saved = (store.d.settings.tcfScores) || {};
    const row = (k, label, max) => `<div class="ncl-row"><label for="ncl-${k}">${label}</label><input id="ncl-${k}" data-k="${k}" type="number" inputmode="numeric" min="0" max="${max}" placeholder="0–${max}" value="${saved[k] != null ? esc(saved[k]) : ''}"><span class="ncl-badge" data-b="${k}">—</span></div>`;
    el.innerHTML = `<div class="panel"><h3 style="margin-top:0">NCLC calculator</h3><p class="voice-note">Enter your TCF Canada scores (or a mock result) to see the NCLC level IRCC would give each skill.</p>
      ${row('co', 'Listening (CO) /699', 699)}${row('ce', 'Reading (CE) /699', 699)}${row('ee', 'Writing (EE) /20', 20)}${row('eo', 'Speaking (EO) /20', 20)}
      <div class="ncl-out" aria-live="polite"></div><p class="voice-note">From IRCC’s equivalency chart for TCF Canada (December 2026). Always check the current table on canada.ca.</p></div>`;
    const draw = () => {
      const vals = {}, lv = {};
      $$('input[data-k]', el).forEach((i) => { const v = i.value === '' ? null : Number(i.value); vals[i.dataset.k] = v; lv[i.dataset.k] = nclcOf(i.dataset.k, v); });
      Object.keys(lv).forEach((k) => { const b = $(`[data-b="${k}"]`, el); const n = lv[k]; b.textContent = n == null ? '—' : n === 0 ? 'below 4' : 'NCLC ' + n + (n === 10 ? '+' : ''); b.className = 'ncl-badge ' + (n == null ? '' : n >= 7 ? 'ok' : 'low'); });
      const known = Object.values(lv).filter((x) => x != null);
      const out = $('.ncl-out', el);
      if (known.length < 4) { out.innerHTML = '<p class="voice-note">Fill in all four to see your overall result.</p>'; }
      else {
        const min = Math.min(...known);
        const weakest = Object.keys(lv).filter((k) => lv[k] === min).map((k) => ({ co: 'listening', ce: 'reading', ee: 'writing', eo: 'speaking' }[k])).join(' and ');
        const need = (k) => { const col = SKILL[k]; const r = NCLC.find((x) => x[0] === 7); return r[col]; };
        const gaps = Object.keys(lv).filter((k) => lv[k] < 7).map((k) => `${{ co: 'listening', ce: 'reading', ee: 'writing', eo: 'speaking' }[k]}: ${vals[k]} → at least ${need(k)}`);
        out.innerHTML = `<p><span class="big">${min >= 7 ? '✓ NCLC 7 in all four' : 'Lowest: NCLC ' + (min || 'below 4')}</span></p><p>${min >= 7 ? 'You meet the NCLC 7 threshold in every skill.' : `Your weakest skill is ${esc(weakest)}. To reach NCLC 7: ${esc(gaps.join(' · '))}.`}</p>`;
      }
      store.d.settings.tcfScores = vals; store.save(true);
    };
    el.addEventListener('input', draw);
    draw();
  };
  if (A.WIDGETS && !A.WIDGETS.ncl) A.WIDGETS.ncl = (el) => A.HOOKS.nclWidget(el);

  /* -------------------------------- Timer --------------------------------- */
  function timer(el, seconds, onEnd, label) {
    let left = seconds, id = null, running = false;
    el.innerHTML = `<div class="timer-wrap"><span class="voice-note">${esc(label || '')}</span><div class="timer" aria-live="off">${fmt(left)}</div><div class="timer-bar"><i style="width:100%"></i></div>
      <div class="quiz-actions"><button class="btn btn-ink btn-sm" data-tm="go">Start</button><button class="btn btn-line btn-sm" data-tm="reset">Reset</button></div></div>`;
    const disp = $('.timer', el), bar = $('.timer-bar i', el), go = $('[data-tm="go"]', el);
    const draw = () => { disp.textContent = fmt(left); disp.classList.toggle('low', left <= 60); bar.style.width = (left / seconds) * 100 + '%'; };
    const stop = () => { clearInterval(id); id = null; running = false; go.textContent = 'Start'; };
    const tick = () => { left--; draw(); if (left <= 0) { stop(); left = 0; draw(); try { if (navigator.vibrate) navigator.vibrate([200, 100, 200]); } catch (e) { /* ignore */ } toast('Time is up!'); if (onEnd) onEnd(); } };
    el.addEventListener('click', (e) => {
      const b = e.target.closest('[data-tm]'); if (!b) return;
      if (b.dataset.tm === 'go') { if (running) { stop(); go.textContent = 'Resume'; } else { running = true; go.textContent = 'Pause'; id = setInterval(tick, 1000); } }
      if (b.dataset.tm === 'reset') { stop(); left = seconds; draw(); }
    });
    window.addEventListener('hashchange', stop, { once: true });
    return { start() { if (!running) go.click(); }, stop, get left() { return left; } };
  }
  const fmt = (s) => Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');

  /* ------------------------------ Hub page -------------------------------- */
  A.ROUTES.tcf = function tcf() {
    const main = A.main();
    const tile = (href, glyph, title, text) => `<a class="tool" href="${href}"><span class="glyph">${glyph}</span><h3>${title}</h3><p>${text}</p></a>`;
    const st = A.COURSE.stages.find((s) => s.n === 7);
    main.innerHTML = page('TCF Canada centre', 'Objectif NCLC 7', 'Everything for the French test IRCC accepts: the format, your NCLC level, and timed practice for all four parts, in the official task formats.') + `<div class="wrap" style="padding:30px 0 80px">
      <div class="cols-2" style="gap:24px">
        <div>${A.BLOCK.table({ cols: ['Test', 'Format', 'Time', 'Score'], rows: [['Listening', '39 MCQ, played once', '35 min', '/699'], ['Reading', '39 MCQ', '60 min', '/699'], ['Writing', '3 tasks: 60–120, 120–150, 120–180 words', '60 min', '/20'], ['Speaking', '3 tasks with an examiner', '12 min', '/20']], caption: 'Total 2 h 47 · results valid 2 years · source: France Éducation international.' })}
          ${A.BLOCK.warn({ title: 'Not DELF', html: 'For Express Entry, PR and citizenship, IRCC accepts only <b>TCF Canada</b> or <b>TEF Canada</b> for French.' })}</div>
        <div data-ncl></div>
      </div>
      <h2 style="margin-top:30px">Practise</h2>
      <div class="tools">
        ${tile('#tcf-co', '🎧', 'Listening', `${D.co.length} recordings from A1 to C1, played once as in the exam, with transcripts.`)}
        ${tile('#tcf-ce', '📄', 'Reading', `${D.ce.length} texts from signs to opinion pieces, with explanations.`)}
        ${tile('#tcf-ee', '✍', 'Writing', 'The 3 tasks with a timer, the TCF word counter, checklists and model answers.')}
        ${tile('#tcf-eo', '🎙', 'Speaking', 'The 3 tasks with official timings, role cards and recording.')}
        ${tile('#tcf-mock', '⏱', 'Mini mock', 'Timed listening + reading, with an estimated level.')}
      </div>
      <h2 style="margin-top:30px">Method lessons</h2>
      <ol class="lesson-list" style="max-width:720px">${st ? st.lessons.map((l) => `<li class="${A.isDone(l.id) ? 'done' : ''}"><a href="#lesson-${esc(l.id)}"><span class="num">${esc(l.num)}</span><span class="t">${esc(l.title)}</span></a></li>`).join('') : ''}</ol>
      <p class="voice-note" style="margin-top:20px">All practice material here is original, written for this course in the official formats. Real exams vary: use France Éducation international’s sample tasks and TV5MONDE’s TCF training too.</p></div>`;
    A.HOOKS.nclWidget($('[data-ncl]', main));
  };
  A.TITLES.tcf = 'TCF Canada centre';

  /* ------------------------ Listening & reading MCQ ----------------------- */
  function speakLines(lines, rate, done) {
    const vs = FR.speech.list || [];
    const voices = [FR.speech.voice, vs.find((v) => v !== FR.speech.voice && /^fr/i.test(v.lang)) || FR.speech.voice];
    const spk = {}; let n = 0;
    lines.forEach((l) => { if (!(l[0] in spk)) spk[l[0]] = n++; });
    if (!('speechSynthesis' in window) || !FR.speech.voice) { toast('No French voice on this device: read the transcript instead (see About the audio).'); if (done) done(false); return; }
    window.speechSynthesis.cancel();
    lines.forEach((l, i) => {
      const u = new SpeechSynthesisUtterance(l[1]);
      const k = spk[l[0]] % 2;
      u.voice = voices[k]; u.lang = voices[k].lang; u.rate = rate || FR.speech.rate; u.pitch = k && voices[0] === voices[1] ? 0.8 : 1;
      if (i === lines.length - 1) u.onend = () => done && done(true);
      window.speechSynthesis.speak(u);
    });
  }
  function estimate(results) { // results: [{lv, ok}]
    let best = null;
    for (const lv of LV) {
      const r = results.filter((x) => x.lv === lv); if (!r.length) continue;
      const acc = r.filter((x) => x.ok).length / r.length;
      if (acc >= 0.6) best = lv; else break;
    }
    return best;
  }
  const CEFR_NCLC = { A1: 'below NCLC 4', A2: 'about NCLC 4', B1: 'about NCLC 5–6', B2: 'about NCLC 7–8', C1: 'about NCLC 9–10', C2: 'NCLC 10+' };
  function mcqSession(main, kind, items, opts) {
    opts = opts || {};
    let i = 0, results = [], answered = false, plays = 0;
    const box = $('.tcf-q', main);
    const replay = () => store.d.settings.tcfReplay === true;
    const show = () => {
      if (i >= items.length) return finish();
      answered = false; plays = 0;
      const it = items[i];
      const order = shuffle(it.o.map((o, k) => ({ o, k })));
      box.innerHTML = `<div class="quiz-top"><span class="count">Question ${i + 1} of ${items.length} · level ${esc(it.lv)}</span><div class="bar" style="flex:1;max-width:240px"><i style="width:${(i / items.length) * 100}%"></i></div></div>
        ${kind === 'co' ? `<div class="panel" style="text-align:center"><button class="btn btn-gold" data-play>▶ Play the recording</button> <span class="plays">${replay() ? 'Practice mode: replays allowed' : 'Exam mode: played once'}</span></div>` : `<div class="task-box"><div class="doc">${esc(it.text)}</div></div>`}
        <div class="q">${esc(it.q)}</div>
        <div class="opts">${order.map((x, k) => `<button class="opt" data-k="${x.k}"><b>${'ABCD'[k]}.</b> ${esc(x.o)}</button>`).join('')}</div>
        <div class="fb"></div>${kind === 'co' ? `<div class="transcript">${it.lines.map((l) => (it.lines.length > 1 ? `<b>${esc(l[0])} :</b> ` : '') + esc(l[1])).join('<br>')}</div>` : ''}`;
    };
    const finish = () => {
      const right = results.filter((r) => r.ok).length, est = estimate(results);
      box.innerHTML = `<div style="text-align:center"><div class="score-big">${right} / ${results.length}</div>
        <p style="font-size:1.1rem">${est ? `Estimated level on these questions: <b>${est}</b> (${CEFR_NCLC[est]}).` : 'Not enough correct answers at A1 yet to estimate a level.'}</p>
        <p class="voice-note">A rough estimate from a short practice set, not a TCF score. The real test has 39 questions and its own scoring.</p>
        <div class="quiz-actions" style="justify-content:center"><button class="btn btn-ink" data-again>New session</button><a class="btn btn-line" href="#tcf">TCF centre</a></div></div>`;
      store.addXP(right * 2, 'tcf');
      const log = store.d.tcfLog || (store.d.tcfLog = []); log.unshift({ k: kind, t: Date.now(), right, total: results.length, est }); store.d.tcfLog = log.slice(0, 50); store.save();
      if (opts.onDone) opts.onDone(results, est);
    };
    box.addEventListener('click', (e) => {
      if (e.target.closest('[data-again]')) { A.route(); return; }
      const p = e.target.closest('[data-play]');
      if (p) {
        if (!replay() && plays >= 1) { toast('In the exam each recording is played once. Turn on practice mode to replay.'); return; }
        plays++; p.disabled = true; p.textContent = '🔊 Playing…';
        speakLines(items[i].lines, null, () => { p.disabled = !replay(); p.textContent = replay() ? '▶ Play again' : '✓ Played'; });
        return;
      }
      const o = e.target.closest('.opt'); if (!o || answered) return;
      if (kind === 'co' && plays === 0 && FR.speech.available()) { toast('Play the recording first.'); return; }
      answered = true;
      const ok = o.dataset.k === '0', it = items[i];
      results.push({ lv: it.lv, ok });
      $$('.opt', box).forEach((b) => { b.disabled = true; if (b.dataset.k === '0') b.classList.add('right'); });
      if (!ok) o.classList.add('wrong');
      $('.fb', box).innerHTML = `<div class="feedback ${ok ? 'right' : 'wrong'}" role="status"><b>${ok ? 'Correct!' : 'Not quite.'}</b> ${esc(it.why || '')}</div><div class="quiz-actions"><button class="btn btn-gold" data-nx>${i + 1 < items.length ? 'Next question' : 'See my result'}</button>${kind === 'co' ? '<button class="btn btn-line" data-tr>Show transcript</button>' : ''}</div>`;
    });
    box.addEventListener('click', (e) => {
      if (e.target.closest('[data-nx]')) { i++; show(); }
      if (e.target.closest('[data-tr]')) { const t = $('.transcript', box); if (t) t.classList.toggle('open'); }
    });
    show();
  }
  function pick(list, n) { // random sample, then sorted by level (progressive difficulty, like the exam)
    return shuffle(list).slice(0, n).sort((a, b) => LV.indexOf(a.lv) - LV.indexOf(b.lv));
  }
  A.ROUTES['tcf-co'] = function () {
    const main = A.main();
    main.innerHTML = page('Listening practice', 'Compréhension orale', 'Read the question first, then play the recording. As in the exam, each recording is played once and the questions get harder.', CRUMB) +
      `<div class="narrow" style="padding:26px 0 80px"><div class="seg" style="margin-bottom:14px"><button data-rp aria-pressed="${store.d.settings.tcfReplay === true}">Practice mode: allow replays</button></div><div class="tcf-q quiz"></div></div>`;
    main.addEventListener('click', (e) => { const b = e.target.closest('[data-rp]'); if (b) { store.d.settings.tcfReplay = !store.d.settings.tcfReplay; store.save(true); A.route(); } });
    mcqSession(main, 'co', pick(D.co, 10));
  };
  A.ROUTES['tcf-ce'] = function () {
    const main = A.main();
    main.innerHTML = page('Reading practice', 'Compréhension écrite', 'Read the question first, then find the answer in the text. In the exam: about 1 minute per question at the start, 2 minutes for the hard ones.', CRUMB) + '<div class="narrow" style="padding:26px 0 80px"><div class="tcf-q quiz"></div></div>';
    mcqSession(main, 'ce', pick(D.ce, 10));
  };
  A.ROUTES['tcf-mock'] = function () {
    const main = A.main();
    const co = pick(D.co, 15), ce = pick(D.ce, 15);
    main.innerHTML = page('Mini mock', 'Examen blanc', 'Part 1: 15 listening questions (about 13 minutes). Part 2: 15 reading questions (23 minutes). Same pace as the real test.', CRUMB) +
      `<div class="narrow" style="padding:26px 0 80px"><div class="tcf-timer"></div><div class="tcf-q quiz"></div></div>`;
    const t = timer($('.tcf-timer', main), 13 * 60, null, 'Part 1 · Listening');
    t.start();
    mcqSession(main, 'co', co, { onDone: (r1, e1) => {
      const btn = document.createElement('button'); btn.className = 'btn btn-gold'; btn.textContent = 'Start part 2: reading';
      $('.tcf-q', main).querySelector('.quiz-actions').prepend(btn);
      btn.addEventListener('click', () => {
        const fresh = $('.tcf-q', main).cloneNode(false); $('.tcf-q', main).replaceWith(fresh);
        const t2 = timer($('.tcf-timer', main), 23 * 60, null, 'Part 2 · Reading'); t2.start();
        mcqSession(main, 'ce', ce, { onDone: (r2, e2) => { $('.tcf-q', main).insertAdjacentHTML('beforeend', `<div class="panel" style="margin-top:16px"><h3>Mock summary</h3><p>Listening: <b>${e1 || 'below A1'}</b> (${CEFR_NCLC[e1] || '—'}) · Reading: <b>${e2 || 'below A1'}</b> (${CEFR_NCLC[e2] || '—'})</p><p class="voice-note">Rough estimates only. For NCLC 7 you need B2-level control in each skill.</p></div>`); } });
      });
    } });
  };
  A.TITLES['tcf-co'] = 'Listening practice'; A.TITLES['tcf-ce'] = 'Reading practice'; A.TITLES['tcf-mock'] = 'Mini mock';

  /* -------------------------------- Writing ------------------------------- */
  const RANGE = { 1: [60, 120], 2: [120, 150], 3: [120, 180] };
  const TIME = { 1: 12, 2: 20, 3: 25 };
  const CHECK = {
    1: ['Greeting and sign-off fit the reader (tu / vous).', 'The reason for writing is clear in the first sentence.', 'Every point in the instruction is answered.', 'At least two linking words (d’abord, ensuite, parce que…).', 'Present, past and future are used correctly.', 'Word count between 60 and 120.'],
    2: ['The format fits (article title, letter greeting…).', 'The context is set (imparfait) and events are told (passé composé).', 'Your opinions and feelings are clearly expressed.', 'The purpose is reached: request, advice, complaint…', 'At least one complex structure: relative, subjunctive, hypothesis.', 'Word count between 120 and 150.'],
    3: ['An introduction presents the topic as a question.', 'Both documents are summarised in your own words (no copying).', 'A contrast connector links them (alors que, en revanche…).', 'Your opinion is clear and supported by an argument and an example.', 'A concession (certes… mais) and a conclusion.', 'Word count between 120 and 180.']
  };
  const wcount = (s) => (s.trim() ? s.trim().split(/\s+/).length : 0);
  A.ROUTES['tcf-ee'] = function () {
    const main = A.main();
    let task = 1, idx = 0;
    main.innerHTML = page('Writing trainer', 'Expression écrite', 'Choose a task, start the timer and write. The counter uses the TCF rule: one word = anything between two spaces. Your drafts are saved on this device.', CRUMB) +
      `<div class="wrap" style="padding:26px 0 80px"><div class="seg">${[1, 2, 3].map((t) => `<button data-task="${t}" aria-pressed="${t === task}">Task ${t} · ${RANGE[t][0]}–${RANGE[t][1]} words</button>`).join('')}</div><div class="ee-box" style="margin-top:18px"></div></div>`;
    const box = $('.ee-box', main);
    const draftKey = () => `ee-${task}-${idx}`;
    const draw = () => {
      const list = D.ee[task], p = list[idx % list.length];
      const drafts = store.d.tcfDrafts || {};
      box.innerHTML = `<div class="cols-2" style="gap:24px;align-items:start"><div>
          <div class="task-box"><b>Task ${task}</b> · prompt ${idx % list.length + 1} of ${list.length}<p style="margin:.5em 0 0;font-family:var(--f-kg)">${esc(p.p)}</p>${p.docs ? `<div class="docs">${p.docs.map((d) => `<div class="doc">${esc(d)}</div>`).join('')}</div>` : ''}</div>
          <textarea class="type-in ee-ta" rows="14" placeholder="Écrivez votre texte ici…" spellcheck="false">${esc(drafts[draftKey()] || '')}</textarea>${A.keyboard()}
          <p>Words: <span class="wc">0</span> <span class="voice-note">(target ${RANGE[task][0]}–${RANGE[task][1]})</span></p>
          <div class="quiz-actions"><button class="btn btn-gold" data-done>I’ve finished: check my text</button><button class="btn btn-line" data-next>Another prompt</button><a class="btn btn-line" href="#community">Get it corrected in the community</a></div>
        </div><div><div class="ee-timer"></div><div class="ee-after"></div></div></div>`;
      timer($('.ee-timer', box), TIME[task] * 60, null, `Suggested time for task ${task}: ${TIME[task]} minutes (60 for all three)`);
      const ta = $('.ee-ta', box), wc = $('.wc', box);
      const upd = () => { const n = wcount(ta.value), r = RANGE[task]; wc.textContent = n; wc.className = 'wc ' + (n === 0 ? '' : n < r[0] || n > r[1] ? 'bad' : 'ok'); const d = store.d.tcfDrafts || (store.d.tcfDrafts = {}); d[draftKey()] = ta.value; store.save(true); };
      ta.addEventListener('input', upd); upd();
    };
    main.addEventListener('click', (e) => {
      const t = e.target.closest('[data-task]'); if (t) { task = +t.dataset.task; idx = 0; $$('[data-task]', main).forEach((b) => b.setAttribute('aria-pressed', String(b === t))); draw(); return; }
      if (e.target.closest('[data-next]')) { idx++; draw(); return; }
      const k = e.target.closest('[data-key]'); if (k) { const ta = $('.ee-ta', box); const v = k.dataset.key; ta.value = v === '⌫' ? ta.value.slice(0, -1) : ta.value + v; ta.dispatchEvent(new Event('input')); ta.focus(); return; }
      if (e.target.closest('[data-done]')) {
        const ta = $('.ee-ta', box), n = wcount(ta.value), r = RANGE[task], p = D.ee[task][idx % D.ee[task].length];
        const ok = n >= r[0] && n <= r[1];
        $('.ee-after', box).innerHTML = `<div class="${ok ? 'tip' : 'warn'}"><div class="tag">${ok ? 'Word count OK' : 'Word count outside the range'}</div><p>${n} words. ${ok ? 'Good.' : `The TCF requires ${r[0]}–${r[1]} words for task ${task}: outside the range, a task can be rated “A1 non atteint”.`}</p></div>
          <h3>Check your text</h3><ul class="checklist">${CHECK[task].map((c) => `<li><label><input type="checkbox"> ${esc(c)}</label></li>`).join('')}</ul>
          ${p.model ? `<h3>Model answer (${wcount(p.model)} words)</h3><div class="model">${esc(p.model)}</div><p class="voice-note">One possible answer at about B2 level. Compare the structure, not the exact words.</p>` : '<p class="voice-note">No model for this prompt: compare with the models for prompt 1, and post your text in the community for corrections.</p>'}`;
        store.addXP(ok ? 15 : 5, 'writing');
      }
    });
    draw();
  };
  A.TITLES['tcf-ee'] = 'Writing trainer';

  /* ------------------------------- Speaking ------------------------------- */
  A.ROUTES['tcf-eo'] = function () {
    const main = A.main();
    let task = 1, rec = null, chunks = [], url = null;
    main.innerHTML = page('Speaking trainer', 'Expression orale', 'Answer out loud as if the examiner were in front of you. Record yourself, then listen back with the checklist. Use vous.', CRUMB) +
      `<div class="wrap" style="padding:26px 0 80px"><div class="seg">${[['1', 'Task 1 · interview · 2 min'], ['2', 'Task 2 · interaction · 2 + 3 ½ min'], ['3', 'Task 3 · opinion · 4 ½ min']].map((t) => `<button data-t="${t[0]}" aria-pressed="${t[0] === '1'}">${t[1]}</button>`).join('')}</div><div class="eo-box" style="margin-top:18px"></div></div>`;
    const box = $('.eo-box', main);
    const recUI = () => `<div class="quiz-actions"><button class="btn ${rec ? 'btn-gold' : 'btn-ink'}" data-rec>${rec ? '■ Stop recording' : '● Record my answer'}</button>${url ? '<button class="btn btn-line" data-play>▶ Listen to my answer</button>' : ''}</div>`;
    const tips = {
      1: ['Answer in full sentences and develop: 3–5 sentences per question.', 'Use several tenses: present, passé composé, imparfait, future.', 'Give details: names, places, reasons (parce que, car).', 'If you don’t understand, ask: Pourriez-vous répéter, s’il vous plaît ?'],
      2: ['Open politely and say why you’re calling.', 'Ask 6–8 different questions with varied forms (est-ce que, inversion, pourriez-vous…).', 'React to the answers and ask follow-up questions.', 'Close: summarise and thank.'],
      3: ['Rephrase the question to start.', 'Give a clear position, then 2 arguments with examples.', 'Concede (certes…, mais…) and conclude.', 'Use connectors: d’abord, ensuite, en revanche, c’est pourquoi, en conclusion.']
    };
    const draw = () => {
      url = null;
      let html = '';
      if (task === 1) {
        const q = shuffle(D.eo.t1).slice(0, 4);
        html = `<div class="task-box"><b>The examiner asks:</b><ol>${q.map((x) => `<li style="font-family:var(--f-kg);font-size:1.1rem">${esc(x)} ${A.sayBtn(x)}</li>`).join('')}</ol><p class="voice-note">In the real task the examiner leads a 2-minute conversation. Answer each question for about 30 seconds.</p></div><div class="eo-timer"></div>`;
      } else if (task === 2) {
        const c = shuffle(D.eo.t2)[0];
        html = `<div class="task-box"><b>Situation</b><p style="font-family:var(--f-kg);font-size:1.1rem;margin:.4em 0">${esc(c.s)}</p><p class="voice-note">You have 2 minutes to prepare your questions, then about 3 ½ minutes of conversation with the examiner (5 ½ minutes in total).</p></div>
          <div class="cols-2" style="gap:20px"><div><div class="eo-prep"></div><textarea class="type-in" rows="5" placeholder="Your notes: questions to ask…"></textarea></div><div><div class="eo-timer"></div></div></div>
          <details style="margin-top:12px"><summary>Show ideas for questions (after preparing!)</summary><ul>${c.tips.map((t) => `<li>${esc(t)}</li>`).join('')}</ul><p class="voice-note">Question forms: Est-ce que… ? · Pourriez-vous me dire si… ? · J’aimerais savoir combien… · Serait-il possible de… ?</p></details>`;
      } else {
        const q = shuffle(D.eo.t3)[0];
        html = `<div class="task-box"><b>The examiner asks:</b><p style="font-family:var(--f-kg);font-size:1.25rem;margin:.4em 0">${esc(q)} ${A.sayBtn(q)}</p><p class="voice-note">No preparation: start speaking right away. Aim for at least 2 minutes of continuous speech before the examiner’s follow-up questions.</p></div><div class="eo-timer"></div>`;
      }
      box.innerHTML = html + `<div class="eo-rec">${recUI()}</div><h3 style="margin-top:20px">Checklist</h3><ul class="checklist">${tips[task].map((t) => `<li><label><input type="checkbox"> ${esc(t)}</label></li>`).join('')}</ul><div class="quiz-actions"><button class="btn btn-line" data-new>New question</button></div>`;
      if (task === 1) timer($('.eo-timer', box), 120, null, 'Task 1: 2 minutes');
      if (task === 2) { timer($('.eo-prep', box), 120, () => toast('Preparation over: start the conversation timer.'), 'Preparation: 2 minutes'); timer($('.eo-timer', box), 210, null, 'Conversation: 3 ½ minutes'); }
      if (task === 3) timer($('.eo-timer', box), 270, null, 'Task 3: 4 ½ minutes');
      if (task === 3) { const q3 = $('.task-box [data-say]', box); if (q3) setTimeout(() => A.say(q3.dataset.say), 300); }
    };
    main.addEventListener('click', async (e) => {
      const t = e.target.closest('[data-t]'); if (t) { if (rec) rec.stop(); task = +t.dataset.t; $$('[data-t]', main).forEach((b) => b.setAttribute('aria-pressed', String(b === t))); draw(); return; }
      if (e.target.closest('[data-new]')) { if (rec) rec.stop(); draw(); return; }
      if (e.target.closest('[data-play]') && url) { new Audio(url).play(); return; }
      if (e.target.closest('[data-rec]')) {
        if (rec) { rec.stop(); return; }
        try {
          const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
          rec = new MediaRecorder(stream); chunks = [];
          rec.ondataavailable = (ev) => chunks.push(ev.data);
          rec.onstop = () => { stream.getTracks().forEach((x) => x.stop()); url = URL.createObjectURL(new Blob(chunks, { type: rec.mimeType })); rec = null; $('.eo-rec', box).innerHTML = recUI(); store.addXP(8, 'speaking'); toast('Recorded. Listen back with the checklist.'); };
          rec.start(); $('.eo-rec', box).innerHTML = recUI();
          setTimeout(() => { if (rec && rec.state === 'recording') rec.stop(); }, 6 * 60 * 1000);
        } catch (err) { toast('The microphone isn’t available. Allow microphone access, or just practise out loud with the timer.'); }
      }
    });
    draw();
  };
  A.TITLES['tcf-eo'] = 'Speaking trainer';
});
