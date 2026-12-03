/* ==========================================================================
   Français — app
   Hash-routed single page app. No build step, no dependencies.
   Routes: #home #course #lesson-<id> #check-<stage> #sounds #machine #cards
           #readers #reader-<id> #cheatsheet #plan #canada #about-audio
   ========================================================================== */
(function () {
  'use strict';
  const KG = window.FR;
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const shuffle = (a) => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  const hasCyr = (s) => /[a-zàâäéèêëîïôöùûüçœ]/i.test(s); // “looks like target-language text”
  let main = $('#main');
  const HOOKS = {};

  /* ------------------------------ Storage ------------------------------ */
  const KEY = 'francais-v1';
  const store = {
    d: { done: {}, srs: {}, tl: true, ar: true, streak: { last: '', count: 0 }, reviews: 0, xp: {}, words: {}, plan: null, certs: {}, placement: null, mistakes: [], stats: {}, settings: {}, mod: 0 },
    load() { try { const x = JSON.parse(localStorage.getItem(KEY) || 'null'); if (x) Object.assign(this.d, x); } catch (e) { /* storage blocked */ } },
    save(quiet) {
      if (!quiet) this.d.mod = Date.now();
      try { localStorage.setItem(KEY, JSON.stringify(this.d)); } catch (e) { /* ignore */ }
      if (!quiet) document.dispatchEvent(new CustomEvent('kg-save'));
    },
    today() { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); },
    addXP(n, why) {
      n = Math.max(0, Math.round(n)); if (!n) return;
      const t = this.today(); this.d.xp[t] = (this.d.xp[t] || 0) + n;
      this.tick(); this.save();
      document.dispatchEvent(new CustomEvent('kg-xp', { detail: { n, why } }));
    },
    tick() {
      const today = this.today();
      const yd = new Date(Date.now() - 864e5);
      const y = yd.getFullYear() + '-' + String(yd.getMonth() + 1).padStart(2, '0') + '-' + String(yd.getDate()).padStart(2, '0');
      const s = this.d.streak;
      if (s.last === today) return;
      s.count = s.last === y ? s.count + 1 : 1; s.last = today; this.save();
    }
  };
  store.load();

  /* ------------------------------ Course ------------------------------- */
  const COURSE = window.COURSE || { stages: [] };
  COURSE.stages.sort((a, b) => a.n - b.n);
  const LESSONS = [];
  COURSE.stages.forEach((st) => st.lessons.forEach((l, i) => { l.stage = st; l.num = st.n + '.' + (i + 1); LESSONS.push(l); }));
  const byId = (id) => LESSONS.find((l) => l.id === id);
  const isDone = (id) => (store.d.done[id] || 0) >= 0.8;

  /* ---------------------------- Rich text ------------------------------ */
  const ICON_SAY = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H2v6h4l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/></svg>';
  const plain = (s) => String(s).replace(/\|/g, '');
  function chips(s) {
    return String(s).split(/(\s+)/).map((word) => {
      if (!word.includes('|')) return esc(word);
      const m = word.match(/^(.*?)([.,!?…:;»”"]*)$/);
      return m[1].split('|').map((p, i) => `<span class="m m${i === 0 ? 0 : ((i - 1) % 4) + 1}">${esc(p)}</span>`).join('') + esc(m[2]);
    }).join('');
  }
  const kgSpan = (s) => `<span class="kg" data-say="${esc(plain(s))}">${chips(s)}</span>`;
  const sayBtn = (s) => `<button class="say-btn" data-say="${esc(plain(s))}" aria-label="Listen to ${esc(plain(s))}">${ICON_SAY}</button>`;
  const tl = () => ''; // French needs no transliteration: listen instead
  function rich(html) {
    if (html == null) return '';
    return String(html).replace(/\[\[(.+?)\]\]/g, (m, t) => kgSpan(t));
  }
  /* Canada notes: Québec / Canadian usage for a word or phrase (toggle “Canada notes”). */
  const AR = window.CANADA || {};
  const AR_KEYS = Object.keys(AR).sort((a, b) => b.length - a.length);
  function arMatch(phrase) {
    const p = ' ' + plain(phrase).toLowerCase().replace(/[’']/g, '’').replace(/[.,!?…:;«»“”()]/g, ' ') + ' ';
    const out = [];
    for (const k of AR_KEYS) { if (p.includes(' ' + k.toLowerCase() + ' ') && !out.includes(AR[k])) out.push(AR[k]); if (out.length > 1) break; }
    return out;
  }
  function arHint(phrase) {
    return arMatch(phrase).map((e) => `<span class="ar-hint"><span class="badge" aria-hidden="true">🍁</span>${e.ca ? `In Canada: <b class="kg">${esc(e.ca)}</b>` : 'Canada'}${e.note ? ` <i>— ${rich(e.note)}</i>` : ''}</span>`).join('');
  }
  const arWrap = (html) => String(html);
  const ARL = window.CANADA_NOTES || {};
  const para = (html) => { const h = rich(html); return /^\s*</.test(h) ? h : `<p>${h}</p>`; };

  /* ----------------------------- Blocks -------------------------------- */
  const BLOCK = {
    p: (b) => para(b.html),
    eli5: (b) => `<div class="eli5"><div class="tag">★ Like you’re five</div>${para(b.html)}</div>`,
    tip: (b) => `<div class="tip"><div class="tag">${rich(esc(b.title || 'Tip'))}</div>${para(b.html)}</div>`,
    warn: (b) => `<div class="warn"><div class="tag">${rich(esc(b.title || 'Watch out'))}</div>${para(b.html)}</div>`,
    list: (b) => `<${b.ordered ? 'ol' : 'ul'}>${b.items.map((i) => `<li>${rich(i)}</li>`).join('')}</${b.ordered ? 'ol' : 'ul'}>`,
    compare: (b) => { const fr = b.fr || b.kg; return `<div class="compare"><div class="cols">
        <div class="col"><div class="lang">English</div><div class="en-s">${rich(b.en)}</div></div>
        <div class="col"><div class="lang">French</div><div class="kg-s">${kgSpan(fr)} ${sayBtn(fr)}</div>${b.ca ? `<div class="ar-hint ca-line"><span class="badge" aria-hidden="true">🍁</span>In Canada you’ll also hear: <b class="kg">${esc(b.ca)}</b></div>` : ''}</div></div>
        ${b.gloss || b.note ? `<div class="foot">${b.gloss ? `<b>Word by word:</b> ${esc(b.gloss)}` : ''}${b.gloss && b.note ? '<br>' : ''}${b.note ? rich(b.note) : ''}</div>` : ''}</div>`; },
    table: (b) => {
      const kc = b.kg || [];
      const cell = (c, i) => (kc.includes(i) && c && !String(c).includes('[[') && !/[<]/.test(c)) ? kgSpan(c) : rich(c);
      return `<div class="tbl-wrap"><table>${b.caption ? `<caption>${rich(b.caption)}</caption>` : ''}<thead><tr>${b.cols.map((c) => `<th scope="col">${rich(c)}</th>`).join('')}</tr></thead><tbody>${b.rows.map((r) => `<tr>${r.map((c, i) => `<td>${cell(c, i)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
    },
    vocab: (b) => `${b.title ? `<h3>${esc(b.title)}</h3>` : ''}<ul class="vocab">${b.items.map((v) => `<li>${sayBtn(v[0])}<div>${kgSpan(v[0])}<br>${tl(v[0])}</div><div class="en">${rich(v[1])}${v[2] ? `<span class="note">${rich(v[2])}</span>` : ''}${arHint(v[0])}</div></li>`).join('')}</ul>`,
    ex: (b) => `${b.title ? `<h3>${esc(b.title)}</h3>` : ''}<ul class="examples">${b.items.map((x) => `<li>${sayBtn(x[0])}<div>${kgSpan(x[0])}<br>${tl(x[0])}<span class="en">${rich(x[1])}</span>${x[2] ? `<span class="gloss">${rich(esc(x[2]))}</span>` : ''}${arHint(x[0])}</div></li>`).join('')}</ul>`,
    dialog: (b) => `<div class="dialog">${b.title ? `<h4>${esc(b.title)}</h4>` : ''}${b.lines.map((l, i) => {
      const side = l[0] === (b.lines[0][0]) ? 'a' : 'b';
      return `<div class="line ${side}"><div class="who" title="${esc(l[0])}">${esc(l[0].slice(0, 2))}</div><div class="bubble">${kgSpan(l[1])} ${sayBtn(l[1])}<br>${tl(l[1])}<span class="en">${rich(l[2])}</span></div></div>`;
    }).join('')}</div>`,
    letters: (b) => `<div class="letters">${b.items.map((ch) => letterCard(ch)).join('')}</div>`,
    sounds: (b) => `<div class="letters">${b.items.map((ch) => soundCard(ch)).join('')}</div>`,
    widget: (b) => WIDGETS[b.name] ? `<div class="widget" data-widget="${esc(b.name)}"${b.verbs ? ` data-verbs="${esc(b.verbs)}"` : ''}${b.tense ? ` data-tense="${esc(b.tense)}"` : ''}${b.max ? ` data-max="${esc(b.max)}"` : ''}${b.start ? ` data-start="${esc(b.start)}"` : ''}></div>` : ''
  };

  function letterCard(ch) {
    const L = (window.ALPHABET || []).find((x) => x.l === ch);
    if (!L) return '';
    return `<button class="letter" data-say="${esc(L.say || L.l)}" aria-label="Letter ${esc(L.l)}, said ${esc(L.s)}">
      <span class="big">${esc(L.l)}<small>${esc(L.l.toLowerCase())}</small></span>
      <span class="snd">${esc(L.s)}</span><span class="hint">${esc(L.h || '')}</span></button>`;
  }
  function soundCard(id) {
    const S = (window.SOUNDS || []).find((x) => x.id === id);
    if (!S) return '';
    return `<button class="letter ${S.g === 'new' ? 'special' : ''} ${S.g === 'trap' ? 'trap' : ''}" data-say="${esc(S.ex.map((e) => e[0]).join(', '))}" aria-label="Sound ${esc(S.sp)}. Examples ${esc(S.ex.map((e) => e[0]).join(', '))}">
      <span class="big" style="font-size:1.9rem">${esc(S.sp)}</span>
      <span class="snd">${esc(S.ipa)}</span><span class="hint">${esc(S.h)}</span>
      <span class="exw">${S.ex.map((e) => `${esc(e[0])} <span class="tl">${esc(e[1])}</span>`).join('<br>')}</span></button>`;
  }

  /* ---------------------------- Widgets -------------------------------- */
  const WIDGETS = {
    conj(el) { // mini conjugator inside lessons: data-verb, data-tense
      const verbs = (el.dataset.verbs || 'parler,être,avoir,aller,faire').split(',');
      const tense = el.dataset.tense || 'present';
      el.innerHTML = `<div class="panel"><div class="field"><label>Type any verb (infinitive), or pick one</label>
        <input class="cj-in" type="text" value="${esc(verbs[0])}" autocomplete="off" spellcheck="false" autocapitalize="off"></div>
        <div class="seg" style="margin-bottom:12px">${verbs.map((w) => `<button data-w="${esc(w)}">${esc(w)}</button>`).join('')}</div>
        <div class="out"></div><p class="voice-note"><a href="#machine">Open the full verb machine</a> for every tense.</p></div>`;
      const inp = $('.cj-in', el), out = $('.out', el);
      const draw = () => {
        const v = inp.value.trim();
        const c = KG.conjugate(v, tense);
        if (!c) { out.innerHTML = '<p class="voice-note">Type a French verb in the infinitive, like <i>parler</i>, <i>finir</i>, <i>prendre</i> or <i>se lever</i>.</p>'; return; }
        out.innerHTML = `<div class="tbl-wrap"><table class="conj"><tbody>${c.rows.filter(Boolean).map((r) => `<tr><td>${esc(r.p)}</td><td>${kgSpan(r.full)} ${sayBtn(r.full)}</td></tr>`).join('')}</tbody></table></div>${c.note ? `<p class="voice-note">${esc(c.note)}</p>` : ''}`;
      };
      inp.addEventListener('input', draw);
      el.addEventListener('click', (e) => { const b = e.target.closest('[data-w]'); if (b) { inp.value = b.dataset.w; draw(); } });
      draw();
    },
    numbers(el) {
      el.innerHTML = `<div class="panel"><div class="field"><label for="nw">Type a number</label><input id="nw" type="text" inputmode="numeric" value="${esc(el.dataset.start || '1984')}" style="font-family:var(--f-ui)"></div><div class="out"></div>
        <div class="quiz-actions"><button class="btn btn-line btn-sm" data-r>Random number</button></div></div>`;
      const inp = $('#nw', el), out = $('.out', el);
      const max = +(el.dataset.max || 999999999);
      const draw = () => {
        const n = parseInt(inp.value.replace(/\D/g, ''), 10);
        if (isNaN(n)) { out.innerHTML = '<p class="voice-note">Type digits, like 25 or 1984.</p>'; return; }
        const w = KG.number(Math.min(n, 999999999));
        const be = KG.number(Math.min(n, 999999999), { variant: 'be' }), ch = KG.number(Math.min(n, 999999999), { variant: 'ch' });
        out.innerHTML = `<p style="font-size:1.4rem">${kgSpan(w)} ${sayBtn(w)}</p>${n > 0 && n < 1000 ? `<p class="voice-note">Ordinal: ${kgSpan(KG.ordinal(n))} (${n}${n === 1 ? 'er' : 'e'})</p>` : ''}${be !== w ? `<p class="voice-note">Belgium: ${esc(be)}${ch !== be ? ' · Switzerland: ' + esc(ch) : ''} — France and Canada say ${esc(w)}.</p>` : ''}`;
      };
      inp.addEventListener('input', draw);
      el.addEventListener('click', (e) => { if (e.target.closest('[data-r]')) { inp.value = Math.min(max, [7, 15, 21, 48, 71, 80, 91, 99, 120, 365, 1000, 2026, 450, 81][Math.floor(Math.random() * 14)] + Math.floor(Math.random() * 3)); draw(); } });
      draw();
    },
    readdrill(el) {
      const words = (window.READ_DRILL || []);
      let i = 0;
      const draw = (show) => {
        const w = words[i % words.length];
        el.innerHTML = `<div class="panel" style="text-align:center"><p class="voice-note">Read it out loud first, using the rules. Then check.</p>
          <p style="font-family:var(--f-kg);font-size:2.4rem;font-weight:600;margin:0">${esc(w[0])}</p>
          ${show ? `<p style="font-size:1.1rem"><span class="tl">${esc(w[2] || '')}</span><br><b>${esc(w[1])}</b> ${sayBtn(w[0])}</p>` : '<p>&nbsp;</p>'}
          <div class="quiz-actions" style="justify-content:center">${show ? '<button class="btn btn-ink btn-sm" data-n>Next word</button>' : '<button class="btn btn-gold btn-sm" data-s>Check</button>'}</div></div>`;
        if (show) say(w[0]);
      };
      el.addEventListener('click', (e) => { if (e.target.closest('[data-s]')) draw(true); if (e.target.closest('[data-n]')) { i++; draw(false); } });
      i = Math.floor(Math.random() * Math.max(1, words.length)); if (words.length) draw(false);
    },
    ncl(el) { if (HOOKS.nclWidget) HOOKS.nclWidget(el); }
  };
  function mountWidgets(root) { $$('[data-widget]', root).forEach((el) => WIDGETS[el.dataset.widget](el)); }

  /* ------------------------------ Quiz --------------------------------- */
  const KBD = ['é', 'è', 'ê', 'ë', 'à', 'â', 'î', 'ï', 'ô', 'û', 'ù', 'ü', 'ç', 'œ', '’', 'É', 'À', 'Ç', '«', '»'];
  function keyboard() { return `<div class="kbd" aria-label="French accents">${KBD.map((k) => `<button type="button" data-key="${k}" class="${'éèàç'.includes(k) ? 'sp' : ''}">${k}</button>`).join('')}<button type="button" class="wide" data-key="⌫">⌫ delete</button></div>`; }

  function mountQuiz(el, qs, onFinish) {
    let i = 0, score = 0, done = false, wrong = [];
    function view() {
      if (i >= qs.length) return finish();
      done = false;
      const q = qs[i];
      let body = '';
      if (q.t === 'mc') {
        const opts = shuffle(q.o.map((o, k) => ({ o, k })));
        body = `<div class="opts">${opts.map((x) => `<button class="opt ${/^\s*\[\[[^\]]*\]\]\s*$/.test(x.o) ? 'kgopt' : ''}" data-k="${x.k}">${rich(x.o)}</button>`).join('')}</div>`;
      } else if (q.t === 'type') {
        body = `<input class="type-in" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Your answer" placeholder="Type in French — accents count">
          <div class="preview" aria-live="polite"></div>${keyboard()}
          <div class="quiz-actions"><button class="btn btn-ink" data-check>Check</button></div>`;
      } else if (q.t === 'order') {
        const words = q.a.replace(/[.,!?]/g, '').replace(/\s+([:;])/g, '$1').trim().split(/\s+/);
        const tiles = shuffle(words.concat(q.extra || []));
        body = `<div class="tiles answer" aria-label="Your sentence"></div><div class="tiles pool">${tiles.map((w, k) => `<button class="tile" data-tile="${k}">${esc(w)}</button>`).join('')}</div>
          <div class="quiz-actions"><button class="btn btn-ink" data-check>Check</button><button class="btn btn-line" data-clear>Clear</button></div>`;
      }
      el.innerHTML = `<div class="quiz-top"><span class="count">Question ${i + 1} of ${qs.length}</span><div class="bar" style="flex:1;max-width:240px"><i style="width:${(i / qs.length) * 100}%"></i></div></div>
        <div class="q">${rich(q.q)}${q.say ? ' ' + sayBtn(q.say) : ''}</div>${body}<div class="fb"></div>`;
      const inp = $('.type-in', el);
      if (inp) {
        inp.focus({ preventScroll: true });
        inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); done ? next() : checkType(); } });
      }
    }
    function feedback(kind, html) {
      const msg = { right: 'Correct!', wrong: 'Not quite.', almost: 'Almost!' }[kind];
      $('.fb', el).innerHTML = `<div class="feedback ${kind}" role="status"><b>${msg}</b> ${html || ''}</div><div class="quiz-actions"><button class="btn btn-gold" data-next>${i + 1 < qs.length ? 'Next question' : 'See my score'}</button></div>`;
      done = true;
      const nb = $('[data-next]', el); if (nb) nb.focus({ preventScroll: true });
    }
    function mark(ok) { if (ok) score++; else wrong.push(qs[i]); if (onFinish.onAnswer) onFinish.onAnswer(qs[i], ok); }
    function checkType() {
      const q = qs[i], inp = $('.type-in', el);
      const r = KG.check(inp.value, q.a);
      mark(r === 'right');
      const ans = `Answer: ${kgSpan(q.a[0])} ${sayBtn(q.a[0])}`;
      feedback(r, (r === 'right' ? (q.a.length > 1 || KG.norm(inp.value) !== KG.norm(q.a[0]) ? ans : '') : ans + (r === 'almost' ? ' — ' + KG.why() : '')) + (q.why ? `<br>${rich(q.why)}` : ''));
      inp.disabled = true;
    }
    function next() { i++; view(); }
    function finish() {
      const pct = qs.length ? score / qs.length : 1;
      const pass = pct >= 0.8;
      el.innerHTML = `<div style="text-align:center"><div class="score-big">${Math.round(pct * 100)}%</div>
        <p>${score} of ${qs.length} right. ${pass ? (onFinish.passText || 'Lesson complete — great work. Its words are now in your flashcards.') : (onFinish.failText || 'You need 80% to complete the lesson. Read the tricky part again, then retry — that’s how it sticks.')}</p>
        ${wrong.length ? `<div style="text-align:left;margin:14px 0"><h4>Review these</h4><ul>${wrong.map((q) => `<li>${rich(q.q)}${q.why ? `<br><span class="voice-note">${rich(q.why)}</span>` : ''}</li>`).join('')}</ul></div>` : ''}
        <div class="quiz-actions" style="justify-content:center"><button class="btn btn-line" data-retry>Try again</button>${onFinish.nextHref ? `<a class="btn btn-ink" href="${onFinish.nextHref}">Next lesson</a>` : ''}</div></div>`;
      onFinish(pct, wrong);
    }
    el.addEventListener('click', (e) => {
      const t = e.target;
      if (t.closest('[data-next]')) return next();
      if (t.closest('[data-retry]')) { i = 0; score = 0; wrong = []; return view(); }
      const q = qs[i];
      if (!q) return;
      const opt = t.closest('.opt');
      if (opt && !done && q.t === 'mc') {
        const ok = opt.dataset.k === '0';
        mark(ok);
        $$('.opt', el).forEach((b) => { b.disabled = true; if (b.dataset.k === '0') b.classList.add('right'); });
        if (!ok) opt.classList.add('wrong');
        return feedback(ok ? 'right' : 'wrong', q.why ? rich(q.why) : '');
      }
      const key = t.closest('[data-key]');
      if (key && !done) {
        const inp = $('.type-in', el); const k = key.dataset.key;
        inp.value = k === '⌫' ? inp.value.slice(0, -1) : inp.value + k; inp.focus(); inp.dispatchEvent(new Event('input'));
        return;
      }
      const tile = t.closest('.tile');
      if (tile && !done) {
        const ans = $('.tiles.answer', el), pool = $('.tiles.pool', el);
        (tile.parentElement === pool ? ans : pool).appendChild(tile);
        return;
      }
      if (t.closest('[data-clear]') && !done) { const pool = $('.tiles.pool', el); $$('.tiles.answer .tile', el).forEach((x) => pool.appendChild(x)); return; }
      if (t.closest('[data-check]') && !done) {
        if (q.t === 'type') return checkType();
        if (q.t === 'order') {
          const built = $$('.tiles.answer .tile', el).map((x) => x.textContent).join(' ');
          // Accepted orders: the answer, any q.alt, and (for one-comma sentences) the two halves swapped:
          // "Le samedi, je joue…" = "Je joue… le samedi".
          const okList = [q.a].concat(q.alt || []);
          okList.slice().forEach((a) => { const m = a.replace(/[.!?…]+\s*$/, '').split(/\s*,\s*/); if (m.length === 2 && !q.fixed) okList.push(m[1] + ' ' + m[0]); });
          const ok = okList.some((a) => KG.norm(built) === KG.norm(a));
          mark(ok);
          return feedback(ok ? 'right' : 'wrong', (ok ? '' : `Answer: ${kgSpan(q.a)} `) + sayBtn(q.a) + (q.why ? `<br>${rich(q.why)}` : ''));
        }
      }
    });
    view();
  }

  /* ------------------------------ Views -------------------------------- */
  const stageMark = (n, color) => `<div class="stage-mark"><svg viewBox="0 0 88 88" aria-hidden="true"><path d="M44 4c8 0 10 9 18 11s14-3 18 4-3 12-1 20 9 11 5 18-12 4-18 9-6 14-14 16-12-6-20-6-14 9-20 3 0-13-4-20-12-9-10-17 11-8 13-16S12 8 20 6s16 4 24-2z" fill="${color}"/><circle cx="44" cy="44" r="27" fill="none" stroke="rgba(255,255,255,.55)" stroke-width="1.6" stroke-dasharray="4 4"/></svg><span>${n}</span></div>`;
  const STAGE_COLORS = ['#6e4b00', '#d52b1e', '#0f2a63', '#1d3f8f', '#1e7a4c', '#7a1a24', '#0b1b40', '#9c5b00'];

  function stageProgress(st) { const d = st.lessons.filter((l) => isDone(l.id)).length; return { d, t: st.lessons.length, pct: st.lessons.length ? d / st.lessons.length : 0 }; }
  function nextLesson() { return LESSONS.find((l) => !isDone(l.id)) || LESSONS[LESSONS.length - 1]; }
  function allVocab() {
    const out = [], seen = new Set();
    LESSONS.forEach((l) => (l.blocks || []).forEach((b) => { if (b.t === 'vocab') b.items.forEach((v) => { const k = plain(v[0]); if (!seen.has(k)) { seen.add(k); out.push({ k, en: v[1].replace(/\[\[|\]\]/g, ''), lesson: l }); } }); }));
    if (HOOKS.extraVocab) HOOKS.extraVocab().forEach((x) => { if (!seen.has(x.k)) { seen.add(x.k); out.push(x); } });
    return out;
  }

  const CHAINS = [
    { name: '“Not”', pieces: [['Je', 'I'], ['ne', 'don’t'], ['parle', 'speak'], ['pas', '(not)'], ['anglais.', 'English']], en: [[0], [0, 1], [0, 1, 2], [0, 1, 2, 3], [0, 1, 2, 4]],
      notes: ['[[Je]] = I. Before a vowel it shrinks to [[j’]]: [[j’aime]], [[j’habite]].', '[[ne]] opens the “not” sandwich. On its own it means nothing yet.', '[[parle]] = speak. The final -e is silent: say “parl”.', '[[pas]] closes the sandwich: ne + verb + pas. In casual speech people drop ne, but in writing (and in the TCF) keep it.', 'Languages are masculine and take no capital letter: [[le français]], [[l’anglais]].'] },
    { name: 'Past', pieces: [['Elle', 'She'], ['est', 'has'], ['allée', 'gone'], ['au', 'to'], ['Canada.', 'Canada']], en: [[0], [0, 1], [0, 1, 2], [0, 1, 2, 3], [0, 1, 2, 3, 4]],
      notes: ['[[Elle]] = she.', '[[est]] normally means “is”. With about 15 movement verbs, French builds the past with être instead of avoir.', '[[allée]] = gone. The extra -e is there because the subject is a woman. It’s silent: allé and allée sound the same.', '[[au]] = à + le (“to the”). Countries have genders: le Canada (masculine) → au Canada.', 'Five pieces, and you’ve said a complete past-tense sentence.'] },
    { name: 'Question', pieces: [['Est-ce que', '(question)'], ['vous', 'you'], ['parlez', 'speak'], ['français', 'French'], ['?', '?']], en: [[0], [0, 1], [0, 2, 1], [0, 2, 1, 3], [0, 2, 1, 3, 4]],
      notes: ['[[Est-ce que]] (“is it that”) turns any sentence into a yes/no question. Say it “esk”.', '[[vous]] = you, polite or plural. Use it with strangers, officials and at work.', '[[parlez]] — the -ez ending always goes with vous, and sounds like “é”.', '[[français]] = French (the language). The final s is silent.', 'Three ways to ask: rising voice ([[Vous parlez français ?]]), est-ce que, or inversion ([[Parlez-vous français ?]]).'] }
  ];

  function home() {
    const nx = nextLesson();
    const started = Object.keys(store.d.done).length > 0;
    const vocabN = allVocab().length;
    main.innerHTML = `
    <section class="hero"><div class="wrap hero-grid">
      <div>
        <h1>French for Canada, from zero to NCLC 7.</h1>
        <p class="lede">A complete path for English speakers heading for TCF Canada: sounds and spelling first, then every grammar point from A1 to B2, in the order of the <i>L’atelier</i> books. Everything is explained simply, side by side with English, with spaced review and real exam training.</p>
        <div class="cta-row">
          <a class="btn btn-gold" href="#lesson-${esc(nx.id)}">${started ? 'Continue: ' + esc(nx.title) : 'Start lesson 1'}</a>
          <a class="btn btn-ghost" href="#tcf">TCF Canada centre</a>
        </div>
        <div class="hero-stats"><div><b>${COURSE.stages.length} stages</b>sounds → B2 → exam</div><div><b>${LESSONS.length} lessons</b>with practice tests</div><div><b>${vocabN}+ words</b>in spaced review</div>${store.d.streak.count ? `<div><b>${store.d.streak.count} day${store.d.streak.count === 1 ? '' : 's'}</b>your streak</div>` : ''}</div>
      </div>
      <div class="builder" aria-live="polite">
        <div class="builder-top"><strong style="font-family:var(--f-display);font-size:.9rem">Build a French sentence</strong>
          <div class="tabs seg">${CHAINS.map((c, i) => `<button data-chain="${i}" aria-pressed="${i === 0}">${c.name}</button>`).join('')}</div></div>
        <div class="builder-word"></div>
        <div class="builder-en"></div>
        <div class="builder-note"></div>
        <div class="builder-ctrl"><button class="btn btn-ink btn-sm" data-add>Add a piece</button><button class="btn btn-line btn-sm" data-reset>Start over</button><button class="btn btn-line btn-sm" data-sayword>${ICON_SAY.replace('<svg', '<svg width="16" height="16"')} Listen</button></div>
      </div>
    </div></section>

    <section class="section"><div class="wrap">
      <div class="section-head"><h2>Six ideas that make French click</h2><p>French isn’t chaotic. It keeps its logic in different places from English. Learn these six and every lesson after will feel familiar. The colours show which word matches which.</p></div>
      <div class="ideas">
        ${idea(1, 'Every noun is masculine or feminine', 'Even tables and ideas. The little word in front tells you which, so always learn a noun with its article: [[le livre]], [[la table]].', [['the', 1], ['book', 2], ['the', 3], ['table', 4]], [['le', 1], ['livre', 2], ['la', 3], ['table', 4]])}
        ${idea(2, 'The verb changes for every person', 'English says speak / speaks. French has a different ending for nearly every person, though several sound the same.', [['I', 1], ['speak', 2], ['we', 3], ['speak', 4]], [['je', 1], ['parl|e', 2], ['nous', 3], ['parl|ons', 4]], false)}
        ${idea(3, 'Many final letters are silent', '[[ils parlent]] sounds exactly like [[il parle]]. Spelling shows grammar that your ear can’t hear, which is why dictation and writing matter.', [['he', 1], ['speaks', 2], ['they', 3], ['speak', 4]], [['il', 1], ['parl|e', 2], ['ils', 3], ['parl|ent', 4]])}
        ${idea(4, 'Adjectives usually come after the noun', 'A red car is “a car red”. A small group of short, common adjectives (beau, bon, grand, petit, nouveau…) come first.', [['a', 1], ['red', 3], ['car', 2]], [['une', 1], ['voiture', 2], ['rouge', 3]])}
        ${idea(5, '“Not” is a sandwich', 'Two words wrap the verb: [[ne … pas]]. Never, nothing and no one work the same way: [[ne … jamais]], [[ne … rien]], [[ne … personne]].', [['I', 1], ['don’t', 2], ['eat', 3], ['meat', 4]], [['Je', 1], ['ne', 2], ['mange', 3], ['pas', 2], ['de viande', 4]])}
        ${idea(6, 'Two kinds of “you”', '[[tu]] for friends, family and children; [[vous]] for strangers, officials, interviews and anyone you’d call sir or madam. Vous is also the plural. In Canada people switch to tu sooner than in France, but start with vous.', [['Are', 3], ['you', 1], ['ready', 4], ['?', 5]], [['Tu', 1], ['es', 3], ['prêt', 4], ['?', 5]])}
      </div>
    </div></section>

    <section class="section" style="padding-top:0"><div class="wrap">
      <div class="section-head"><h2>The path to NCLC 7</h2><p>Eight stages, in order. Each lesson ends with a short test; score 80% and it’s marked complete. Each stage ends with a checkpoint that mixes in older material, so the foundations stay solid. At 45–60 minutes a day, most learners reach B1 in about a year and B2 / NCLC 7 in 18–24 months.</p></div>
      ${roadmap(true)}
    </div></section>

    <section class="section" style="padding-top:0"><div class="wrap">
      <div class="section-head"><h2>Tools you’ll use every day</h2></div>
      <div class="tools">
        <a class="tool big" href="#machine"><span class="glyph">je parl<span style="color:var(--gold)">e</span></span><h3>Verb machine</h3><p>Conjugate any verb in any tense, negative included, with the reasons spelled out. Plus articles, adjective endings and numbers.</p></a>
        <a class="tool" href="#tcf"><span class="glyph">TCF</span><h3>TCF Canada centre</h3><p>Format, NCLC calculator, timed writing and speaking tasks, listening and reading practice.</p></a>
        <a class="tool" href="#review"><span class="glyph">↻</span><h3>Review</h3><p>Smart review, flashcards and speaking practice. Words come back just before you’d forget them.</p></a>
        <a class="tool" href="#library"><span class="glyph">Lire</span><h3>Library</h3><p>Stories from A1 to B2 and your own texts. Tap any word; track the words you know.</p></a>
        <a class="tool" href="#sounds"><span class="glyph">é è ê</span><h3>Sounds & spelling</h3><p>Every French sound, how it’s spelled, and a reading drill.</p></a>
      </div>
      <a class="ar-band" href="#canada"><div><h3 style="margin:0 0 4px">Moving to Canada? Learn the French you’ll actually hear.</h3><span>Québec and Canadian words, accents, and the vocabulary of daily life and paperwork.</span></div><span class="ar-big">🍁 magasiner · courriel · dépanneur</span></a>
    </div></section>`;
    const dash = HOOKS.dashboard && HOOKS.dashboard();
    if (dash) { $('.hero', main).outerHTML = dash.html; if (dash.mount) dash.mount(main); } else builder();
  }

  function idea(n, title, text, en, kg, chainKg) {
    const row = (arr, cls) => `<div class="row ${cls}">${arr.map((w) => `<span class="w c${w[1]}">${cls === 'kgrow' ? chips(w[0]) : esc(w[0])}</span>`).join('')}</div>`;
    return `<article class="idea"><h3><span class="n">${n}</span>${esc(title)}</h3><p>${rich(text)}</p>
      <div class="mirror"><span class="lab">English</span>${row(en, '')}<span class="lab">French</span>${row(kg, 'kgrow')}</div></article>`;
  }

  function builder() {
    const box = $('.builder'); if (!box) return;
    let c = 0, step = 0, timer = null;
    const word = $('.builder-word', box), en = $('.builder-en', box), note = $('.builder-note', box);
    const draw = () => {
      const ch = CHAINS[c];
      const pcs = ch.pieces.slice(0, step);
      word.innerHTML = pcs.map((p, i) => `<span class="m m${i}" style="animation-delay:0s;margin-right:.25em">${esc(p[0])}</span>`).join('') || '<span style="color:var(--line)">…</span>';
      en.innerHTML = step ? ch.en[step - 1].map((i) => `<span class="m m${i}" ${i === 0 ? 'style="background:var(--mist)"' : ''}>${esc(ch.pieces[i][1])}</span>`).join('') : '';
      note.innerHTML = step ? rich(ch.notes[step - 1]) : 'Press “Add a piece”.';
      $('[data-add]', box).disabled = step >= ch.pieces.length;
      $$('[data-chain]', box).forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.chain === c)));
    };
    const auto = () => {
      clearInterval(timer);
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { step = CHAINS[c].pieces.length; draw(); return; }
      step = 1; draw();
      timer = setInterval(() => { if (step >= CHAINS[c].pieces.length) return clearInterval(timer); step++; draw(); }, 1700);
    };
    box.addEventListener('click', (e) => {
      if (e.target.closest('[data-add]')) { clearInterval(timer); step = Math.min(step + 1, CHAINS[c].pieces.length); draw(); }
      if (e.target.closest('[data-reset]')) { clearInterval(timer); step = 0; draw(); }
      if (e.target.closest('[data-sayword]')) say(CHAINS[c].pieces.slice(0, step).map((p) => p[0]).join(' '));
      const t = e.target.closest('[data-chain]'); if (t) { c = +t.dataset.chain; auto(); }
    });
    auto();
  }

  function roadmap(compact) {
    return `<div class="road">${COURSE.stages.map((st, si) => {
      const p = stageProgress(st);
      return `<div class="stage">${stageMark(st.n, STAGE_COLORS[si % STAGE_COLORS.length])}<div class="stage-body">
        <header><h3>${esc(st.title)} <span class="kg" style="font-weight:500;color:var(--muted);font-size:.85em">· ${esc(st.fr || '')}</span></h3><span class="lvl">${esc(st.level)}</span></header>
        <p class="blurb">${rich(st.blurb)}</p>
        <div class="bar" aria-label="${p.d} of ${p.t} lessons complete"><i style="width:${p.pct * 100}%"></i></div>
        <ol class="lesson-list">${st.lessons.map((l) => `<li class="${isDone(l.id) ? 'done' : ''}"><a href="#lesson-${esc(l.id)}"><span class="num">${esc(l.num)}</span><span class="t">${esc(l.title)}${l.fr && !compact ? `<small>${esc(l.fr)}${l.book ? ' · ' + esc(l.book) : ''}</small>` : ''}</span></a></li>`).join('')}${st.n > 0 ? `<li class="${(store.d.checks || {})[st.n] >= 0.8 ? 'done' : ''} check-li"><a href="#check-${st.n}"><span class="num">✓</span><span class="t">Stage checkpoint${!compact ? '<small>15 mixed questions, including earlier stages</small>' : ''}</span></a></li>` : ''}</ol>
      </div></div>`;
    }).join('')}</div>`;
  }

  function course() {
    const done = LESSONS.filter((l) => isDone(l.id)).length;
    main.innerHTML = `<header class="page-head"><div class="wrap"><h1>The course</h1><div class="kgt">Le cours</div>
      <p>${LESSONS.length} lessons across ${COURSE.stages.length} stages. You’ve completed ${done}. Do them in order: every lesson leans on the ones before it. The small grey line under each lesson shows which <i>L’atelier</i> unit it matches, so you can use the books alongside.</p></div></header>
      <div class="wrap" style="padding:40px 0 80px">${HOOKS.courseTop ? HOOKS.courseTop() : ''}${roadmap(false)}
      <div class="tip" style="margin-top:20px"><div class="tag">Reset progress</div><p>Progress lives in this browser only. <button class="btn btn-line btn-sm" data-act="reset">Erase my progress</button></p></div></div>`;
  }

  function lesson(id) {
    const L = byId(id);
    if (!L) return notFound();
    const idx = LESSONS.indexOf(L), prev = LESSONS[idx - 1], next = LESSONS[idx + 1];
    const sections = []; let cur = null;
    (L.blocks || []).forEach((b) => {
      if (b.t === 'h') { cur = { title: b.text, id: 's' + sections.length, blocks: [] }; sections.push(cur); return; }
      if (!cur) { cur = { title: 'Start here', id: 's0', blocks: [] }; sections.push(cur); }
      cur.blocks.push(b);
    });
    const score = store.d.done[id];
    const today = store.today(), fresh = (store.d.newDone || {})[today] || 0;
    const pace = fresh >= 3 && !isDone(id) ? `<div class="warn pace"><div class="tag">Pace check</div><p>You’ve completed ${fresh} new lessons today. That’s plenty: new grammar sticks when you sleep on it. Do a <a href="#smart">smart review</a> or a <a href="#library">story</a> instead, and come back to this lesson tomorrow.</p></div>` : '';
    main.innerHTML = `<header class="page-head"><div class="wrap">
      <div class="crumbs"><a href="#course">Course</a> › Stage ${L.stage.n}: ${esc(L.stage.title)}</div>
      <h1>${esc(L.num)} ${esc(L.title)}</h1>${L.fr ? `<div class="kgt">${esc(L.fr)}</div>` : ''}
      ${L.goals ? `<ul class="goals">${L.goals.map((g) => `<li>${esc(g)}</li>`).join('')}</ul>` : ''}
      <div class="meta-row"><span class="lvl" style="background:var(--gold);color:var(--indigo-ink)">${esc(L.stage.level)}</span><span style="color:#cfd6ee;font-size:.9rem">${L.minutes || 25} minutes</span>${L.book ? `<span style="color:#cfd6ee;font-size:.9rem">📘 ${esc(L.book)}</span>` : ''}${score != null ? `<span class="pill ${score >= .8 ? 'ok' : ''}">${score >= .8 ? 'Completed' : 'Best'} · ${Math.round(score * 100)}%</span>` : ''}</div>
    </div></header>
    <div class="wrap lesson-grid">
      <aside class="toc"><h4>In this lesson</h4><ol>${sections.map((s) => `<li><a href="#lesson-${esc(id)}" data-jump="${s.id}">${esc(s.title.replace(/\[\[|\]\]/g, ''))}</a></li>`).join('')}<li><a href="#lesson-${esc(id)}" data-jump="practice">Practice test</a></li></ol>
      <p class="voice-note">Tap any <span class="kg" style="border-bottom:1.5px dotted">French word</span> to hear it.</p></aside>
      <article class="lesson-body">
        ${pace}${ARL[id] ? `<aside class="ar-logic"><div class="tag"><span class="badge" aria-hidden="true">🍁</span>In Canada</div><p>${rich(ARL[id])}</p></aside>` : ''}
        ${sections.map((s) => `<section id="${s.id}"><h2>${rich(esc(s.title))}</h2>${s.blocks.map((b) => (BLOCK[b.t] ? BLOCK[b.t](b) : '')).join('')}</section>`).join('')}
        <section id="practice"><h2>Practice test</h2><p>${(L.quiz || []).length} questions. Score 80% to complete the lesson.</p><div class="quiz"></div></section>
        <nav class="lesson-nav" aria-label="Lesson navigation">${prev ? `<a href="#lesson-${esc(prev.id)}"><small>Previous</small>${esc(prev.num)} ${esc(prev.title)}</a>` : ''}${next ? `<a class="next" href="#lesson-${esc(next.id)}"><small>Next</small>${esc(next.num)} ${esc(next.title)}</a>` : ''}</nav>
      </article></div>`;
    mountWidgets(main);
    const qel = $('.quiz', main);
    if (L.quiz && L.quiz.length) {
      const cb = (pct, wrong) => { const was = store.d.done[id] || 0; store.d.done[id] = Math.max(was, pct); if (was < 0.8 && pct >= 0.8) { const nd = store.d.newDone || (store.d.newDone = {}); Object.keys(nd).forEach((k) => { if (k !== store.today()) delete nd[k]; }); nd[store.today()] = (nd[store.today()] || 0) + 1; } store.addXP(was >= 0.8 ? 3 : 5 + pct * 20, 'lesson'); if (HOOKS.onQuizDone) HOOKS.onQuizDone(L, pct, wrong); };
      cb.nextHref = next ? '#lesson-' + next.id : '';
      mountQuiz(qel, L.quiz, cb);
    } else qel.innerHTML = '<p>No test for this lesson. <button class="btn btn-ink btn-sm" data-act="markdone" data-id="' + esc(id) + '">Mark as done</button></p>';
  }

  function sounds() {
    const S = window.SOUNDS || [], A = window.ALPHABET || [];
    const groups = [
      ['vowel', 'Oral vowels', 'French vowels are pure and tense: no gliding like English “day” or “go”. Keep your lips and tongue still while you say them.'],
      ['nasal', 'Nasal vowels', 'Air goes through the nose. The n or m after the vowel is not pronounced: it’s a spelling signal that the vowel is nasal.'],
      ['semi', 'Glides (semi-vowels)', 'Quick, light sounds that slide into the next vowel.'],
      ['cons', 'Consonants that differ from English', 'Most consonants are close to English. These are the ones that catch English speakers.'],
      ['silent', 'Silent letters and spelling rules', 'The rules that tell you which letters to skip.']
    ];
    main.innerHTML = `<header class="page-head"><div class="wrap"><h1>Sounds & spelling</h1><div class="kgt">Les sons du français</div>
      <p>French spelling looks scary, but it follows rules: the same letters almost always make the same sound. Learn the sounds here, then the course practises them in every lesson. Tap a card to hear its examples.</p></div></header>
      <div class="wrap" style="padding:40px 0 80px">
      <section style="margin-bottom:36px"><h2>The alphabet</h2><p style="color:var(--muted)">You’ll spell your name, your street and your email address constantly in Canada. Learn the letter names: the vowels and G/J are the classic traps.</p><div class="letters">${A.map((x) => letterCard(x.l)).join('')}</div></section>
      ${groups.map((g) => `<section style="margin-bottom:36px"><h2>${esc(g[1])}</h2><p style="color:var(--muted)">${esc(g[2])}</p><div class="letters">${S.filter((x) => x.g === g[0]).map((x) => soundCard(x.id)).join('')}</div></section>`).join('')}
      <section class="cols-2"><div><h2>The accents</h2>${BLOCK.table({ cols: ['Accent', 'Name', 'What it does', 'Examples'], rows: [['é', 'accent aigu', 'Always the closed sound [e], like “ay” without the glide.', '[[café]], [[été]]'], ['è ê', 'accent grave / circonflexe', 'Open sound [ɛ], like “e” in “bed”.', '[[mère]], [[fête]]'], ['à ù', 'accent grave', 'No change in sound: tells two words apart.', '[[à]] (to) / [[a]] (has), [[où]] (where) / [[ou]] (or)'], ['â î ô û', 'accent circonflexe', 'Often marks an old lost s (forêt = forest). ô is closed [o].', '[[hôpital]], [[forêt]]'], ['ë ï', 'tréma', 'Say the vowel separately.', '[[Noël]], [[naïf]]'], ['ç', 'cédille', 'c sounds like s before a, o, u.', '[[français]], [[garçon]], [[reçu]]']] })}</div>
        <div><h2>Reading drill</h2><p>Real words, random order. Say each one out loud before you check: this is how you train your eyes to skip silent letters.</p><div data-widget="readdrill"></div></div></section>
      </div>`;
    mountWidgets(main);
  }

  /* --------------------------- Checkpoints ----------------------------- */
  // A stage checkpoint mixes 10 questions from this stage with 5 from earlier stages (spiral review).
  function checkpoint(n) {
    const st = COURSE.stages.find((x) => String(x.n) === String(n));
    if (!st) return notFound();
    const pick = (ls, k) => shuffle(ls.flatMap((l) => (l.quiz || []).filter((q) => q.t !== 'order' || q.a.length < 60))).slice(0, k);
    const earlier = LESSONS.filter((l) => l.stage.n > 0 && l.stage.n < st.n);
    const qs = shuffle(pick(st.lessons, earlier.length ? 10 : 15).concat(earlier.length ? pick(earlier, 5) : []));
    const best = (store.d.checks || {})[st.n];
    main.innerHTML = `<header class="page-head"><div class="wrap"><div class="crumbs"><a href="#course">Course</a> › Stage ${st.n}</div><h1>Checkpoint: ${esc(st.title)}</h1><div class="kgt">Bilan</div>
      <p>${qs.length} questions: ${earlier.length ? '10 from this stage and 5 from earlier stages' : 'all from this stage'}, so nothing fades. Pass with 80% before you move on.${best != null ? ` Your best: ${Math.round(best * 100)}%.` : ''}</p></div></header>
      <div class="narrow" style="padding:30px 0 80px"><div class="quiz"></div></div>`;
    const next = COURSE.stages.find((x) => x.n === st.n + 1);
    const cb = (pct, wrong) => { const c = store.d.checks || (store.d.checks = {}); c[st.n] = Math.max(c[st.n] || 0, pct); store.addXP(10 + pct * 20, 'checkpoint'); if (HOOKS.onQuizDone) HOOKS.onQuizDone({ id: 'check-' + st.n }, pct, wrong); };
    cb.passText = next ? `Checkpoint passed. You’re ready for <b>${esc(next.title)}</b>.` : 'Checkpoint passed. Brilliant work.';
    cb.failText = 'Not yet. The questions you missed are listed below and saved in “Fix my mistakes”. Revise those lessons, then try again tomorrow.';
    cb.nextHref = next ? '#lesson-' + next.lessons[0].id : '';
    mountQuiz($('.quiz', main), qs, cb);
  }

  /* ----------------------------- Machine ------------------------------- */
  const VERB_EN = { parler: 'speak', être: 'be', avoir: 'have', aller: 'go', faire: 'do / make', venir: 'come', prendre: 'take', pouvoir: 'can, be able to', vouloir: 'want', devoir: 'must, have to', savoir: 'know (facts)', connaître: 'know (people, places)', dire: 'say', voir: 'see', mettre: 'put (on)', finir: 'finish', choisir: 'choose', vendre: 'sell', attendre: 'wait (for)', manger: 'eat', boire: 'drink', lire: 'read', écrire: 'write', partir: 'leave', sortir: 'go out', dormir: 'sleep', vivre: 'live', habiter: 'live (somewhere)', travailler: 'work', aimer: 'like, love', acheter: 'buy', appeler: 'call', payer: 'pay', commencer: 'begin', envoyer: 'send', recevoir: 'receive', ouvrir: 'open', comprendre: 'understand', apprendre: 'learn', 'se lever': 'get up', 's’appeler': 'be called', "s'appeler": 'be called', 'se souvenir': 'remember', croire: 'believe', préférer: 'prefer', réussir: 'succeed, pass', répondre: 'answer', entendre: 'hear', conduire: 'drive', suivre: 'follow, take (a course)', courir: 'run', mourir: 'die', naître: 'be born', falloir: 'be necessary (il faut)', pleuvoir: 'rain', devenir: 'become', tenir: 'hold', obtenir: 'obtain, get', offrir: 'offer, give', jeter: 'throw', espérer: 'hope', essayer: 'try', 's’asseoir': 'sit down', "s'asseoir": 'sit down' };
  const TENSE_GROUPS = [['Present & future', ['present', 'futur_proche', 'futur_simple', 'futur_anterieur']], ['Past', ['passe_compose', 'imparfait', 'plus_que_parfait', 'passe_recent', 'passe_simple']], ['Moods', ['conditionnel', 'conditionnel_passe', 'subjonctif', 'subjonctif_passe', 'imperatif']]];
  function machine() {
    main.innerHTML = `<header class="page-head"><div class="wrap"><h1>Verb & grammar machine</h1><div class="kgt">La machine</div>
      <p>Conjugate any verb in any tense, build the right article, make adjectives agree, and write numbers in words. Every result comes with the reason, so you learn the rule and not just the answer.</p></div></header>
      <div class="wrap"><div class="seg" role="tablist" style="padding-top:28px">${[['verbs', 'Verbs'], ['articles', 'Articles'], ['adjectives', 'Adjectives'], ['numbers', 'Numbers']].map((t, i) => `<button role="tab" data-tab="${t[0]}" aria-pressed="${i === 0}">${t[1]}</button>`).join('')}</div><div id="mach"></div></div>`;
    const mach = $('#mach');
    const tabs = { verbs: machVerbs, articles: machArticles, adjectives: machAdj, numbers: (el) => { el.innerHTML = '<div style="padding:28px 0 80px;max-width:640px"><div data-widget="numbers"></div></div>'; mountWidgets(el); } };
    main.addEventListener('click', (e) => { const t = e.target.closest('[data-tab]'); if (!t) return; $$('[data-tab]').forEach((b) => b.setAttribute('aria-pressed', String(b === t))); tabs[t.dataset.tab](mach); });
    machVerbs(mach);
  }
  function segBtns(name, list, cur) { return `<div class="seg" data-seg="${name}">${list.map((x) => `<button data-v="${x[0]}" aria-pressed="${String(x[0] === cur)}">${esc(x[1])}</button>`).join('')}</div>`; }

  function machVerbs(el) {
    const st = { t: 'present', neg: '' };
    el.innerHTML = `<div class="machine"><div class="panel">
      <div class="field"><label for="vw">Verb (infinitive: parler, finir, prendre, se lever…)</label><input id="vw" type="text" value="parler" autocomplete="off" spellcheck="false" autocapitalize="off"></div>
      <div class="seg" style="margin:-6px 0 16px">${['être', 'avoir', 'aller', 'faire', 'finir', 'prendre', 'venir', 'se lever', 'acheter', 'pouvoir'].map((w) => `<button data-pick="${w}">${w}</button>`).join('')}</div>
      ${TENSE_GROUPS.map((g) => `<div class="field"><span class="lbl">${g[0]}</span><div class="seg" data-seg="t">${g[1].map((k) => `<button data-v="${k}" aria-pressed="${k === st.t}">${esc(KG.TENSES[k].name)}</button>`).join('')}</div></div>`).join('')}
      <div class="field"><span class="lbl">Sentence type</span>${segBtns('neg', [['', 'Positive'], ['1', 'Negative (ne … pas)']], st.neg)}</div>
      </div><div class="panel" aria-live="polite"><div class="res"></div></div></div>`;
    const inp = $('#vw', el), res = $('.res', el);
    const draw = () => {
      const v = inp.value.trim().toLowerCase().replace(/'/g, '’').replace(/^s’/, 's’');
      if (!v) { res.innerHTML = '<p class="empty">Type a verb.</p>'; return; }
      const c = KG.conjugate(v.replace(/’/g, "'"), st.t, { negative: !!st.neg });
      if (!c) { res.innerHTML = `<p class="empty">I don’t know how to conjugate “${esc(v)}”. Check the spelling of the infinitive (it ends in -er, -ir, -re or -oir).</p>`; return; }
      const info = KG.verbInfo(v.replace(/’/g, "'"));
      const T = KG.TENSES[st.t];
      const meaning = VERB_EN[v] || VERB_EN[v.replace(/’/g, "'")] || (HOOKS.gloss ? HOOKS.gloss(c.verb) : '');
      const groupTxt = info.irregular ? 'irregular (learn it by heart)' : info.group === 1 ? 'regular -er verb (1st group)' : info.group === 2 ? 'regular -ir verb like finir (2nd group)' : 'regular -re verb like vendre';
      const why = { present: 'Endings for -er verbs: -e, -es, -e, -ons, -ez, -ent (only -ons and -ez are heard). -ir like finir: -is, -is, -it, -issons, -issez, -issent. -re like vendre: -s, -s, —, -ons, -ez, -ent.', imparfait: 'Take the nous form of the present, remove -ons, add -ais, -ais, -ait, -ions, -iez, -aient. Only être is irregular (ét-).', futur_simple: 'Infinitive (minus the final -e of -re verbs) + -ai, -as, -a, -ons, -ez, -ont. Irregular verbs change the stem but keep the endings.', conditionnel: 'Future stem + the imparfait endings (-ais, -ais, -ait, -ions, -iez, -aient).', subjonctif: 'Take the ils form of the present, remove -ent, add -e, -es, -e, -ent; nous and vous look like the imparfait. Always after que.', passe_compose: 'avoir or être in the present + past participle. Movement / change-of-state verbs and all reflexive verbs take être.', plus_que_parfait: 'avoir or être in the imparfait + past participle: one step further back in the past.', futur_proche: 'aller in the present + infinitive. The everyday way to talk about plans.', passe_recent: 'venir de + infinitive: something that has just happened.', futur_anterieur: 'avoir or être in the future + past participle: will have done (by a point in the future).', conditionnel_passe: 'avoir or être in the conditional + past participle: would have done (regret, reproach, unreal past).', subjonctif_passe: 'avoir or être in the subjunctive + past participle.', imperatif: 'The tu, nous and vous forms of the present without the pronoun. -er verbs drop the s in the tu form: parle !', passe_simple: 'Literary past. -er verbs: -ai, -as, -a, -âmes, -âtes, -èrent. Others: -is… or -us… families.' }[st.t];
      res.innerHTML = `<h3>${kgSpan(c.refl ? (KG.startsVowelSound(c.verb) ? 's’' : 'se ') + c.verb : c.verb)} ${meaning ? `“${esc(meaning)}”` : ''} — ${esc(T.name)}</h3><p class="voice-note">${esc(T.en)}</p>
        <div class="tbl-wrap"><table class="conj"><tbody>${c.rows.filter(Boolean).map((r) => `<tr><td><span class="kg">${esc(r.p)}</span></td><td>${kgSpan(r.full)} ${sayBtn(r.full)}</td></tr>`).join('') || '<tr><td>—</td></tr>'}</tbody></table></div>
        ${c.note ? `<div class="tip"><div class="tag">Note</div><p>${esc(c.note)}</p></div>` : ''}
        <p class="voice-note"><b>How it’s built:</b> ${esc(why)}</p>
        <p class="voice-note">Type: ${esc(groupTxt)}${info.change ? ` · spelling change: ${esc(info.change)}-` : ''} · compound tenses with <b>${esc(info.aux)}</b> · past participle <b class="kg">${esc(info.pp)}</b>${info.ppr ? ` · present participle <b class="kg">${esc(info.ppr)}</b>` : ''}</p>`;
    };
    inp.addEventListener('input', draw);
    el.addEventListener('click', (e) => {
      const p = e.target.closest('[data-pick]'); if (p) { inp.value = p.dataset.pick; draw(); return; }
      const b = e.target.closest('[data-seg] [data-v]'); if (!b) return;
      const seg = b.parentElement.dataset.seg; st[seg] = b.dataset.v;
      $$(`[data-seg="${seg}"] button`, el).forEach((x) => x.setAttribute('aria-pressed', String(x === b))); draw();
    });
    draw();
  }

  const NOUNS = [['livre', 'm', 'book'], ['table', 'f', 'table'], ['ami', 'm', 'friend'], ['amie', 'f', 'friend (f)'], ['école', 'f', 'school'], ['hôtel', 'm', 'hotel'], ['héros', 'm', 'hero'], ['eau', 'f', 'water'], ['pain', 'm', 'bread'], ['enfant', 'm', 'child'], ['gare', 'f', 'station'], ['cinéma', 'm', 'cinema'], ['université', 'f', 'university'], ['arbre', 'm', 'tree'], ['homme', 'm', 'man'], ['femme', 'f', 'woman']];
  function machArticles(el) {
    const st = { w: 'école', g: 'f', pl: '', kind: 'def', prep: '', neg: '' };
    el.innerHTML = `<div class="machine"><div class="panel">
      <div class="field"><label for="aw">Noun</label><input id="aw" type="text" value="${st.w}" autocomplete="off" spellcheck="false" autocapitalize="off"></div>
      <div class="seg" style="margin:-6px 0 16px">${NOUNS.map((n) => `<button data-pick="${n[0]}" data-g="${n[1]}" title="${esc(n[2])}">${n[0]}</button>`).join('')}</div>
      <div class="field"><span class="lbl">Gender</span>${segBtns('g', [['m', 'masculine'], ['f', 'feminine']], st.g)}</div>
      <div class="field"><span class="lbl">Number</span>${segBtns('pl', [['', 'one'], ['1', 'several (type the plural noun)']], st.pl)}</div>
      <div class="field"><span class="lbl">Article</span>${segBtns('kind', [['def', 'the'], ['indef', 'a / some'], ['part', 'some (amount)'], ['dem', 'this / that'], ['poss1', 'my'], ['poss2', 'your (tu)'], ['poss3', 'his / her'], ['poss4', 'our'], ['poss5', 'your (vous)'], ['poss6', 'their']], st.kind)}</div>
      <div class="field"><span class="lbl">After a preposition?</span>${segBtns('prep', [['', 'no'], ['à', 'à (to / at)'], ['de', 'de (of / from)']], st.prep)}</div>
      <div class="field"><span class="lbl">Negative sentence?</span>${segBtns('neg', [['', 'no'], ['1', 'yes (ne … pas)']], st.neg)}</div>
      </div><div class="panel" aria-live="polite"><div class="res"></div></div></div>`;
    const inp = $('#aw', el), res = $('.res', el);
    const draw = () => {
      const w = inp.value.trim();
      if (!w) { res.innerHTML = '<p class="empty">Type a noun.</p>'; return; }
      const r = KG.article(w, st.g, !!st.pl, st.kind, st.prep, !!st.neg);
      res.innerHTML = `<div class="result-word">${kgSpan(r.text)} ${sayBtn(r.text)}</div>${r.why ? `<p>${esc(r.why)}</p>` : '<p class="voice-note">Regular form.</p>'}
        <div class="tbl-wrap"><table class="conj"><thead><tr><th></th><th>the</th><th>a</th><th>some</th><th>this</th><th>my</th></tr></thead><tbody>
        ${[['', false], ['', true]].map((x, k) => `<tr><td>${k ? 'plural' : 'singular'}</td>${['def', 'indef', 'part', 'dem', 'poss1'].map((kd) => `<td>${kgSpan(KG.article(k ? (/[sxz]$/.test(w) ? w : w + 's') : w, st.g, !!k, kd).text)}</td>`).join('')}</tr>`).join('')}
        </tbody></table></div><p class="voice-note">The plural row simply adds -s to show the pattern; check irregular plurals (journal → journaux, œil → yeux) in the dictionary.</p>`;
    };
    inp.addEventListener('input', draw);
    el.addEventListener('click', (e) => {
      const p = e.target.closest('[data-pick]'); if (p) { inp.value = p.dataset.pick; st.g = p.dataset.g; $$('[data-seg="g"] button', el).forEach((x) => x.setAttribute('aria-pressed', String(x.dataset.v === st.g))); draw(); return; }
      const b = e.target.closest('[data-seg] [data-v]'); if (!b) return;
      const seg = b.parentElement.dataset.seg; st[seg] = b.dataset.v;
      $$('button', b.parentElement).forEach((x) => x.setAttribute('aria-pressed', String(x === b))); draw();
    });
    draw();
  }
  function machAdj(el) {
    el.innerHTML = `<div class="machine"><div class="panel"><div class="field"><label for="jw">Adjective (masculine singular)</label><input id="jw" type="text" value="heureux" autocomplete="off" spellcheck="false" autocapitalize="off"></div>
      <div class="seg">${['grand', 'heureux', 'sportif', 'canadien', 'cher', 'beau', 'nouveau', 'blanc', 'international', 'gentil', 'travailleur', 'jeune'].map((w) => `<button data-pick="${w}">${w}</button>`).join('')}</div>
      <p class="voice-note" style="margin-top:16px">An adjective agrees with its noun: feminine adds -e, plural adds -s. The machine knows the regular patterns and the common irregular ones.</p></div>
      <div class="panel" aria-live="polite"><div class="res"></div></div></div>`;
    const inp = $('#jw', el), res = $('.res', el);
    const draw = () => {
      const w = inp.value.trim();
      if (!w) { res.innerHTML = '<p class="empty">Type an adjective.</p>'; return; }
      const a = KG.agree(w);
      res.innerHTML = `<div class="tbl-wrap"><table class="conj"><thead><tr><th></th><th>masculine</th><th>feminine</th></tr></thead><tbody>
        <tr><td>singular</td><td>${kgSpan(a.ms)} ${sayBtn(a.ms)}</td><td>${kgSpan(a.fs)} ${sayBtn(a.fs)}</td></tr>
        <tr><td>plural</td><td>${kgSpan(a.mp)} ${sayBtn(a.mp)}</td><td>${kgSpan(a.fp)} ${sayBtn(a.fp)}</td></tr></tbody></table></div>
        <p><b>Rule:</b> ${esc(a.rule)}</p>${a.before ? `<p class="voice-note">Before a masculine noun starting with a vowel sound: ${kgSpan(a.before)} (un ${esc(a.before)} ami / un ${esc(a.before)} hôtel).</p>` : ''}
        <p class="voice-note">Listen: often the feminine sounds different (the final consonant is heard: grand / grande), while the plural -s is silent.</p>`;
    };
    inp.addEventListener('input', draw);
    el.addEventListener('click', (e) => { const p = e.target.closest('[data-pick]'); if (p) { inp.value = p.dataset.pick; draw(); } });
    draw();
  }

  /* ---------------------------- Flashcards ----------------------------- */
  const INTERVALS = [0, 1, 3, 7, 16, 35, 90]; // days per box
  function cards() {
    const all = allVocab();
    const scopeKey = 'done';
    let scope = sessionStorageGet('fr-scope') || scopeKey;
    let reverse = sessionStorageGet('kg-rev') === '1';
    const pool = () => all.filter((c) => scope === 'all' || (scope === 'done' ? (c.mine || isDone(c.lesson.id)) : String(c.lesson.stage.n) === scope));
    const now = Date.now();
    const due = () => pool().filter((c) => { const s = store.d.srs[c.k]; return !s || s.due <= Date.now(); });
    let queue = [], cur = null, flipped = false;
    const build = () => {
      const d = due();
      const fresh = d.filter((c) => !store.d.srs[c.k]).slice(0, 15);
      const old = d.filter((c) => store.d.srs[c.k]);
      queue = shuffle(old).concat(fresh);
    };
    const boxes = () => { const b = [0, 0, 0, 0, 0, 0, 0]; pool().forEach((c) => { const s = store.d.srs[c.k]; if (s) b[Math.min(s.box, 6)]++; }); return b; };
    main.innerHTML = `<header class="page-head"><div class="wrap"><h1>Flashcards</h1><div class="kgt">Les cartes</div>
      <p>Each word comes back just before you’d forget it: after 1 day, then 3, 7, 16, 35 and 90. Say the answer out loud before you flip — recall is what builds memory, recognition doesn’t.</p></div></header>
      <div class="wrap"><div style="display:flex;flex-wrap:wrap;gap:16px;align-items:center;padding-top:26px">
        <div class="seg" data-scope>${[['done', 'Finished lessons + my words'], ['all', 'All words'], ['mine', 'My words']].concat(COURSE.stages.map((s) => [String(s.n), 'Stage ' + s.n])).map((x) => `<button data-v="${x[0]}" aria-pressed="${x[0] === scope}">${esc(x[1])}</button>`).join('')}</div>
        <div class="seg"><button data-rev aria-pressed="${reverse}">English first</button></div></div>
        <div class="deck"></div></div>`;
    const deck = $('.deck');
    const draw = () => {
      if (!cur) cur = queue.shift();
      if (!cur) {
        const p = pool();
        deck.innerHTML = `<div class="card"><div class="front en" style="font-size:1.5rem">${p.length ? 'All caught up.' : 'No words here yet.'}</div><p class="from">${p.length ? `Nothing due right now in this set of ${p.length} words. Come back tomorrow, or pick “All words”.` : 'Finish a lesson’s practice test and its words appear here. Or choose “All words”.'}</p></div>
          <div class="boxes">${boxes().map((n, i) => i ? `<span>Box ${i}: ${n}</span>` : '').join('')}</div>`;
        return;
      }
      const front = reverse ? `<div class="front en">${esc(cur.en)}</div>` : `<div class="front">${esc(cur.k)}</div>${tl(cur.k)}`;
      const back = (reverse ? `<div class="front" style="font-size:2.2rem">${esc(cur.k)}</div>${tl(cur.k)}` : `<div class="back">${esc(cur.en)}</div>`) + arHint(cur.k);
      deck.innerHTML = `<div class="card">${front}${flipped ? `<hr style="width:60%;border:0;border-top:1px dashed var(--line)">${back}` : ''}
        <div>${sayBtn(cur.k)}</div><p class="from">From ${esc(cur.lesson.num)} ${esc(cur.lesson.title)} · ${queue.length} more in this session</p></div>
        <div class="grade">${flipped ? `<button class="btn btn-line" data-g="0">Again</button><button class="btn btn-line" data-g="1">Hard</button><button class="btn btn-ink" data-g="2">Good</button><button class="btn btn-gold" data-g="3">Easy</button>` : '<button class="btn btn-ink" data-flip>Show answer</button>'}</div>
        <div class="boxes">${boxes().map((n, i) => i ? `<span>Box ${i}: ${n}</span>` : '').join('')}</div>`;
      if (!reverse && !flipped) say(cur.k);
    };
    main.addEventListener('click', (e) => {
      const sc = e.target.closest('[data-scope] [data-v]');
      if (sc) { scope = sc.dataset.v; sessionStorageSet('fr-scope', scope); $$('[data-scope] button').forEach((b) => b.setAttribute('aria-pressed', String(b === sc))); build(); cur = null; flipped = false; draw(); return; }
      const rv = e.target.closest('[data-rev]');
      if (rv) { reverse = !reverse; sessionStorageSet('kg-rev', reverse ? '1' : '0'); rv.setAttribute('aria-pressed', String(reverse)); flipped = false; draw(); return; }
      if (e.target.closest('[data-flip]')) { flipped = true; draw(); if (reverse) say(cur.k); return; }
      const g = e.target.closest('[data-g]');
      if (g && cur) {
        const s = store.d.srs[cur.k] || { box: 0, due: 0 };
        const grade = +g.dataset.g;
        if (grade === 0) { s.box = 1; s.due = Date.now() + 60e3; queue.splice(Math.min(3, queue.length), 0, cur); }
        else { s.box = Math.min(6, s.box + (grade === 1 ? 0 : grade === 2 ? 1 : 2)) || 1; s.due = Date.now() + INTERVALS[s.box] * 864e5 - 36e5; }
        s.t = Date.now(); store.d.srs[cur.k] = s; store.d.reviews++; store.addXP(1, 'review');
        cur = null; flipped = false; draw();
      }
    });
    document.onkeydown = (e) => {
      if (location.hash !== '#cards' || /input|textarea/i.test(document.activeElement.tagName)) return;
      if (e.key === ' ' && !flipped && cur) { e.preventDefault(); flipped = true; draw(); }
      else if (flipped && '1234'.includes(e.key)) { const b = $(`[data-g="${+e.key - 1}"]`); if (b) b.click(); }
    };
    build(); draw();
    void now;
  }
  function sessionStorageGet(k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } }
  function sessionStorageSet(k, v) { try { sessionStorage.setItem(k, v); } catch (e) { /* ignore */ } }

  /* ----------------------------- Readers ------------------------------- */
  function readers() {
    const R = window.READERS || [];
    main.innerHTML = `<header class="page-head"><div class="wrap"><h1>Graded readers</h1><div class="kgt">Lectures</div>
      <p>Short stories that grow with you.</p></div></header>
      <div class="wrap readers">${R.map((r) => `<a class="reader-card" href="#reader-${esc(r.id)}"><span class="lvl" style="align-self:flex-start">${esc(r.level)}</span><span class="kgt">${esc(r.fr)}</span><strong>${esc(r.title)}</strong><span class="voice-note">${esc(r.about)}</span></a>`).join('')}</div>`;
  }
  function reader(id) {
    const r = (window.READERS || []).find((x) => x.id === id);
    if (!r) return notFound();
    main.innerHTML = `<header class="page-head"><div class="narrow"><div class="crumbs"><a href="#readers">Readers</a> › ${esc(r.level)}</div><h1 class="kg" style="color:#fff;font-family:var(--f-kg)">${esc(r.fr)}</h1><p>${esc(r.title)} — ${esc(r.about)}</p>
      <div class="meta-row"><button class="chip-btn" data-act="show-en" aria-pressed="false">Show all English</button><button class="chip-btn" data-act="read-all">${'Read aloud'}</button></div></div></header>
      <div class="narrow story">${r.paras.map((p) => `<div class="para">${p.map((s) => `<span class="sent" tabindex="0" role="button" aria-label="Show translation">${kgSpan(s[0])}${tl(s[0])}<span class="en">${esc(s[1])}</span></span>`).join('')}</div>`).join('')}
      ${r.glossary ? `<h2>Words to know</h2><div class="glossary">${r.glossary.map((g) => `<div>${kgSpan(g[0])} — ${esc(g[1])}${arHint(g[0])}</div>`).join('')}</div>` : ''}
      ${r.quiz ? '<h2>Did you get it?</h2><div class="quiz"></div>' : ''}</div>`;
    if (r.quiz) { const cb = (pct) => { store.addXP(pct * 10, 'reader'); }; mountQuiz($('.quiz', main), r.quiz, cb); }
  }

  /* ---------------------------- Cheat sheet ---------------------------- */
  function cheatsheet() {
    const T = (o) => BLOCK.table(o);
    const tenseTable = (verbs, t) => {
      const cs = verbs.map((v) => KG.conjugate(v, t));
      const idx = t === 'imperatif' ? [0, 1, 2] : [0, 1, 2, 3, 4, 5];
      return T({ cols: [''].concat(verbs.map((v) => `[[${v}]]`)), rows: idx.map((i) => [t === 'imperatif' ? ['(tu)', '(nous)', '(vous)'][i] : `<span class="kg">${esc(KG.PERSONS[i])}</span>`].concat(cs.map((c) => (c.rows[i] ? kgSpan(c.rows[i].form) : '—')))) });
    };
    main.innerHTML = `<header class="page-head"><div class="wrap"><h1>Cheat sheet</h1><div class="kgt">L’essentiel</div><p>The core of French grammar on one page. The verb tables are generated by the same engine as the verb machine. Print it, or keep it open in a tab while you write.</p></div></header>
    <div class="wrap cheat" style="padding:30px 0 80px">
      <h2>1. Pronouns</h2>
      ${T({ cols: ['', 'I', 'you', 'he / she / one', 'we', 'you (pol./pl.)', 'they'], kg: [1, 2, 3, 4, 5, 6], rows: [['subject', 'je (j’)', 'tu', 'il / elle / on', 'nous', 'vous', 'ils / elles'], ['stressed', 'moi', 'toi', 'lui / elle / soi', 'nous', 'vous', 'eux / elles'], ['reflexive', 'me (m’)', 'te (t’)', 'se (s’)', 'nous', 'vous', 'se (s’)'], ['direct object', 'me', 'te', 'le / la (l’)', 'nous', 'vous', 'les'], ['indirect object', 'me', 'te', 'lui', 'nous', 'vous', 'leur']], caption: 'on = “one / people / we (informal)”, always with the il form of the verb: on parle.' })}
      <h2>2. Articles</h2>
      ${T({ cols: ['', 'masculine', 'feminine', 'before a vowel', 'plural'], kg: [1, 2, 3, 4], rows: [['the', 'le', 'la', 'l’', 'les'], ['a / some', 'un', 'une', 'un / une', 'des'], ['some (amount)', 'du', 'de la', 'de l’', 'des'], ['this / that', 'ce', 'cette', 'cet (m) / cette (f)', 'ces'], ['after a negative', 'de', 'de', 'd’', 'de']], caption: 'à + le = au · à + les = aux · de + le = du · de + les = des. La and l’ never merge: à la gare, de l’école.' })}
      <h2>3. Present tense: the four key verbs</h2>${tenseTable(['être', 'avoir', 'aller', 'faire'], 'present')}
      <h2>4. Regular endings</h2>${tenseTable(['parler', 'finir', 'vendre', 'se lever'], 'present')}
      <h2>5. The big irregulars</h2>${tenseTable(['pouvoir', 'vouloir', 'devoir', 'savoir', 'venir', 'prendre'], 'present')}
      <h2>6. Every tense in one table</h2>
      ${T({ cols: ['Tense', 'How to build it', 'Example', 'Use'], rows: [
        ['présent', 'endings on the stem', '[[je travaille]]', 'now, habits, general truths'],
        ['passé composé', 'avoir/être (present) + participle', '[[j’ai travaillé]], [[je suis parti]]', 'completed events in the past'],
        ['imparfait', 'nous-stem + -ais, -ais, -ait, -ions, -iez, -aient', '[[je travaillais]]', 'background, description, habits in the past'],
        ['plus-que-parfait', 'avoir/être (imparfait) + participle', '[[j’avais travaillé]]', 'earlier past: “had done”'],
        ['futur proche', 'aller + infinitive', '[[je vais travailler]]', 'plans, near future'],
        ['futur simple', 'infinitive + -ai, -as, -a, -ons, -ez, -ont', '[[je travaillerai]]', 'future, promises, predictions'],
        ['futur antérieur', 'avoir/être (future) + participle', '[[j’aurai travaillé]]', '“will have done” before another future event'],
        ['conditionnel', 'future stem + imparfait endings', '[[je travaillerais]]', 'politeness, wishes, hypotheses'],
        ['conditionnel passé', 'avoir/être (conditional) + participle', '[[j’aurais travaillé]]', 'regret, reproach, unreal past'],
        ['subjonctif', 'ils-stem + -e, -es, -e, -ions, -iez, -ent', '[[que je travaille]]', 'after il faut que, je veux que, bien que…'],
        ['impératif', 'tu / nous / vous forms without pronoun', '[[travaille !]] [[travaillons !]]', 'orders, advice, instructions']] })}
      <h3>Verbs that take être in the passé composé</h3>
      <p>aller, venir, arriver, partir, entrer, sortir, monter, descendre, naître, mourir, rester, tomber, retourner, passer (par), and their compounds (devenir, revenir, rentrer…), plus <b>all reflexive verbs</b> (se lever, s’habiller). With être the participle agrees: [[elle est partie]], [[ils sont arrivés]].</p>
      <h2>7. Object pronoun order</h2>
      ${T({ cols: ['1', '2', '3', '4', '5', 'verb'], rows: [['me / te / se / nous / vous', 'le / la / les', 'lui / leur', 'y', 'en', '…']], caption: 'Je le lui donne (I give it to him). Il y en a (there are some). In the positive imperative they follow the verb: donne-le-moi.' })}
      <h2>8. Negation</h2>
      ${T({ cols: ['French', 'English', 'Example'], rows: [['ne … pas', 'not', '[[Je ne fume pas.]]'], ['ne … plus', 'no longer, not any more', '[[Il ne travaille plus ici.]]'], ['ne … jamais', 'never', '[[Je ne bois jamais de café.]]'], ['ne … rien', 'nothing', '[[Je ne vois rien.]]'], ['ne … personne', 'no one', '[[Je ne connais personne.]]'], ['ne … que', 'only', '[[Je n’ai que dix dollars.]]'], ['ne … pas encore', 'not yet', '[[Il n’est pas encore arrivé.]]'], ['ne … aucun(e)', 'no, not a single', '[[Je n’ai aucune idée.]]']] })}
      <h2>9. Question words</h2>
      ${T({ cols: ['French', 'English', 'French', 'English'], kg: [0, 2], rows: [['qui', 'who', 'où', 'where'], ['que / qu’est-ce que', 'what', 'quand', 'when'], ['quoi', 'what (after a preposition)', 'comment', 'how'], ['pourquoi', 'why', 'combien (de)', 'how much / many'], ['quel / quelle / quels / quelles', 'which, what', 'lequel / laquelle', 'which one']] })}
      <h2>10. Places: à, en, au, aux</h2>
      ${T({ cols: ['Place', 'Rule', 'Examples'], rows: [['cities', 'à', '[[à Montréal]], [[à Toronto]]'], ['feminine countries & provinces (most ending in -e)', 'en', '[[en France]], [[en Colombie-Britannique]]'], ['masculine countries & provinces', 'au', '[[au Canada]], [[au Québec]], [[au Manitoba]]'], ['plural countries', 'aux', '[[aux États-Unis]]'], ['countries starting with a vowel', 'en', '[[en Iran]], [[en Ontario]]'], ['coming from', 'de / du / des', '[[de France]], [[du Canada]], [[des États-Unis]]']] })}
      <h2>11. Linking words for writing (TCF)</h2>
      ${T({ cols: ['To…', 'Use', 'To…', 'Use'], kg: [1, 3], rows: [['order ideas', 'd’abord, ensuite, puis, enfin', 'add', 'de plus, en outre, également'], ['oppose', 'mais, cependant, pourtant, en revanche', 'concede', 'bien que (+ subj.), même si, malgré'], ['give a cause', 'parce que, car, puisque, grâce à, à cause de', 'give a result', 'donc, c’est pourquoi, par conséquent, alors'], ['give an example', 'par exemple, comme, notamment', 'conclude', 'en conclusion, pour conclure, finalement'], ['give your opinion', 'à mon avis, selon moi, je pense que', 'express a purpose', 'pour (+ inf.), afin de, pour que (+ subj.)']] })}
    </div>`;
  }

  /* ---------------------------- Study plan ----------------------------- */
  function plan() {
    main.innerHTML = rich(`<header class="page-head"><div class="wrap"><h1>How to learn</h1><div class="kgt">Méthode</div><p>An honest plan from zero to NCLC 7: how many hours it takes, what to do each day, and how to practise speaking and listening, the parts a website can’t fully do for you.</p></div></header>
    <div class="wrap" style="padding:40px 0 80px"><div class="prose">
      <h2>How long does it take?</h2>
      <p>For English speakers, French is one of the closest foreign languages: thousands of words are shared. The US Foreign Service Institute estimates about 600–750 classroom hours to professional working proficiency. Common estimates of total study time per CEFR level (lessons plus your own practice):</p>
      ${BLOCK.table({ cols: ['Level', 'TCF Canada ≈ NCLC', 'What you can do', 'Total hours (approx.)', 'At 1 hour a day'], rows: [['A1', 'NCLC 1–3', 'Introduce yourself, numbers, shopping, simple questions.', '80–100', '3 months'], ['A2', 'NCLC 4', 'Talk about your day, the past and plans; handle everyday services.', '180–200', '6–7 months'], ['B1', 'NCLC 5–6', 'Tell stories, give and justify opinions, follow clear speech on familiar topics.', '350–400', '12–14 months'], ['B2', 'NCLC 7–8', 'Follow normal-speed speech and articles, argue a point, write a structured text.', '550–650', '18–22 months']], caption: 'These are estimates; your pace depends on time, method and practice. NCLC levels are assigned per skill by IRCC from your TCF Canada scores.' })}
      <h2>The daily routine (45–60 minutes)</h2>
      <ol>
        <li><b>Review, 10 min.</b> Smart review or flashcards. Say every answer out loud.</li>
        <li><b>One new lesson every 2–3 days, 20 min.</b> Read it, tap and repeat every example, then take the test. On the days in between, redo the test and use the verb machine. The course warns you if you rush: three new lessons in one day is the limit.</li>
        <li><b>Listening, 10 min.</b> A short audio you can follow at 60–70%. Shadow it: play a sentence, pause, copy the rhythm.</li>
        <li><b>Production, 10 min.</b> Write 5 sentences with today’s grammar, or answer a TCF speaking question out loud with a timer.</li>
      </ol>
      <h2>Stage by stage</h2>
      <div class="week"><h3>Weeks 1–2 · Stages 0–1</h3><p>Sounds and spelling. Goal: read any French word aloud correctly, and hear the difference between u / ou, é / è and the nasal vowels. This is the foundation of listening, so don’t skip it.</p></div>
      <div class="week"><h3>Months 1–3 · Stage 2 (A1, L’atelier A1 units 0–4)</h3><p>Être, avoir, regular verbs, articles, questions, numbers, food, the city. Start the A1 stories. Learn 10 new words a day.</p></div>
      <div class="week"><h3>Months 3–5 · Stage 3 (A1, units 5–8)</h3><p>The passé composé, pronominal verbs, object pronouns, the imperative. Take the A1 level test at the end.</p></div>
      <div class="week"><h3>Months 5–9 · Stage 4 (A2)</h3><p>Imparfait vs passé composé, futur simple, y and en, relatives, comparison. Find a conversation partner now. Start TCF speaking task 1 practice.</p></div>
      <div class="week"><h3>Months 9–14 · Stage 5 (B1)</h3><p>Subjunctive, plus-que-parfait, conditional and hypotheses, reported speech, passive. Read B1 stories and short news. Start TCF writing tasks 1 and 2.</p></div>
      <div class="week"><h3>Months 14–20 · Stage 6 (B2)</h3><p>Nuance, argument and register. Most of your time now goes to real French: news, podcasts, conversations. Do a full TCF mock every two weeks.</p></div>
      <div class="week"><h3>Final 6–8 weeks · Stage 7 (TCF Canada)</h3><p>Exam technique for all four skills, timed mocks, and writing/speaking feedback from a teacher. Book the test when your mocks are consistently above your target.</p></div>
      <h2>What makes the difference for NCLC 7</h2>
      <ul>
        <li><b>Your weakest skill decides.</b> IRCC looks at each skill separately. Most candidates are weakest in listening and speaking, so train those every day.</li>
        <li><b>Expression is marked out of 20.</b> NCLC 7 starts at 10/20 in writing and speaking. Clear structure, linking words, a range of tenses and correct agreement earn the points.</li>
        <li><b>Respect word counts.</b> In TCF writing, a task outside its word range can be marked “A1 non atteint”. Practise with the counter in the TCF centre.</li>
        <li><b>Learn chunks, not just words.</b> [[À mon avis]], [[Je voudrais savoir si…]], [[D’un côté… de l’autre…]] — ready-made phrases come out faster under exam pressure.</li>
      </ul>
      <h2>Speaking: you need people</h2>
      <ul>
        <li>Online tutors (italki, Preply): one 30–45 minute session a week from Stage 3, more in the last three months. Ask for TCF-format practice.</li>
        <li>Alliance Française centres run courses and often host TCF sessions.</li>
        <li>Language exchange apps (Tandem, HelloTalk): find French speakers learning English.</li>
        <li>Once in Canada: federally funded French classes for newcomers (CLIC) and, in Québec, free francisation courses for immigrants. Check eligibility on the official sites.</li>
      </ul>
      <h2>Real French to listen to and read</h2>
      <ul>
        <li><a href="https://apprendre.tv5monde.com">TV5MONDE Apprendre le français</a>: graded videos and exercises from A1 to B2.</li>
        <li><a href="https://francaisfacile.rfi.fr">RFI Savoirs / Journal en français facile</a>: daily news read slowly.</li>
        <li><a href="https://ici.radio-canada.ca">ICI Radio-Canada</a>: Canadian news, radio and podcasts. Great for the Canadian accent.</li>
        <li><a href="https://www.france-education-international.fr/test/tcf-canada">France Éducation international</a>: the official TCF Canada page, with sample tasks.</li>
        <li><a href="https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/documents/language-requirements.html">IRCC language test page</a>: the official rules and score tables.</li>
        <li><a href="https://forvo.com/languages/fr/">Forvo</a>: real people pronouncing words. <a href="https://www.wordreference.com">WordReference</a>: dictionary with forums.</li>
      </ul>
    </div></div>`);
  }

  function canada() {
    const C = window.CANADA_PAGE || { vocab: [], pron: [], life: [], false: [] };
    main.innerHTML = `<header class="page-head"><div class="wrap"><h1>French in Canada</h1><div class="kgt">Le français au Canada</div>
      <p>The TCF Canada uses standard international French, and that’s what this course teaches. But in Canada, and in Québec above all, you’ll hear words, sounds and habits of your own. Here is what to expect.</p>
      <div class="meta-row"><button class="chip-btn" data-act="toggle-ar" aria-pressed="${!!store.d.ar}">Canada notes in lessons</button><button class="chip-btn" data-act="accent">Voice accent: ${KG.speech.accent === 'fr-CA' ? 'Canada' : 'France'}</button></div></div></header>
    <div class="wrap" style="padding:36px 0 80px">
      <div class="prose">${BLOCK.eli5({ html: 'Think of British and American English. A Londoner says “flat” and “lift”; a New Yorker says “apartment” and “elevator”. Both are correct English and both understand each other. French in France and French in Québec are the same: one language, some different everyday words, a different accent. Learn standard French first, then add the Canadian layer.' })}
      ${BLOCK.tip({ title: 'How the notes work', html: 'Press <b>Canada notes</b> (top of the page, or the button above). Then lessons show a 🍁 box for Canadian usage, and words with a Canadian equivalent get a small 🍁 note. You can also switch the voice accent to Canadian on the <a href="#about-audio">audio page</a>, if your device has a Canadian French voice.' })}</div>
      <h2>Everyday words: France vs Québec</h2>
      ${BLOCK.table({ cols: ['English', 'France', 'Québec / Canada', 'Note'], kg: [1, 2], rows: C.vocab })}
      <h2 style="margin-top:1.4em">Daily life and paperwork in Canada</h2>
      <p class="voice-note">Words you’ll need for appointments, forms and services after you arrive.</p>
      ${BLOCK.table({ cols: ['French', 'English', 'Note'], kg: [0], rows: C.life })}
      <h2 style="margin-top:1.4em">The Canadian accent</h2>
      ${BLOCK.table({ cols: ['Feature', 'What happens', 'Example'], rows: C.pron })}
      <h2 style="margin-top:1.4em">Watch out</h2>
      ${BLOCK.table({ cols: ['Word', 'In Québec', 'Careful'], kg: [0], rows: C.false })}
      <div class="prose">${BLOCK.warn({ title: 'For the exam', html: 'Write and speak standard French in the TCF: <i>courriel</i> and <i>fin de semaine</i> are perfectly fine (they’re standard in Canada and understood everywhere), but avoid informal Québec words like <i>char</i>, <i>blonde</i> or <i>c’est plate</i> in exam tasks.' })}</div>
    </div>`;
  }

  function aboutAudio() {
    const vs = KG.speech.list || [];
    main.innerHTML = `<header class="page-head"><div class="wrap"><h1>About the audio</h1><p>How the “listen” buttons work, and how to get the best French voice.</p></div></header>
    <div class="wrap prose" style="padding:40px 0 80px">
      <p>The site speaks with your device’s built-in French voices. Most phones and computers have good ones. Right now it uses: <b>${esc(KG.speech.label())}</b>.</p>
      <h3>Accent</h3>
      <p><button class="btn ${KG.speech.accent === 'fr-FR' ? 'btn-ink' : 'btn-line'} btn-sm" data-accent="fr-FR">France (standard, like the TCF)</button> <button class="btn ${KG.speech.accent === 'fr-CA' ? 'btn-ink' : 'btn-line'} btn-sm" data-accent="fr-CA">Canada (Québec)</button></p>
      <p class="voice-note">TCF Canada recordings mostly use standard French accents, with some variety. Train mainly with France, and switch to Canada now and then so the Québec accent doesn’t surprise you.</p>
      ${vs.length > 1 ? `<h3>Voice</h3><p><select class="voice-sel" aria-label="French voice">${vs.map((v) => `<option value="${esc(v.name)}" ${KG.speech.voice && v.name === KG.speech.voice.name ? 'selected' : ''}>${esc(v.name)} — ${esc(v.lang)}</option>`).join('')}</select></p><p class="voice-note">“Natural”, “Neural” and Google voices usually sound best.</p>` : ''}
      <h3>Speed</h3>
      <p><button class="btn btn-line btn-sm" data-rate="0.7">Slow</button> <button class="btn btn-line btn-sm" data-rate="0.9">Normal</button> <button class="btn btn-line btn-sm" data-rate="1.05">Real speed</button> <button class="btn btn-ink btn-sm" data-say="Bonjour ! Je m’appelle Claire. J’habite à Montréal depuis deux ans, et j’adore cette ville.">Test the voice</button></p>
      <h3>No French voice?</h3>
      <ul><li><b>Windows:</b> Settings › Time & language › Speech › Add voices › French (France) and French (Canada).</li>
      <li><b>Mac, iPhone, iPad:</b> Settings › Accessibility › Spoken Content › Voices › French. Download an “Enhanced” or “Premium” voice.</li>
      <li><b>Android:</b> Settings › Text-to-speech › Google › Install voice data › French.</li>
      <li><b>Chrome on a computer</b> includes Google français voices that work online.</li></ul>
      <p>Synthetic voices are very good for French, but they are not people. For real accents, shadow podcasts and the radio (see <a href="#plan">How to learn</a>), and use <a href="https://forvo.com/languages/fr/">Forvo</a> for single words.</p>
    </div>`;
    const sel = $('.voice-sel', main); if (sel) sel.addEventListener('change', () => { KG.speech.setVoice(sel.value); toast('Voice changed.'); });
    main.addEventListener('click', (e) => { const a = e.target.closest('[data-accent]'); if (a) { KG.speech.setAccent(a.dataset.accent); setTimeout(() => { route(); say('Bonjour, comment allez-vous ?'); }, 300); } });
  }

  function notFound() { main.innerHTML = `<div class="narrow empty"><h1>Page not found</h1><p>That page doesn’t exist. <a href="#course">Go to the course</a>.</p></div>`; }

  /* ------------------------------ Speech -------------------------------- */
  let warned = false;
  function say(text) {
    if (!text) return;
    const ok = KG.speech.say(text);
    if (!ok && !warned) { warned = true; toast('No French voice found on this device. See “About the audio” to add one.'); }
  }
  function toast(msg) {
    const n = document.querySelectorAll('.toast').length; const t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); t.textContent = msg; t.style.bottom = (22 + n * 58) + 'px'; document.body.appendChild(t);
    setTimeout(() => t.remove(), 4200);
  }

  /* ------------------------------ Router -------------------------------- */
  const ROUTES = { home, '': home, course, sounds, alphabet: sounds, machine, cards, readers, cheatsheet, plan, canada, 'about-audio': aboutAudio };
  const PREFIXES = [['lesson-', (x) => lesson(x)], ['reader-', (x) => reader(x)], ['check-', (x) => checkpoint(x)]];
  const TITLES = { home: 'French for Canada, zero to NCLC 7', course: 'The course', sounds: 'Sounds & spelling', machine: 'Verb machine', cards: 'Flashcards', readers: 'Readers', cheatsheet: 'Cheat sheet', plan: 'How to learn', canada: 'French in Canada', 'about-audio': 'About the audio' };
  const NAV_GROUPS = { course: ['course', 'lesson', 'placement', 'goals', 'check'], library: ['library', 'reader', 'text', 'readers', 'import'], review: ['review', 'cards', 'words', 'speak'], tcf: ['tcf'], community: ['community', 'post', 'league'], tools: ['tools', 'sounds', 'alphabet', 'machine', 'cheatsheet', 'plan', 'canada', 'about', 'cert', 'certificates', 'dictionary'], account: ['account'] };
  function route() {
    const h = decodeURIComponent(location.hash.replace(/^#/, ''));
    document.onkeydown = null;
    const fresh = main.cloneNode(false); main.replaceWith(fresh); main = fresh; // drop old listeners
    document.body.classList.remove('wp-open');
    const pre = PREFIXES.slice().reverse().find((p) => h.startsWith(p[0]));
    if (ROUTES[h]) ROUTES[h]();
    else if (pre) pre[1](h.slice(pre[0].length));
    else notFound();
    const head = h.split('-')[0] || 'home';
    const group = Object.keys(NAV_GROUPS).find((g) => NAV_GROUPS[g].includes(head));
    $$('.nav a, .acct-btn').forEach((a) => a.setAttribute('aria-current', a.getAttribute('href') === '#' + group ? 'page' : 'false'));
    $('#nav').classList.remove('open');
    window.scrollTo(0, 0);
    const L = h.startsWith('lesson-') && byId(h.slice(7));
    document.title = 'Français — ' + (L ? L.num + ' ' + L.title : TITLES[h] || 'French for Canada');
    if (HOOKS.afterRoute) HOOKS.afterRoute(h);
  }

  /* ---------------------------- Global events --------------------------- */
  document.addEventListener('click', (e) => {
    const s = e.target.closest('[data-say]');
    if (s && !e.target.closest('.opt') && !e.target.closest('.tile')) { e.preventDefault(); say(s.dataset.say); }
    const sent = e.target.closest('.sent');
    if (sent && !e.target.closest('.say-btn')) sent.classList.toggle('open');
    const j = e.target.closest('[data-jump]');
    if (j) { e.preventDefault(); const t = document.getElementById(j.dataset.jump); if (t) t.scrollIntoView({ behavior: 'smooth' }); }
    const a = e.target.closest('[data-act]'); if (!a) return;
    const act = a.dataset.act;
    if (act === 'menu') { const n = $('#nav'); n.classList.toggle('open'); a.setAttribute('aria-expanded', String(n.classList.contains('open'))); }
    if (act === 'toggle-ar') { store.d.ar = !store.d.ar; store.save(); applyAr(); toast(store.d.ar ? 'Canada notes on: look for the 🍁 in lessons and vocabulary.' : 'Canada notes off.'); }
    if (act === 'accent') { const nx = KG.speech.accent === 'fr-CA' ? 'fr-FR' : 'fr-CA'; KG.speech.setAccent(nx); applyAccent(); toast(nx === 'fr-CA' ? 'Voice accent: Canada (if your device has a Canadian French voice).' : 'Voice accent: France.'); setTimeout(() => say('Bonjour, comment ça va ?'), 250); }
    if (act === 'reset') { const btn = a; if (btn.dataset.sure) { store.d.done = {}; store.d.srs = {}; store.save(); route(); toast('Progress erased.'); } else { btn.dataset.sure = '1'; btn.textContent = 'Click again to confirm'; } }
    if (act === 'markdone') { store.d.done[a.dataset.id] = 1; store.save(); route(); }
    if (act === 'show-en') { const st = $('.story'); st.classList.toggle('show-en'); a.setAttribute('aria-pressed', String(st.classList.contains('show-en'))); }
    if (act === 'read-all') { const txt = $$('.story .sent .kg').map((x) => x.dataset.say).join(' '); say(txt); }
  });
  document.addEventListener('click', (e) => { const r = e.target.closest('[data-rate]'); if (r) { KG.speech.setRate(+r.dataset.rate); toast('Speech speed set.'); say('Voilà la nouvelle vitesse.'); } });
  document.addEventListener('keydown', (e) => { if ((e.key === 'Enter' || e.key === ' ') && e.target.classList && e.target.classList.contains('sent')) { e.preventDefault(); e.target.classList.toggle('open'); } });
  function applyAr() { document.body.classList.toggle('show-ar', !!store.d.ar); $$('[data-act="toggle-ar"]').forEach((b) => b.setAttribute('aria-pressed', String(!!store.d.ar))); }
  function applyTl() { /* no transliteration in French */ }
  function applyAccent() { $$('[data-act="accent"]').forEach((b) => { b.textContent = KG.speech.accent === 'fr-CA' ? '🇨🇦 Accent' : '🇫🇷 Accent'; b.title = 'Voice accent: ' + (KG.speech.accent === 'fr-CA' ? 'Canada' : 'France') + ' (click to switch)'; }); }
  document.addEventListener('kg-voice', () => document.body.classList.toggle('no-voice', !KG.speech.available()));

  /* ------------------------------ Plugins ------------------------------- */
  // Feature modules (cloud sync, LingQ-style reader, Busuu-style learning) register here.
  const API = {
    store, $, $$, esc, rich, chips, plain, kgSpan, sayBtn, tl, arHint, arWrap, BLOCK, mountQuiz, keyboard, shuffle, hasCyr,
    COURSE, LESSONS, byId, isDone, allVocab, nextLesson, stageProgress, toast, say, route, ROUTES, PREFIXES, TITLES, HOOKS,
    main: () => main, ICON_SAY, applyTl, applyAr, NAV_GROUPS, WIDGETS, mountWidgets
  };
  window.APP = API;
  (window.KG_PLUGINS || []).forEach((fn) => { try { fn(API); } catch (e) { console.error('Plugin failed', e); } });

  window.addEventListener('hashchange', route);
  KG.speech.init();
  applyAr();
  applyAccent();
  route();
  if (HOOKS.boot) HOOKS.boot();
})();
