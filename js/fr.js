/* ==========================================================================
   Français — French engine
   Conjugation (all main tenses, ~120 irregular verbs + regular groups and
   spelling-change verbs), articles & contractions, adjective agreement,
   numbers in words, ordinals, answer checking (accent-aware), and speech
   (fr-FR / fr-CA voices).
   Spelling: traditional (pre-1990) forms are produced; the 1990 reform
   variants (connaitre, il plait, je préfèrerai, vingt-et-un…) are accepted
   by the answer checker.
   ========================================================================== */
(function () {
  'use strict';

  /* ------------------------------ Helpers ------------------------------ */
  const VOWEL_START = /^[aeiouyàâäéèêëîïôöùûüœæ]/i;
  // Words starting with an "aspirated" h: no elision, no liaison (le héros, je hurle).
  const H_ASPIRE = new Set(['haïr', 'hurler', 'heurter', 'hacher', 'hasarder', 'hâter', 'hisser', 'huer', 'hanter', 'harceler', 'héros', 'haricot', 'hibou', 'hiboux', 'hache', 'haie', 'hall', 'hamburger', 'handicap', 'hangar', 'hareng', 'hasard', 'hausse', 'haut', 'hauteur', 'hockey', 'homard', 'honte', 'huit', 'huitième', 'hurlement', 'hutte', 'hiérarchie', 'handball', 'hamac', 'hameau', 'hanche', 'harpe', 'hérisson', 'héron', 'hêtre', 'hotte', 'houx', 'hublot', 'haine', 'halte', 'hors', 'hollande', 'hongrie', 'hall', 'harcèlement']);
  function startsVowelSound(w) {
    const x = String(w).trim().toLowerCase();
    if (!x) return false;
    if (x[0] === 'h') return !H_ASPIRE.has(x.split(/[\s'’-]/)[0]) && !/^(hurl|heurt|hach|hasard|hât|hiss|hu[eéo]|hant|harc|hai[st]?$|haï)/.test(x);
    if (/^y[aeiou]/.test(x) && !/^y(ves|vonne|perite)/.test(x)) return false; // le yaourt, le yoga
    return VOWEL_START.test(x);
  }
  const elide = (word, next) => (startsVowelSound(next) ? word.slice(0, -1) + '’' : word + ' ');

  /* ---------------------------- Conjugation ---------------------------- */
  const PERSONS = ['je', 'tu', 'il/elle/on', 'nous', 'vous', 'ils/elles'];
  const PERSON_EN = ['I', 'you (friendly)', 'he / she / one, we (informal)', 'we', 'you (polite or plural)', 'they'];
  const REFL = ['me', 'te', 'se', 'nous', 'vous', 'se'];
  const AUX_ETRE = new Set(['aller', 'venir', 'arriver', 'partir', 'entrer', 'sortir', 'monter', 'descendre', 'naître', 'mourir', 'rester', 'tomber', 'retourner', 'passer', 'devenir', 'revenir', 'rentrer', 'repartir', 'ressortir', 'redescendre', 'remonter', 'intervenir', 'parvenir', 'survenir', 'décéder', 'apparaître']);
  // Verbs in that list that also take avoir when they have a direct object (monter les valises).
  const AUX_BOTH = new Set(['monter', 'descendre', 'sortir', 'rentrer', 'retourner', 'passer', 'remonter', 'redescendre', 'ressortir']);

  /* Irregular verbs: present (6 forms), stem for the imparfait (default: nous-form minus -ons),
     future stem, past participle, passé simple (type + stem), and any special subjunctive,
     imperative or present participle. */
  const IRR = {
    'être': { pres: ['suis', 'es', 'est', 'sommes', 'êtes', 'sont'], imp: 'ét', fut: 'ser', pp: 'été', ps: ['u', 'f'], subj: ['sois', 'sois', 'soit', 'soyons', 'soyez', 'soient'], impv: ['sois', 'soyons', 'soyez'], ppr: 'étant' },
    'avoir': { pres: ['ai', 'as', 'a', 'avons', 'avez', 'ont'], fut: 'aur', pp: 'eu', ps: ['u', 'e'], subj: ['aie', 'aies', 'ait', 'ayons', 'ayez', 'aient'], impv: ['aie', 'ayons', 'ayez'], ppr: 'ayant' },
    'aller': { pres: ['vais', 'vas', 'va', 'allons', 'allez', 'vont'], fut: 'ir', pp: 'allé', ps: ['a', 'all'], subj: ['aille', 'ailles', 'aille', 'allions', 'alliez', 'aillent'], impv: ['va', 'allons', 'allez'] },
    'faire': { pres: ['fais', 'fais', 'fait', 'faisons', 'faites', 'font'], fut: 'fer', pp: 'fait', ps: ['i', 'f'], subj: ['fasse', 'fasses', 'fasse', 'fassions', 'fassiez', 'fassent'] },
    'dire': { pres: ['dis', 'dis', 'dit', 'disons', 'dites', 'disent'], fut: 'dir', pp: 'dit', ps: ['i', 'd'] },
    'pouvoir': { pres: ['peux', 'peux', 'peut', 'pouvons', 'pouvez', 'peuvent'], fut: 'pourr', pp: 'pu', ps: ['u', 'p'], subj: ['puisse', 'puisses', 'puisse', 'puissions', 'puissiez', 'puissent'], impv: null },
    'vouloir': { pres: ['veux', 'veux', 'veut', 'voulons', 'voulez', 'veulent'], fut: 'voudr', pp: 'voulu', ps: ['u', 'voul'], subj: ['veuille', 'veuilles', 'veuille', 'voulions', 'vouliez', 'veuillent'], impv: ['veuille', 'veuillons', 'veuillez'] },
    'devoir': { pres: ['dois', 'dois', 'doit', 'devons', 'devez', 'doivent'], fut: 'devr', pp: 'dû', ps: ['u', 'd'], impv: null },
    'savoir': { pres: ['sais', 'sais', 'sait', 'savons', 'savez', 'savent'], fut: 'saur', pp: 'su', ps: ['u', 's'], subj: ['sache', 'saches', 'sache', 'sachions', 'sachiez', 'sachent'], impv: ['sache', 'sachons', 'sachez'], ppr: 'sachant' },
    'venir': { pres: ['viens', 'viens', 'vient', 'venons', 'venez', 'viennent'], fut: 'viendr', pp: 'venu', ps: ['in', 'v'] },
    'tenir': { pres: ['tiens', 'tiens', 'tient', 'tenons', 'tenez', 'tiennent'], fut: 'tiendr', pp: 'tenu', ps: ['in', 't'] },
    'prendre': { pres: ['prends', 'prends', 'prend', 'prenons', 'prenez', 'prennent'], fut: 'prendr', pp: 'pris', ps: ['i', 'pr'] },
    'mettre': { pres: ['mets', 'mets', 'met', 'mettons', 'mettez', 'mettent'], fut: 'mettr', pp: 'mis', ps: ['i', 'm'] },
    'voir': { pres: ['vois', 'vois', 'voit', 'voyons', 'voyez', 'voient'], fut: 'verr', pp: 'vu', ps: ['i', 'v'] },
    'prévoir': { pres: ['prévois', 'prévois', 'prévoit', 'prévoyons', 'prévoyez', 'prévoient'], fut: 'prévoir', pp: 'prévu', ps: ['i', 'prév'] },
    'croire': { pres: ['crois', 'crois', 'croit', 'croyons', 'croyez', 'croient'], fut: 'croir', pp: 'cru', ps: ['u', 'cr'] },
    'boire': { pres: ['bois', 'bois', 'boit', 'buvons', 'buvez', 'boivent'], fut: 'boir', pp: 'bu', ps: ['u', 'b'] },
    'lire': { pres: ['lis', 'lis', 'lit', 'lisons', 'lisez', 'lisent'], fut: 'lir', pp: 'lu', ps: ['u', 'l'] },
    'écrire': { pres: ['écris', 'écris', 'écrit', 'écrivons', 'écrivez', 'écrivent'], fut: 'écrir', pp: 'écrit', ps: ['i', 'écriv'] },
    'connaître': { pres: ['connais', 'connais', 'connaît', 'connaissons', 'connaissez', 'connaissent'], fut: 'connaîtr', pp: 'connu', ps: ['u', 'conn'] },
    'naître': { pres: ['nais', 'nais', 'naît', 'naissons', 'naissez', 'naissent'], fut: 'naîtr', pp: 'né', ps: ['i', 'naqu'] },
    'partir': { pres: ['pars', 'pars', 'part', 'partons', 'partez', 'partent'], fut: 'partir', pp: 'parti', ps: ['i', 'part'] },
    'sortir': { pres: ['sors', 'sors', 'sort', 'sortons', 'sortez', 'sortent'], fut: 'sortir', pp: 'sorti', ps: ['i', 'sort'] },
    'dormir': { pres: ['dors', 'dors', 'dort', 'dormons', 'dormez', 'dorment'], fut: 'dormir', pp: 'dormi', ps: ['i', 'dorm'] },
    'sentir': { pres: ['sens', 'sens', 'sent', 'sentons', 'sentez', 'sentent'], fut: 'sentir', pp: 'senti', ps: ['i', 'sent'] },
    'servir': { pres: ['sers', 'sers', 'sert', 'servons', 'servez', 'servent'], fut: 'servir', pp: 'servi', ps: ['i', 'serv'] },
    'mentir': { pres: ['mens', 'mens', 'ment', 'mentons', 'mentez', 'mentent'], fut: 'mentir', pp: 'menti', ps: ['i', 'ment'] },
    'ouvrir': { pres: ['ouvre', 'ouvres', 'ouvre', 'ouvrons', 'ouvrez', 'ouvrent'], fut: 'ouvrir', pp: 'ouvert', ps: ['i', 'ouvr'], erImpv: true },
    'offrir': { pres: ['offre', 'offres', 'offre', 'offrons', 'offrez', 'offrent'], fut: 'offrir', pp: 'offert', ps: ['i', 'offr'], erImpv: true },
    'souffrir': { pres: ['souffre', 'souffres', 'souffre', 'souffrons', 'souffrez', 'souffrent'], fut: 'souffrir', pp: 'souffert', ps: ['i', 'souffr'], erImpv: true },
    'couvrir': { pres: ['couvre', 'couvres', 'couvre', 'couvrons', 'couvrez', 'couvrent'], fut: 'couvrir', pp: 'couvert', ps: ['i', 'couvr'], erImpv: true },
    'cueillir': { pres: ['cueille', 'cueilles', 'cueille', 'cueillons', 'cueillez', 'cueillent'], fut: 'cueiller', pp: 'cueilli', ps: ['i', 'cueill'], erImpv: true },
    'recevoir': { pres: ['reçois', 'reçois', 'reçoit', 'recevons', 'recevez', 'reçoivent'], fut: 'recevr', pp: 'reçu', ps: ['u', 'reç'] },
    'vivre': { pres: ['vis', 'vis', 'vit', 'vivons', 'vivez', 'vivent'], fut: 'vivr', pp: 'vécu', ps: ['u', 'véc'] },
    'suivre': { pres: ['suis', 'suis', 'suit', 'suivons', 'suivez', 'suivent'], fut: 'suivr', pp: 'suivi', ps: ['i', 'suiv'] },
    'courir': { pres: ['cours', 'cours', 'court', 'courons', 'courez', 'courent'], fut: 'courr', pp: 'couru', ps: ['u', 'cour'] },
    'mourir': { pres: ['meurs', 'meurs', 'meurt', 'mourons', 'mourez', 'meurent'], fut: 'mourr', pp: 'mort', ps: ['u', 'mour'] },
    'asseoir': { pres: ['assieds', 'assieds', 'assied', 'asseyons', 'asseyez', 'asseyent'], fut: 'assiér', pp: 'assis', ps: ['i', 'ass'] },
    'falloir': { pres: [null, null, 'faut', null, null, null], imp: 'fall', fut: 'faudr', pp: 'fallu', ps: ['u', 'fall'], subj: [null, null, 'faille', null, null, null], impv: null, impersonal: true },
    'pleuvoir': { pres: [null, null, 'pleut', null, null, null], imp: 'pleuv', fut: 'pleuvr', pp: 'plu', ps: ['u', 'pl'], subj: [null, null, 'pleuve', null, null, null], impv: null, impersonal: true },
    'valoir': { pres: ['vaux', 'vaux', 'vaut', 'valons', 'valez', 'valent'], fut: 'vaudr', pp: 'valu', ps: ['u', 'val'], subj: ['vaille', 'vailles', 'vaille', 'valions', 'valiez', 'vaillent'] },
    'plaire': { pres: ['plais', 'plais', 'plaît', 'plaisons', 'plaisez', 'plaisent'], fut: 'plair', pp: 'plu', ps: ['u', 'pl'] },
    'taire': { pres: ['tais', 'tais', 'tait', 'taisons', 'taisez', 'taisent'], fut: 'tair', pp: 'tu', ps: ['u', 't'] },
    'rire': { pres: ['ris', 'ris', 'rit', 'rions', 'riez', 'rient'], imp: 'ri', fut: 'rir', pp: 'ri', ps: ['i', 'r'] },
    'conduire': { pres: ['conduis', 'conduis', 'conduit', 'conduisons', 'conduisez', 'conduisent'], fut: 'conduir', pp: 'conduit', ps: ['i', 'conduis'] },
    'craindre': { pres: ['crains', 'crains', 'craint', 'craignons', 'craignez', 'craignent'], fut: 'craindr', pp: 'craint', ps: ['i', 'craign'] },
    'peindre': { pres: ['peins', 'peins', 'peint', 'peignons', 'peignez', 'peignent'], fut: 'peindr', pp: 'peint', ps: ['i', 'peign'] },
    'joindre': { pres: ['joins', 'joins', 'joint', 'joignons', 'joignez', 'joignent'], fut: 'joindr', pp: 'joint', ps: ['i', 'joign'] },
    'résoudre': { pres: ['résous', 'résous', 'résout', 'résolvons', 'résolvez', 'résolvent'], fut: 'résoudr', pp: 'résolu', ps: ['u', 'résol'] },
    'battre': { pres: ['bats', 'bats', 'bat', 'battons', 'battez', 'battent'], fut: 'battr', pp: 'battu', ps: ['i', 'batt'] },
    'rompre': { pres: ['romps', 'romps', 'rompt', 'rompons', 'rompez', 'rompent'], fut: 'rompr', pp: 'rompu', ps: ['i', 'romp'] },
    'envoyer': { pres: ['envoie', 'envoies', 'envoie', 'envoyons', 'envoyez', 'envoient'], fut: 'enverr', pp: 'envoyé', ps: ['a', 'envoy'], erImpv: true },
    'acquérir': { pres: ['acquiers', 'acquiers', 'acquiert', 'acquérons', 'acquérez', 'acquièrent'], fut: 'acquerr', pp: 'acquis', ps: ['i', 'acqu'] },
    'fuir': { pres: ['fuis', 'fuis', 'fuit', 'fuyons', 'fuyez', 'fuient'], fut: 'fuir', pp: 'fui', ps: ['i', 'fu'] },
    'vaincre': { pres: ['vaincs', 'vaincs', 'vainc', 'vainquons', 'vainquez', 'vainquent'], fut: 'vaincr', pp: 'vaincu', ps: ['i', 'vainqu'] },
    'interdire': { pres: ['interdis', 'interdis', 'interdit', 'interdisons', 'interdisez', 'interdisent'], fut: 'interdir', pp: 'interdit', ps: ['i', 'interd'] },
    'suffire': { pres: ['suffis', 'suffis', 'suffit', 'suffisons', 'suffisez', 'suffisent'], fut: 'suffir', pp: 'suffi', ps: ['i', 'suff'] },
    'conclure': { pres: ['conclus', 'conclus', 'conclut', 'concluons', 'concluez', 'concluent'], fut: 'conclur', pp: 'conclu', ps: ['u', 'concl'] },
    'inclure': { pres: ['inclus', 'inclus', 'inclut', 'incluons', 'incluez', 'incluent'], fut: 'inclur', pp: 'inclus', ps: ['u', 'incl'] },
    'haïr': { pres: ['hais', 'hais', 'hait', 'haïssons', 'haïssez', 'haïssent'], fut: 'haïr', pp: 'haï', ps: ['i', 'ha'] },
    'croître': { pres: ['croîs', 'croîs', 'croît', 'croissons', 'croissez', 'croissent'], fut: 'croîtr', pp: 'crû', ps: ['u', 'cr'] }
  };
  // Families built from a model verb by replacing its beginning.
  const FAMILY = {
    venir: ['devenir', 'revenir', 'souvenir', 'convenir', 'prévenir', 'intervenir', 'parvenir', 'survenir', 'provenir'],
    tenir: ['obtenir', 'appartenir', 'contenir', 'maintenir', 'retenir', 'soutenir', 'entretenir', 'détenir'],
    prendre: ['apprendre', 'comprendre', 'surprendre', 'reprendre', 'entreprendre'],
    mettre: ['permettre', 'promettre', 'admettre', 'remettre', 'soumettre', 'transmettre', 'commettre', 'émettre'],
    voir: ['revoir'],
    écrire: ['décrire', 'inscrire', 'prescrire', 'transcrire', 'réécrire'],
    connaître: ['reconnaître', 'paraître', 'apparaître', 'disparaître', 'méconnaître', 'transparaître'],
    partir: ['repartir'], sortir: ['ressortir'], dormir: ['endormir', 'rendormir'], sentir: ['ressentir', 'consentir', 'pressentir'],
    servir: ['desservir'], mentir: ['démentir'],
    ouvrir: ['rouvrir', 'entrouvrir'], couvrir: ['découvrir', 'recouvrir'], cueillir: ['accueillir', 'recueillir'],
    recevoir: ['apercevoir', 'décevoir', 'concevoir', 'percevoir'],
    vivre: ['survivre', 'revivre'], suivre: ['poursuivre'], courir: ['parcourir', 'secourir', 'accourir', 'recourir', 'concourir'],
    faire: ['refaire', 'défaire', 'satisfaire'], dire: ['redire'], lire: ['relire', 'élire'],
    conduire: ['construire', 'détruire', 'produire', 'traduire', 'réduire', 'introduire', 'séduire', 'cuire', 'reconstruire', 'reproduire', 'déduire', 'instruire', 'enduire'],
    craindre: ['plaindre', 'contraindre'], peindre: ['éteindre', 'atteindre', 'teindre', 'feindre', 'repeindre', 'restreindre'],
    joindre: ['rejoindre', 'adjoindre'], battre: ['combattre', 'débattre', 'abattre'], rompre: ['interrompre', 'corrompre'],
    plaire: ['déplaire'], rire: ['sourire'], interdire: ['prédire', 'contredire', 'médire'], 
    acquérir: ['conquérir', 'requérir'], fuir: ['enfuir'], envoyer: ['renvoyer'], vaincre: ['convaincre'], taire: [],
    conclure: ['exclure']
  };
  // Build lookup: verb → [model, model prefix, member prefix] using the longest shared ending
  // (conduire/construire share "uire": cond- → constr-; recevoir/apercevoir share "cevoir").
  const FAM_OF = {};
  Object.keys(FAMILY).forEach((model) => FAMILY[model].forEach((v) => {
    let k = 0; while (k < model.length && k < v.length && model[model.length - 1 - k] === v[v.length - 1 - k]) k++;
    FAM_OF[v] = [model, model.slice(0, model.length - k), v.slice(0, v.length - k)];
  }));
  function irregularOf(v) {
    if (IRR[v]) return IRR[v];
    const f = FAM_OF[v];
    if (!f) return null;
    const [model, mp, vp] = f, M = IRR[model];
    const swap = (x) => (x == null ? x : x.startsWith(mp) ? vp + x.slice(mp.length) : x);
    const r = {};
    Object.keys(M).forEach((k) => {
      const val = M[k];
      if (Array.isArray(val) && (k === 'pres' || k === 'subj' || k === 'impv')) r[k] = val.map(swap);
      else if (k === 'ps') r.ps = [val[0], swap(val[1])];
      else if (typeof val === 'string' && ['imp', 'fut', 'pp', 'ppr'].includes(k)) r[k] = swap(val);
      else r[k] = val;
    });
    if (v === 'revoir') r.fut = 'reverr';
    return r;
  }

  const DOUBLE_CONS = new Set(['appeler', 'rappeler', 'jeter', 'rejeter', 'projeter', 'épeler', 'renouveler', 'feuilleter', 'interjeter', 'ruisseler', 'étinceler', 'ficeler', 'chanceler']);

  function stripRefl(v) {
    const m = v.trim().toLowerCase().match(/^(se\s+|s[’'])(.+)$/);
    return m ? { verb: m[2], refl: true } : { verb: v.trim().toLowerCase(), refl: false };
  }

  /* Present-tense forms for -ER verbs with all spelling changes. */
  function erForms(v) {
    const st = v.slice(0, -2);
    const last = st.slice(-1);
    // ç / ge before a, o
    const soft = (s, end) => (/^[aoâ]/.test(end) ? (last === 'c' ? s.slice(0, -1) + 'ç' : last === 'g' ? s + 'e' : s) : s);
    // stem used before a silent e (je, tu, il, ils; future; conditional)
    let mute = st, futMute = true;
    if (/y$/.test(st) && !/ayer$/.test(v) || /ayer$/.test(v)) mute = st.slice(0, -1) + 'i';
    else if (DOUBLE_CONS.has(v)) mute = st + st.slice(-1);
    else if (/é([bcdfghjklmnpqrstvz]+)$/.test(st)) { mute = st.replace(/é([bcdfghjklmnpqrstvz]+)$/, 'è$1'); futMute = false; }
    else if (/e([bcdfgjklmnpqstvz](?:[rl])?)$/.test(st) && !/e(ss|ll|tt|nn|mm)$/.test(st) && st.length > 2) mute = st.replace(/e([bcdfgjklmnpqstvz](?:[rl])?)$/, 'è$1');
    return { st, mute, futMute, soft };
  }

  const END = {
    imp: ['ais', 'ais', 'ait', 'ions', 'iez', 'aient'],
    fut: ['ai', 'as', 'a', 'ons', 'ez', 'ont'],
    cond: ['ais', 'ais', 'ait', 'ions', 'iez', 'aient'],
    subj: ['e', 'es', 'e', 'ions', 'iez', 'ent'],
    ps: { a: ['ai', 'as', 'a', 'âmes', 'âtes', 'èrent'], i: ['is', 'is', 'it', 'îmes', 'îtes', 'irent'], u: ['us', 'us', 'ut', 'ûmes', 'ûtes', 'urent'], in: ['ins', 'ins', 'int', 'înmes', 'întes', 'inrent'] }
  };

  /* Builds the simple-tense table of any verb. Returns null if unknown. */
  function simple(v) {
    const irr = irregularOf(v);
    const T = { group: 3 };
    if (irr) {
      T.pres = irr.pres.slice();
      const nous = irr.pres[3];
      const impStem = irr.imp || (nous ? nous.replace(/ons$/, '') : null);
      T.imp = END.imp.map((e, i) => (impStem && !(irr.impersonal && i !== 2) ? impStem + e : null));
      T.fut = END.fut.map((e, i) => (irr.impersonal && i !== 2 ? null : irr.fut + e));
      T.cond = END.cond.map((e, i) => (irr.impersonal && i !== 2 ? null : irr.fut + e));
      if (irr.subj) T.subj = irr.subj.slice();
      else {
        const ils = irr.pres[5].replace(/ent$/, '');
        T.subj = [ils + 'e', ils + 'es', ils + 'e', impStem + 'ions', impStem + 'iez', ils + 'ent'];
      }
      T.pp = irr.pp;
      T.ps = END.ps[irr.ps[0]].map((e, i) => (irr.impersonal && i !== 2 ? null : irr.ps[1] + e));
      if (irr.impv === null) T.impv = null;
      else if (irr.impv) T.impv = irr.impv.slice();
      else T.impv = [irr.erImpv ? irr.pres[1].replace(/s$/, '') : irr.pres[1], irr.pres[3], irr.pres[4]];
      T.ppr = irr.ppr || (impStem ? impStem + 'ant' : null);
      T.irregular = true;
      return T;
    }
    if (/er$/.test(v) && v.length > 2) {
      const f = erForms(v); T.group = 1;
      const pe = ['e', 'es', 'e', 'ons', 'ez', 'ent'];
      T.pres = pe.map((e, i) => ([0, 1, 2, 5].includes(i) ? f.mute + e : f.soft(f.st, e) + e));
      T.imp = END.imp.map((e) => f.soft(f.st, e) + e);
      const futStem = (f.futMute ? f.mute : f.st) + 'er';
      T.fut = END.fut.map((e) => futStem + e);
      T.cond = END.cond.map((e) => futStem + e);
      T.subj = END.subj.map((e, i) => ([0, 1, 2, 5].includes(i) ? f.mute + e : f.st + e));
      T.pp = f.st + 'é';
      T.ps = END.ps.a.map((e, i) => (i === 5 ? f.st + e : f.soft(f.st, e) + e));
      T.impv = [f.mute + 'e', f.soft(f.st, 'ons') + 'ons', f.st + 'ez'];
      T.ppr = f.soft(f.st, 'ant') + 'ant';
      T.change = f.mute !== f.st ? f.mute : (/[cg]$/.test(f.st) ? f.st : '');
      return T;
    }
    if (/ir$/.test(v)) { // regular second group: finir
      const st = v.slice(0, -2); T.group = 2;
      T.pres = ['is', 'is', 'it', 'issons', 'issez', 'issent'].map((e) => st + e);
      T.imp = END.imp.map((e) => st + 'iss' + e);
      T.fut = END.fut.map((e) => v + e);
      T.cond = END.cond.map((e) => v + e);
      T.subj = END.subj.map((e) => st + 'iss' + e);
      T.pp = st + 'i';
      T.ps = END.ps.i.map((e) => st + e);
      T.impv = [st + 'is', st + 'issons', st + 'issez'];
      T.ppr = st + 'issant';
      return T;
    }
    if (/[dt]re$/.test(v) || /pre$/.test(v)) { // regular -re: vendre, attendre, (rompre handled above)
      const st = v.slice(0, -2); T.group = 3;
      T.pres = ['s', 's', '', 'ons', 'ez', 'ent'].map((e) => st + e);
      T.imp = END.imp.map((e) => st + e);
      T.fut = END.fut.map((e) => st + 'r' + e);
      T.cond = END.cond.map((e) => st + 'r' + e);
      T.subj = END.subj.map((e) => st + e);
      T.pp = st + 'u';
      T.ps = END.ps.i.map((e) => st + e);
      T.impv = [st + 's', st + 'ons', st + 'ez'];
      T.ppr = st + 'ant';
      return T;
    }
    return null;
  }

  const TENSES = {
    present: { name: 'Présent', en: 'I do / I am doing', group: 'simple' },
    passe_compose: { name: 'Passé composé', en: 'I did / I have done', group: 'past' },
    imparfait: { name: 'Imparfait', en: 'I was doing / I used to do', group: 'past' },
    plus_que_parfait: { name: 'Plus-que-parfait', en: 'I had done', group: 'past' },
    passe_recent: { name: 'Passé récent', en: 'I have just done', group: 'past' },
    futur_proche: { name: 'Futur proche', en: 'I am going to do', group: 'future' },
    futur_simple: { name: 'Futur simple', en: 'I will do', group: 'future' },
    futur_anterieur: { name: 'Futur antérieur', en: 'I will have done', group: 'future' },
    conditionnel: { name: 'Conditionnel présent', en: 'I would do', group: 'mood' },
    conditionnel_passe: { name: 'Conditionnel passé', en: 'I would have done', group: 'mood' },
    subjonctif: { name: 'Subjonctif présent', en: '(that) I do — after il faut que, je veux que…', group: 'mood' },
    subjonctif_passe: { name: 'Subjonctif passé', en: '(that) I did / have done', group: 'mood' },
    imperatif: { name: 'Impératif', en: 'Do! / Let’s do!', group: 'mood' },
    passe_simple: { name: 'Passé simple', en: 'I did (written stories — recognise it)', group: 'past' }
  };

  function auxOf(v, refl) { return refl || AUX_ETRE.has(v) ? 'être' : 'avoir'; }

  // Agreement display for être verbs: allé(e), allé(e)s…
  function agreeShow(pp, i) {
    const s = pp.endsWith('s');
    const ms = pp, fs = pp + 'e', mp = s ? pp : pp + 's', fp = pp + 'es';
    return [pp + '(e)', pp + '(e)', ms + ' / ' + fs, s ? pp + '(es)' : pp + '(e)s', pp + '(e)' + (s ? '(s)' : '(s)'), mp + ' / ' + fp][i];
  }
  function withPronoun(i, rest) {
    const p = ['je', 'tu', 'il', 'nous', 'vous', 'ils'][i];
    if (i === 0 && startsVowelSound(rest)) return 'j’' + rest;
    return p + ' ' + rest;
  }
  function reflPart(i, form) {
    const r = REFL[i];
    if ([0, 1, 2, 5].includes(i) && startsVowelSound(form)) return r[0] + '’' + form;
    return r + ' ' + form;
  }
  const COMPOUND = { passe_compose: 'pres', plus_que_parfait: 'imp', futur_anterieur: 'fut', conditionnel_passe: 'cond', subjonctif_passe: 'subj' };
  const SIMPLE_KEY = { present: 'pres', imparfait: 'imp', futur_simple: 'fut', conditionnel: 'cond', subjonctif: 'subj', passe_simple: 'ps' };

  /* conjugate(verb, tense, {negative}) → { rows:[{p, form, full, i}], aux, pp, note } */
  function conjugate(input, tense, opts) {
    opts = opts || {};
    const { verb, refl } = stripRefl(input);
    const T = simple(verb);
    if (!T || !TENSES[tense]) return null;
    const aux = auxOf(verb, refl);
    const AUXT = simple(aux);
    const etre = aux === 'être';
    const impersonal = !!(IRR[verb] && IRR[verb].impersonal);
    const rows = [];
    if (tense === 'imperatif') {
      if (!T.impv) return { rows: [], aux, pp: T.pp, ppr: T.ppr, note: 'This verb has no imperative.', T, verb, refl, group: T.group, change: T.change || '' };
      T.impv.forEach((f, k) => {
        let form;
        if (opts.negative) form = refl ? 'ne ' + (k === 0 ? (startsVowelSound(f) ? 't’' : 'te ') : ['', 'nous ', 'vous '][k]) + f + ' pas' : (startsVowelSound(f) ? 'n’' : 'ne ') + f + ' pas';
        else form = refl ? f + '-' + ['toi', 'nous', 'vous'][k] : f;
        rows.push({ p: ['(tu)', '(nous)', '(vous)'][k], form, full: form + ' !', i: [1, 3, 4][k] });
      });
    } else {
      for (let i = 0; i < 6; i++) {
        if (impersonal && i !== 2) { rows.push(null); continue; }
        let finite, rest = '';
        if (SIMPLE_KEY[tense]) finite = T[SIMPLE_KEY[tense]][i];
        else if (COMPOUND[tense]) { finite = AUXT[COMPOUND[tense]][i]; rest = etre ? agreeShow(T.pp, i) : T.pp; }
        else if (tense === 'futur_proche') { finite = IRR.aller.pres[i]; rest = refl ? reflPart(i, verb) : verb; }
        else if (tense === 'passe_recent') { finite = IRR.venir.pres[i]; const inf = refl ? reflPart(i, verb) : verb; rest = (startsVowelSound(inf) ? 'd’' : 'de ') + inf; }
        if (finite == null) { rows.push(null); continue; }
        if (refl && (SIMPLE_KEY[tense] || COMPOUND[tense])) finite = reflPart(i, finite);
        const core = opts.negative
          ? (startsVowelSound(finite) ? 'n’' : 'ne ') + finite + ' pas' + (rest ? ' ' + rest : '')
          : finite + (rest ? ' ' + rest : '');
        let full = withPronoun(i, core);
        if (tense === 'subjonctif' || tense === 'subjonctif_passe') full = (startsVowelSound(full) ? 'qu’' : 'que ') + full;
        rows.push({ p: impersonal ? 'il' : PERSONS[i], form: core, full, i });
      }
    }
    const note = [];
    const isComp = !!COMPOUND[tense];
    if (isComp && AUX_BOTH.has(verb) && !refl) note.push(`With a direct object, ${verb} takes avoir: j’ai ${{ monter: 'monté les valises', descendre: 'descendu la poubelle', sortir: 'sorti le chien', passer: 'passé un examen', rentrer: 'rentré la voiture', retourner: 'retourné la crêpe', remonter: 'remonté la rue', redescendre: 'redescendu l’escalier', ressortir: 'ressorti mon vélo' }[verb]}.`);
    if (isComp && etre) note.push('With être, the past participle agrees with the subject: (e) = add -e for a woman, (s) = add -s for more than one.');
    if (isComp && refl) note.push('Reflexive (pronominal) verbs always take être in compound tenses.');
    if (tense === 'passe_simple') note.push('The passé simple is used in written stories, novels and history books. You need to recognise it, not to use it in the TCF.');
    if (tense === 'subjonctif' || tense === 'subjonctif_passe') note.push('Shown after “que”, because the subjunctive almost always follows que (il faut que…, je veux que…).');
    return { rows, aux, pp: T.pp, ppr: T.ppr, note: note.join(' '), T, verb, refl, group: T.group, change: T.change || '' };
  }

  function verbInfo(input) {
    const { verb, refl } = stripRefl(input);
    const T = simple(verb);
    if (!T) return null;
    return { verb, refl, group: T.group, irregular: !!T.irregular, aux: auxOf(verb, refl), pp: T.pp, ppr: T.ppr, futStem: (T.fut[2] || '').replace(/a$/, ''), change: T.change || '' };
  }

  /* All conjugated forms of a verb → used by the reader to find the infinitive of a form. */
  function allForms(input) {
    const { verb } = stripRefl(input);
    const T = simple(verb);
    if (!T) return [];
    const out = [];
    const push = (arr, tense) => (arr || []).forEach((f, i) => { if (f) out.push([f, tense, i]); });
    push(T.pres, 'présent'); push(T.imp, 'imparfait'); push(T.fut, 'futur'); push(T.cond, 'conditionnel'); push(T.subj, 'subjonctif'); push(T.ps, 'passé simple');
    if (T.impv) T.impv.forEach((f, k) => out.push([f, 'impératif', [1, 3, 4][k]]));
    if (T.pp) { const pp = T.pp; [pp, pp.endsWith('s') ? pp : pp + 's', pp + 'e', pp + 'es'].forEach((f, k) => out.push([f.replace('ûe', 'ue').replace('ûs', 'us'), 'participe passé', -1 - k])); }
    if (T.ppr) out.push([T.ppr, 'participe présent', -9]);
    return out;
  }

  /* ----------------------------- Articles ------------------------------ */
  // kind: def | indef | part | dem | poss1 | poss2 | poss3 ; prep: '' | 'à' | 'de'
  function article(noun, gender, plural, kind, prep, negative) {
    const n = String(noun).trim();
    const v = startsVowelSound(n);
    let a;
    if (negative && (kind === 'indef' || kind === 'part')) return { text: (v ? 'd’' : 'de ') + n, why: 'After a negative (ne … pas), un / une / des / du / de la become de (d’ before a vowel): pas de café, pas d’amis.' };
    switch (kind) {
      case 'def': a = plural ? 'les' : v ? 'l’' : gender === 'f' ? 'la' : 'le'; break;
      case 'indef': a = plural ? 'des' : gender === 'f' ? 'une' : 'un'; break;
      case 'part': a = plural ? 'des' : v ? 'de l’' : gender === 'f' ? 'de la' : 'du'; break;
      case 'dem': a = plural ? 'ces' : gender === 'f' ? 'cette' : v ? 'cet' : 'ce'; break;
      case 'poss1': a = plural ? 'mes' : gender === 'f' && !v ? 'ma' : 'mon'; break;
      case 'poss2': a = plural ? 'tes' : gender === 'f' && !v ? 'ta' : 'ton'; break;
      case 'poss3': a = plural ? 'ses' : gender === 'f' && !v ? 'sa' : 'son'; break;
      case 'poss4': a = plural ? 'nos' : 'notre'; break;
      case 'poss5': a = plural ? 'vos' : 'votre'; break;
      case 'poss6': a = plural ? 'leurs' : 'leur'; break;
      default: a = '';
    }
    let why = '';
    if (kind === 'def' && !plural && v) why = 'Before a vowel sound (or a silent h), le and la both become l’.';
    if (kind === 'dem' && !plural && gender !== 'f' && v) why = 'Masculine words starting with a vowel sound take cet (cet ami, cet hôtel) so the sounds flow.';
    if (/^poss[123]$/.test(kind) && !plural && gender === 'f' && v) why = 'Feminine words starting with a vowel sound take mon / ton / son (mon amie, son école), so the vowels don’t clash.';
    let text = (a.endsWith('’') ? a : a + ' ') + n;
    if (prep === 'à' || prep === 'de') {
      if (kind === 'def') {
        if (prep === 'à') text = text.replace(/^le /, 'au ').replace(/^les /, 'aux ').replace(/^(la |l’)/, 'à $1');
        else text = text.replace(/^le /, 'du ').replace(/^les /, 'des ').replace(/^(la |l’)/, 'de $1');
        if (/^(au|aux|du|des) /.test(text)) why = (why ? why + ' ' : '') + 'à + le = au, à + les = aux, de + le = du, de + les = des. La and l’ never merge.';
      } else if (kind === 'part' || kind === 'indef') {
        if (prep === 'de') { text = (plural || kind === 'part' ? (v ? 'd’' : 'de ') : 'd’' + a + ' ').replace('d’un ', 'd’un ').replace('d’une ', 'd’une ') + (plural || kind === 'part' ? n : ''); if (!plural && kind === 'indef') text = 'd’' + a + ' ' + n; why = 'de + des / du / de la → just de: beaucoup de livres, j’ai besoin d’eau.'; }
        else text = 'à ' + text;
      } else text = prep + (prep === 'de' && startsVowelSound(text) ? '’' : ' ') + text;
      text = text.replace(/^de’/, 'd’');
    }
    return { text, why };
  }

  /* ----------------------------- Adjectives ---------------------------- */
  const ADJ_IRR = {
    beau: ['beau', 'belle', 'beaux', 'belles', 'bel'], nouveau: ['nouveau', 'nouvelle', 'nouveaux', 'nouvelles', 'nouvel'], vieux: ['vieux', 'vieille', 'vieux', 'vieilles', 'vieil'],
    fou: ['fou', 'folle', 'fous', 'folles', 'fol'], mou: ['mou', 'molle', 'mous', 'molles', 'mol'], blanc: ['blanc', 'blanche', 'blancs', 'blanches'], franc: ['franc', 'franche', 'francs', 'franches'],
    frais: ['frais', 'fraîche', 'frais', 'fraîches'], sec: ['sec', 'sèche', 'secs', 'sèches'], long: ['long', 'longue', 'longs', 'longues'], gentil: ['gentil', 'gentille', 'gentils', 'gentilles'],
    gros: ['gros', 'grosse', 'gros', 'grosses'], bas: ['bas', 'basse', 'bas', 'basses'], épais: ['épais', 'épaisse', 'épais', 'épaisses'], gras: ['gras', 'grasse', 'gras', 'grasses'], las: ['las', 'lasse', 'las', 'lasses'],
    faux: ['faux', 'fausse', 'faux', 'fausses'], roux: ['roux', 'rousse', 'roux', 'rousses'], doux: ['doux', 'douce', 'doux', 'douces'], favori: ['favori', 'favorite', 'favoris', 'favorites'],
    public: ['public', 'publique', 'publics', 'publiques'], turc: ['turc', 'turque', 'turcs', 'turques'], grec: ['grec', 'grecque', 'grecs', 'grecques'], muet: ['muet', 'muette', 'muets', 'muettes'], net: ['net', 'nette', 'nets', 'nettes'],
    complet: ['complet', 'complète', 'complets', 'complètes'], inquiet: ['inquiet', 'inquiète', 'inquiets', 'inquiètes'], secret: ['secret', 'secrète', 'secrets', 'secrètes'], discret: ['discret', 'discrète', 'discrets', 'discrètes'], concret: ['concret', 'concrète', 'concrets', 'concrètes'],
    meilleur: ['meilleur', 'meilleure', 'meilleurs', 'meilleures'], malin: ['malin', 'maligne', 'malins', 'malignes'], bénin: ['bénin', 'bénigne', 'bénins', 'bénignes'], châtain: ['châtain', 'châtain', 'châtains', 'châtains'],
    marron: ['marron', 'marron', 'marron', 'marron'], orange: ['orange', 'orange', 'orange', 'orange'], super: ['super', 'super', 'super', 'super'], cool: ['cool', 'cool', 'cool', 'cool'],
    tout: ['tout', 'toute', 'tous', 'toutes'], frisé: ['frisé', 'frisée', 'frisés', 'frisées'], vrai: ['vrai', 'vraie', 'vrais', 'vraies'], dû: ['dû', 'due', 'dus', 'dues'], sot: ['sot', 'sotte', 'sots', 'sottes'], pâlot: ['pâlot', 'pâlotte', 'pâlots', 'pâlottes'], vieillot: ['vieillot', 'vieillotte', 'vieillots', 'vieillottes'],
    nul: ['nul', 'nulle', 'nuls', 'nulles'], pareil: ['pareil', 'pareille', 'pareils', 'pareilles'], gentilhomme: null
  };
  const AL_S = new Set(['banal', 'fatal', 'final', 'natal', 'naval', 'bancal', 'glacial', 'idéal']);
  function agree(adj) {
    const a = String(adj).trim().toLowerCase();
    if (ADJ_IRR[a]) { const x = ADJ_IRR[a]; return { ms: x[0], fs: x[1], mp: x[2], fp: x[3], before: x[4] || '', rule: 'Irregular — learn it by heart.' }; }
    let fs, rule;
    if (/e$/.test(a) && !/é$/.test(a)) { fs = a; rule = 'Already ends in -e: no change in the feminine.'; }
    else if (/eux$/.test(a)) { fs = a.replace(/eux$/, 'euse'); rule = '-eux → -euse (heureux → heureuse).'; }
    else if (/eur$/.test(a)) { fs = /(érieur|ieur)$/.test(a) ? a + 'e' : a.replace(/eur$/, 'euse'); rule = /(érieur|ieur)$/.test(a) ? 'Comparative -eur adjectives just add -e (supérieure).' : '-eur → -euse (travailleur → travailleuse). Careful: -teur nouns often → -trice (directrice).'; }
    else if (/if$/.test(a)) { fs = a.replace(/if$/, 'ive'); rule = '-if → -ive (sportif → sportive).'; }
    else if (/(el|eil)$/.test(a)) { fs = a + 'le'; rule = '-el / -eil double the l: naturelle, pareille.'; }
    else if (/(ien|éen)$/.test(a) && !/éen$/.test(a)) { fs = a + 'ne'; rule = '-ien → -ienne (canadien → canadienne).'; }
    else if (/on$/.test(a)) { fs = a + 'ne'; rule = '-on → -onne (bon → bonne).'; }
    else if (/en$/.test(a)) { fs = a + 'ne'; rule = '-en → -enne (européen keeps é: européenne).'; }
    else if (/éen$/.test(a)) { fs = a + 'ne'; rule = '-éen → -éenne (européen → européenne).'; }
    else if (/er$/.test(a)) { fs = a.replace(/er$/, 'ère'); rule = '-er → -ère (cher → chère, premier → première).'; }
    else if (/et$/.test(a)) { fs = a + 'te'; rule = '-et → -ette (most), but complet, inquiet, secret… → -ète.'; }
    else if (/c$/.test(a)) { fs = a.replace(/c$/, 'que'); rule = '-c → -que (public → publique) or -che (blanc → blanche).'; }
    else { fs = a + 'e'; rule = 'Add -e for the feminine.'; }
    let mp;
    if (/[sx]$/.test(a)) mp = a;
    else if (/al$/.test(a)) mp = AL_S.has(a) ? a + 's' : a.replace(/al$/, 'aux');
    else if (/eau$/.test(a)) mp = a + 'x';
    else mp = a + 's';
    const fp = fs + 's';
    if (/al$/.test(a) && !AL_S.has(a)) rule += ' Masculine plural -al → -aux (international → internationaux).';
    return { ms: a, fs, mp, fp, before: '', rule };
  }

  /* ------------------------------ Numbers ------------------------------ */
  const UNITS = ['zéro', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix', 'onze', 'douze', 'treize', 'quatorze', 'quinze', 'seize', 'dix-sept', 'dix-huit', 'dix-neuf'];
  const TENS = ['', '', 'vingt', 'trente', 'quarante', 'cinquante', 'soixante'];
  // variant: 'fr' (France/Canada) or 'be' (Belgium: septante, nonante) or 'ch' (Switzerland: septante, huitante, nonante)
  function under100(n, v, reform) {
    const h = reform ? '-' : ' ';
    if (n < 20) return UNITS[n];
    const t = Math.floor(n / 10), u = n % 10;
    if (v !== 'fr' && t >= 7) {
      const word = { 7: 'septante', 8: v === 'ch' ? 'huitante' : 'quatre-vingt', 9: 'nonante' }[t];
      if (t === 8 && v === 'be') { /* Belgium keeps quatre-vingts */ }
      else return word + (u === 0 ? '' : u === 1 ? h + 'et' + h + 'un' : '-' + UNITS[u]);
    }
    if (t < 7) return TENS[t] + (u === 0 ? '' : u === 1 ? h + 'et' + h + 'un' : '-' + UNITS[u]);
    if (t === 7) return 'soixante' + (u === 1 ? h + 'et' + h + 'onze' : '-' + UNITS[10 + u]);
    if (t === 8) return u === 0 ? 'quatre-vingts' : 'quatre-vingt-' + UNITS[u];
    return 'quatre-vingt-' + UNITS[10 + u];
  }
  function under1000(n, v, reform, beforeMille) {
    const h = reform ? '-' : ' ';
    const c = Math.floor(n / 100), r = n % 100;
    let out = '';
    if (c === 1) out = 'cent';
    else if (c > 1) out = UNITS[c] + '-cent'.replace('-', h) + (r === 0 && !beforeMille ? 's' : '');
    if (r) out += (out ? h : '') + under100(r, v, reform);
    if (beforeMille && out.endsWith('quatre-vingts')) out = out.slice(0, -1);
    return out;
  }
  function number(n, opts) {
    opts = opts || {}; const v = opts.variant || 'fr', reform = !!opts.reform, h = reform ? '-' : ' ';
    n = Math.floor(Math.abs(Number(n) || 0));
    if (n === 0) return 'zéro';
    const parts = [];
    const bil = Math.floor(n / 1e9), mil = Math.floor((n % 1e9) / 1e6), th = Math.floor((n % 1e6) / 1000), rest = n % 1000;
    if (bil) parts.push(under1000(bil, v, reform) + h + 'milliard' + (bil > 1 ? 's' : ''));
    if (mil) parts.push(under1000(mil, v, reform) + h + 'million' + (mil > 1 ? 's' : ''));
    if (th) parts.push(th === 1 ? 'mille' : under1000(th, v, reform, true) + h + 'mille');
    if (rest) parts.push(under1000(rest, v, reform));
    let s = parts.join(h);
    if (reform) s = s.replace(/ /g, '-');
    return s;
  }
  function ordinal(n, fem) {
    if (n === 1) return fem ? 'première' : 'premier';
    let w = number(n);
    if (w.endsWith('cinq')) w += 'u';
    else if (w.endsWith('neuf')) w = w.slice(0, -1) + 'v';
    else if (w.endsWith('e')) w = w.slice(0, -1);
    else if (w.endsWith('quatre-vingts') || w.endsWith('cents')) w = w.slice(0, -1);
    return w + 'ième';
  }

  /* ---------------------------- Checking ------------------------------- */
  function norm(s) {
    return String(s == null ? '' : s).normalize('NFC').toLowerCase()
      .replace(/[’ʼ`´‘]/g, "'")
      .replace(/œ/g, 'oe').replace(/æ/g, 'ae')
      .replace(/[«»“”"„]/g, '')
      .replace(/\s*'\s*/g, "'")
      .replace(/[.,!?;:…()]/g, ' ')
      .replace(/\s+-\s+/g, ' ')
      .replace(/\s+/g, ' ').trim();
  }
  const deaccent = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '');
  // 1990 spelling: circumflex on i/u optional (connaitre, il plait) except dû, sûr, mûr, jeûne…
  const KEEP_HAT = /^(dû|sûr|sûre|sûrs|sûres|mûr|mûre|mûrs|mûres|jeûn.*)$/;
  const reformLoose = (s) => s.split(' ').map((w) => (KEEP_HAT.test(w) ? w : w.replace(/î/g, 'i').replace(/û/g, 'u'))).join(' ');
  function lev(a, b) {
    if (Math.abs(a.length - b.length) > 2) return 3;
    const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
    for (let j = 1; j <= b.length; j++) d[0][j] = j;
    for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    return d[a.length][b.length];
  }
  let lastReason = '';
  function check(input, answers) {
    const list = (Array.isArray(answers) ? answers : [answers]).map(norm);
    const x = norm(input);
    lastReason = '';
    if (!x) return 'wrong';
    if (list.includes(x)) return 'right';
    if (list.some((a) => reformLoose(a) === reformLoose(x))) return 'right';
    // hyphen vs space (est-ce que / est ce que) and elision spacing (l' ami) count as almost
    if (list.some((a) => a.replace(/-/g, ' ') === x.replace(/-/g, ' '))) { lastReason = 'hyphen'; return 'almost'; }
    if (list.some((a) => deaccent(a) === deaccent(x))) { lastReason = 'accent'; return 'almost'; }
    if (list.some((a) => a.length >= 6 && lev(deaccent(a), deaccent(x)) <= 1)) { lastReason = 'typo'; return 'almost'; }
    return 'wrong';
  }
  const why = () => ({ accent: 'Check the accents (é è ê à ç…): in French they change the word.', hyphen: 'Check the hyphen (est-ce que, vous-même, dis-moi).', typo: 'One letter is off — check the spelling.' }[lastReason] || '');

  /* ------------------------------- Speech ------------------------------ */
  const PREF = [/natural|neural|online/i, /google/i, /amélie|amelie|thomas|audrey|aurélie|marie|denise|henri|eloise|sylvie|antoine|jean|chantal|nicolas|felix|félix/i];
  const speech = {
    voice: null, mode: 'none', rate: 0.9, accent: 'fr-FR', ready: false, list: [],
    init() {
      try { const a = localStorage.getItem('fr-accent'); if (a) this.accent = a; const r = localStorage.getItem('fr-rate'); if (r) this.rate = +r; } catch (e) { /* ignore */ }
      if (!('speechSynthesis' in window)) { this.ready = true; return; }
      const pick = () => {
        const vs = window.speechSynthesis.getVoices();
        const fr = vs.filter((v) => /^fr/i.test(v.lang));
        this.list = fr;
        const want = this.accent.toLowerCase();
        const score = (v) => {
          let s = 0; const lang = v.lang.toLowerCase().replace('_', '-');
          if (lang === want) s += 100; else if (/^fr-(fr)/.test(lang)) s += 40; else s += 10;
          PREF.forEach((re, i) => { if (re.test(v.name)) s += 30 - i * 8; });
          if (v.localService === false) s += 5;
          return s;
        };
        const best = fr.slice().sort((a, b) => score(b) - score(a))[0];
        const chosen = (() => { try { const n = localStorage.getItem('fr-voice'); return n && fr.find((v) => v.name === n); } catch (e) { return null; } })();
        this.voice = chosen || best || null;
        this.mode = this.voice ? (/ca/i.test(this.voice.lang) ? 'fr-CA' : 'fr') : 'none';
        this.ready = true;
        document.dispatchEvent(new CustomEvent('kg-voice', { detail: this.mode }));
      };
      pick();
      window.speechSynthesis.onvoiceschanged = pick;
      this._pick = pick;
    },
    setAccent(a) { this.accent = a; try { localStorage.setItem('fr-accent', a); localStorage.removeItem('fr-voice'); } catch (e) { /* ignore */ } if (this._pick) this._pick(); },
    setVoice(name) { try { localStorage.setItem('fr-voice', name); } catch (e) { /* ignore */ } if (this._pick) this._pick(); },
    setRate(r) { this.rate = r; try { localStorage.setItem('fr-rate', String(r)); } catch (e) { /* ignore */ } },
    available() { return 'speechSynthesis' in window && !!this.voice; },
    label() { return this.voice ? `${this.voice.name} (${this.voice.lang})` : 'No French voice on this device'; },
    say(text, rate) {
      if (!this.available()) return false;
      const clean = String(text).replace(/\|/g, '').replace(/[[\]]/g, '').replace(/\s*\/\s*/g, ', ').replace(/…/g, ', ');
      const u = new SpeechSynthesisUtterance(clean);
      u.voice = this.voice; u.lang = this.voice.lang; u.rate = rate || this.rate;
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(u);
      return true;
    }
  };

  window.FR = {
    PERSONS, PERSON_EN, TENSES, AUX_ETRE, IRR, simple, conjugate, verbInfo, allForms, stripRefl,
    article, agree, number, ordinal, startsVowelSound, elide, H_ASPIRE,
    norm, deaccent, check, why, speech
  };
})();
