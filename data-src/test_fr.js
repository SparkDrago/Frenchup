// Regression tests for js/fr.js — run: node data-src/test_fr.js
global.window = {}; global.document = { dispatchEvent() {} }; global.CustomEvent = function () {};
require('../js/fr.js'); const F = window.FR;
let fail = 0, n = 0;
const eq = (got, exp, label) => { n++; if (got !== exp) { fail++; console.log('FAIL', label, '\n   got:', got, '\n   exp:', exp); } };
const row = (v, t, o) => { const r = F.conjugate(v, t, o); if (!r) return 'NULL'; return r.rows.map((x) => (x ? x.full : '—')).join(' | '); };
const T = {
  'parler/passe_compose': 'j’ai parlé | tu as parlé | il a parlé | nous avons parlé | vous avez parlé | ils ont parlé',
  'aller/passe_compose': 'je suis allé(e) | tu es allé(e) | il est allé / allée | nous sommes allé(e)s | vous êtes allé(e)(s) | ils sont allés / allées',
  'se lever/passe_compose': 'je me suis levé(e) | tu t’es levé(e) | il s’est levé / levée | nous nous sommes levé(e)s | vous vous êtes levé(e)(s) | ils se sont levés / levées',
  'finir/imparfait': 'je finissais | tu finissais | il finissait | nous finissions | vous finissiez | ils finissaient',
  'manger/imparfait': 'je mangeais | tu mangeais | il mangeait | nous mangions | vous mangiez | ils mangeaient',
  'commencer/imparfait': 'je commençais | tu commençais | il commençait | nous commencions | vous commenciez | ils commençaient',
  'être/imparfait': 'j’étais | tu étais | il était | nous étions | vous étiez | ils étaient',
  'rire/imparfait': 'je riais | tu riais | il riait | nous riions | vous riiez | ils riaient',
  'avoir/futur_simple': 'j’aurai | tu auras | il aura | nous aurons | vous aurez | ils auront',
  'acheter/futur_simple': 'j’achèterai | tu achèteras | il achètera | nous achèterons | vous achèterez | ils achèteront',
  'appeler/futur_simple': 'j’appellerai | tu appelleras | il appellera | nous appellerons | vous appellerez | ils appelleront',
  'préférer/futur_simple': 'je préférerai | tu préféreras | il préférera | nous préférerons | vous préférerez | ils préféreront',
  'payer/futur_simple': 'je paierai | tu paieras | il paiera | nous paierons | vous paierez | ils paieront',
  'envoyer/futur_simple': 'j’enverrai | tu enverras | il enverra | nous enverrons | vous enverrez | ils enverront',
  'vendre/futur_simple': 'je vendrai | tu vendras | il vendra | nous vendrons | vous vendrez | ils vendront',
  'prévoir/futur_simple': 'je prévoirai | tu prévoiras | il prévoira | nous prévoirons | vous prévoirez | ils prévoiront',
  'revoir/futur_simple': 'je reverrai | tu reverras | il reverra | nous reverrons | vous reverrez | ils reverront',
  'venir/conditionnel': 'je viendrais | tu viendrais | il viendrait | nous viendrions | vous viendriez | ils viendraient',
  'falloir/conditionnel': '— | — | il faudrait | — | — | —',
  'être/subjonctif': 'que je sois | que tu sois | qu’il soit | que nous soyons | que vous soyez | qu’ils soient',
  'avoir/subjonctif': 'que j’aie | que tu aies | qu’il ait | que nous ayons | que vous ayez | qu’ils aient',
  'faire/subjonctif': 'que je fasse | que tu fasses | qu’il fasse | que nous fassions | que vous fassiez | qu’ils fassent',
  'venir/subjonctif': 'que je vienne | que tu viennes | qu’il vienne | que nous venions | que vous veniez | qu’ils viennent',
  'prendre/subjonctif': 'que je prenne | que tu prennes | qu’il prenne | que nous prenions | que vous preniez | qu’ils prennent',
  'boire/subjonctif': 'que je boive | que tu boives | qu’il boive | que nous buvions | que vous buviez | qu’ils boivent',
  'devoir/subjonctif': 'que je doive | que tu doives | qu’il doive | que nous devions | que vous deviez | qu’ils doivent',
  'recevoir/subjonctif': 'que je reçoive | que tu reçoives | qu’il reçoive | que nous recevions | que vous receviez | qu’ils reçoivent',
  'voir/subjonctif': 'que je voie | que tu voies | qu’il voie | que nous voyions | que vous voyiez | qu’ils voient',
  'finir/subjonctif': 'que je finisse | que tu finisses | qu’il finisse | que nous finissions | que vous finissiez | qu’ils finissent',
  'acheter/subjonctif': 'que j’achète | que tu achètes | qu’il achète | que nous achetions | que vous achetiez | qu’ils achètent',
  'aller/subjonctif': 'que j’aille | que tu ailles | qu’il aille | que nous allions | que vous alliez | qu’ils aillent',
  'pouvoir/subjonctif': 'que je puisse | que tu puisses | qu’il puisse | que nous puissions | que vous puissiez | qu’ils puissent',
  'savoir/subjonctif': 'que je sache | que tu saches | qu’il sache | que nous sachions | que vous sachiez | qu’ils sachent',
  'vouloir/subjonctif': 'que je veuille | que tu veuilles | qu’il veuille | que nous voulions | que vous vouliez | qu’ils veuillent',
  'mourir/subjonctif': 'que je meure | que tu meures | qu’il meure | que nous mourions | que vous mouriez | qu’ils meurent',
  'parler/imperatif': 'parle ! | parlons ! | parlez !',
  'aller/imperatif': 'va ! | allons ! | allez !',
  'finir/imperatif': 'finis ! | finissons ! | finissez !',
  'être/imperatif': 'sois ! | soyons ! | soyez !',
  'avoir/imperatif': 'aie ! | ayons ! | ayez !',
  'ouvrir/imperatif': 'ouvre ! | ouvrons ! | ouvrez !',
  'se lever/imperatif': 'lève-toi ! | levons-nous ! | levez-vous !',
  'manger/imperatif': 'mange ! | mangeons ! | mangez !',
  'faire/imperatif': 'fais ! | faisons ! | faites !',
  'venir/imperatif': 'viens ! | venons ! | venez !',
  'parler/futur_proche': 'je vais parler | tu vas parler | il va parler | nous allons parler | vous allez parler | ils vont parler',
  'se lever/futur_proche': 'je vais me lever | tu vas te lever | il va se lever | nous allons nous lever | vous allez vous lever | ils vont se lever',
  'arriver/passe_recent': 'je viens d’arriver | tu viens d’arriver | il vient d’arriver | nous venons d’arriver | vous venez d’arriver | ils viennent d’arriver',
  'manger/passe_recent': 'je viens de manger | tu viens de manger | il vient de manger | nous venons de manger | vous venez de manger | ils viennent de manger',
  'faire/plus_que_parfait': 'j’avais fait | tu avais fait | il avait fait | nous avions fait | vous aviez fait | ils avaient fait',
  'partir/plus_que_parfait': 'j’étais parti(e) | tu étais parti(e) | il était parti / partie | nous étions parti(e)s | vous étiez parti(e)(s) | ils étaient partis / parties',
  'finir/futur_anterieur': 'j’aurai fini | tu auras fini | il aura fini | nous aurons fini | vous aurez fini | ils auront fini',
  'pouvoir/conditionnel_passe': 'j’aurais pu | tu aurais pu | il aurait pu | nous aurions pu | vous auriez pu | ils auraient pu',
  'venir/subjonctif_passe': 'que je sois venu(e) | que tu sois venu(e) | qu’il soit venu / venue | que nous soyons venu(e)s | que vous soyez venu(e)(s) | qu’ils soient venus / venues',
  'être/passe_simple': 'je fus | tu fus | il fut | nous fûmes | vous fûtes | ils furent',
  'avoir/passe_simple': 'j’eus | tu eus | il eut | nous eûmes | vous eûtes | ils eurent',
  'parler/passe_simple': 'je parlai | tu parlas | il parla | nous parlâmes | vous parlâtes | ils parlèrent',
  'manger/passe_simple': 'je mangeai | tu mangeas | il mangea | nous mangeâmes | vous mangeâtes | ils mangèrent',
  'venir/passe_simple': 'je vins | tu vins | il vint | nous vînmes | vous vîntes | ils vinrent',
  'naître/passe_simple': 'je naquis | tu naquis | il naquit | nous naquîmes | vous naquîtes | ils naquirent',
  'faire/passe_simple': 'je fis | tu fis | il fit | nous fîmes | vous fîtes | ils firent',
  'prendre/passe_simple': 'je pris | tu pris | il prit | nous prîmes | vous prîtes | ils prirent',
  'finir/passe_simple': 'je finis | tu finis | il finit | nous finîmes | vous finîtes | ils finirent',
  'vendre/passe_simple': 'je vendis | tu vendis | il vendit | nous vendîmes | vous vendîtes | ils vendirent',
  'devenir/passe_compose': 'je suis devenu(e) | tu es devenu(e) | il est devenu / devenue | nous sommes devenu(e)s | vous êtes devenu(e)(s) | ils sont devenus / devenues',
  'comprendre/passe_compose': 'j’ai compris | tu as compris | il a compris | nous avons compris | vous avez compris | ils ont compris',
  'construire/present': 'je construis | tu construis | il construit | nous construisons | vous construisez | ils construisent',
  'éteindre/present': 'j’éteins | tu éteins | il éteint | nous éteignons | vous éteignez | ils éteignent',
  'découvrir/passe_compose': 'j’ai découvert | tu as découvert | il a découvert | nous avons découvert | vous avez découvert | ils ont découvert',
  'accueillir/futur_simple': 'j’accueillerai | tu accueilleras | il accueillera | nous accueillerons | vous accueillerez | ils accueilleront',
  'apercevoir/present': 'j’aperçois | tu aperçois | il aperçoit | nous apercevons | vous apercevez | ils aperçoivent',
  'prédire/present': 'je prédis | tu prédis | il prédit | nous prédisons | vous prédisez | ils prédisent',
  'satisfaire/present': 'je satisfais | tu satisfais | il satisfait | nous satisfaisons | vous satisfaites | ils satisfont',
  'se souvenir/passe_compose': 'je me suis souvenu(e) | tu t’es souvenu(e) | il s’est souvenu / souvenue | nous nous sommes souvenu(e)s | vous vous êtes souvenu(e)(s) | ils se sont souvenus / souvenues',
  'naître/passe_compose': 'je suis né(e) | tu es né(e) | il est né / née | nous sommes né(e)s | vous êtes né(e)(s) | ils sont nés / nées',
  'mourir/passe_compose': 'je suis mort(e) | tu es mort(e) | il est mort / morte | nous sommes mort(e)s | vous êtes mort(e)(s) | ils sont morts / mortes',
  'asseoir/futur_simple': 'j’assiérai | tu assiéras | il assiéra | nous assiérons | vous assiérez | ils assiéront',
  'habiter/present': 'j’habite | tu habites | il habite | nous habitons | vous habitez | ils habitent',
  'hurler/present': 'je hurle | tu hurles | il hurle | nous hurlons | vous hurlez | ils hurlent',
  'conclure/present': 'je conclus | tu conclus | il conclut | nous concluons | vous concluez | ils concluent',
  'célébrer/present': 'je célèbre | tu célèbres | il célèbre | nous célébrons | vous célébrez | ils célèbrent',
  'emmener/present': 'j’emmène | tu emmènes | il emmène | nous emmenons | vous emmenez | ils emmènent',
  'tester/present': 'je teste | tu testes | il teste | nous testons | vous testez | ils testent',
  'créer/present': 'je crée | tu crées | il crée | nous créons | vous créez | ils créent',
  'jeter/futur_simple': 'je jetterai | tu jetteras | il jettera | nous jetterons | vous jetterez | ils jetteront',
  'lever/futur_simple': 'je lèverai | tu lèveras | il lèvera | nous lèverons | vous lèverez | ils lèveront',
  'nettoyer/conditionnel': 'je nettoierais | tu nettoierais | il nettoierait | nous nettoierions | vous nettoieriez | ils nettoieraient',
  'courir/futur_simple': 'je courrai | tu courras | il courra | nous courrons | vous courrez | ils courront',
  'cueillir/present': 'je cueille | tu cueilles | il cueille | nous cueillons | vous cueillez | ils cueillent',
  'croire/present': 'je crois | tu crois | il croit | nous croyons | vous croyez | ils croient',
  'résoudre/passe_compose': 'j’ai résolu | tu as résolu | il a résolu | nous avons résolu | vous avez résolu | ils ont résolu',
  'vivre/passe_compose': 'j’ai vécu | tu as vécu | il a vécu | nous avons vécu | vous avez vécu | ils ont vécu',
  'pleuvoir/passe_compose': '— | — | il a plu | — | — | —',
  'sortir/present': 'je sors | tu sors | il sort | nous sortons | vous sortez | ils sortent',
  'réussir/present': 'je réussis | tu réussis | il réussit | nous réussissons | vous réussissez | ils réussissent',
};
Object.entries(T).forEach(([k, exp]) => { const [v, t] = k.split('/'); eq(row(v, t), exp, k); });
// negatives
eq(row('parler', 'present', { negative: true }), 'je ne parle pas | tu ne parles pas | il ne parle pas | nous ne parlons pas | vous ne parlez pas | ils ne parlent pas', 'neg present');
eq(row('aimer', 'present', { negative: true }).split(' | ')[0], 'je n’aime pas', 'neg elision');
eq(row('aller', 'passe_compose', { negative: true }).split(' | ')[0], 'je ne suis pas allé(e)', 'neg pc etre');
eq(row('avoir', 'passe_compose', { negative: true }).split(' | ')[0], 'je n’ai pas eu', 'neg pc avoir');
eq(row('se lever', 'present', { negative: true }).split(' | ')[0], 'je ne me lève pas', 'neg refl');
eq(row('s\'habiller', 'passe_compose', { negative: true }).split(' | ')[0], 'je ne me suis pas habillé(e)', 'neg refl pc');
eq(row('se lever', 'futur_proche', { negative: true }).split(' | ')[0], 'je ne vais pas me lever', 'neg fp');
eq(row('se lever', 'imperatif', { negative: true }), 'ne te lève pas ! | ne nous levons pas ! | ne vous levez pas !', 'neg imp refl');
eq(row('arriver', 'passe_recent', { negative: true }).split(' | ')[0], 'je ne viens pas d’arriver', 'neg passe recent');
// numbers
const N = { 0: 'zéro', 1: 'un', 16: 'seize', 17: 'dix-sept', 21: 'vingt et un', 22: 'vingt-deux', 31: 'trente et un', 61: 'soixante et un', 70: 'soixante-dix', 71: 'soixante et onze', 72: 'soixante-douze', 77: 'soixante-dix-sept', 80: 'quatre-vingts', 81: 'quatre-vingt-un', 88: 'quatre-vingt-huit', 90: 'quatre-vingt-dix', 91: 'quatre-vingt-onze', 99: 'quatre-vingt-dix-neuf', 100: 'cent', 101: 'cent un', 180: 'cent quatre-vingts', 200: 'deux cents', 201: 'deux cent un', 280: 'deux cent quatre-vingts', 1000: 'mille', 1001: 'mille un', 1999: 'mille neuf cent quatre-vingt-dix-neuf', 2000: 'deux mille', 2026: 'deux mille vingt-six', 80000: 'quatre-vingt mille', 200000: 'deux cent mille', 1000000: 'un million', 2500000: 'deux millions cinq cent mille', 1000000000: 'un milliard' };
Object.entries(N).forEach(([k, v]) => eq(F.number(+k), v, 'number ' + k));
eq(F.number(71, { variant: 'be' }), 'septante et un', 'be 71'); eq(F.number(80, { variant: 'be' }), 'quatre-vingts', 'be 80'); eq(F.number(92, { variant: 'be' }), 'nonante-deux', 'be 92'); eq(F.number(80, { variant: 'ch' }), 'huitante', 'ch 80');
eq(F.number(21, { reform: true }), 'vingt-et-un', 'reform 21'); eq(F.number(1234, { reform: true }), 'mille-deux-cent-trente-quatre', 'reform 1234');
eq(F.ordinal(1), 'premier', 'ord1'); eq(F.ordinal(1, true), 'première', 'ord1f'); eq(F.ordinal(2), 'deuxième', 'ord2'); eq(F.ordinal(4), 'quatrième', 'ord4'); eq(F.ordinal(5), 'cinquième', 'ord5'); eq(F.ordinal(9), 'neuvième', 'ord9'); eq(F.ordinal(21), 'vingt et unième', 'ord21'); eq(F.ordinal(80), 'quatre-vingtième', 'ord80'); eq(F.ordinal(100), 'centième', 'ord100'); eq(F.ordinal(1000), 'millième', 'ord1000');
// articles
const A = (n, g, p, k, pr, neg) => F.article(n, g, p, k, pr, neg).text;
eq(A('ami', 'm', false, 'def'), 'l’ami', 'l ami'); eq(A('héros', 'm', false, 'def'), 'le héros', 'h aspire'); eq(A('hôtel', 'm', false, 'def'), 'l’hôtel', 'h muet');
eq(A('cinéma', 'm', false, 'def', 'à'), 'au cinéma', 'au'); eq(A('gare', 'f', false, 'def', 'à'), 'à la gare', 'a la'); eq(A('enfants', 'm', true, 'def', 'à'), 'aux enfants', 'aux'); eq(A('école', 'f', false, 'def', 'à'), 'à l’école', 'a l');
eq(A('pain', 'm', false, 'part'), 'du pain', 'du'); eq(A('eau', 'f', false, 'part'), 'de l’eau', 'de l'); eq(A('café', 'm', false, 'part', '', true), 'de café', 'pas de'); eq(A('amis', 'm', true, 'indef', '', true), 'd’amis', 'pas d');
eq(A('homme', 'm', false, 'dem'), 'cet homme', 'cet'); eq(A('amie', 'f', false, 'poss1'), 'mon amie', 'mon amie'); eq(A('parc', 'm', false, 'def', 'de'), 'du parc', 'du parc'); eq(A('yaourt', 'm', false, 'def'), 'le yaourt', 'le yaourt');
// adjectives
const G = (a) => { const r = F.agree(a); return [r.ms, r.fs, r.mp, r.fp].join(','); };
eq(G('grand'), 'grand,grande,grands,grandes', 'grand'); eq(G('heureux'), 'heureux,heureuse,heureux,heureuses', 'heureux'); eq(G('sportif'), 'sportif,sportive,sportifs,sportives', 'sportif');
eq(G('canadien'), 'canadien,canadienne,canadiens,canadiennes', 'canadien'); eq(G('cher'), 'cher,chère,chers,chères', 'cher'); eq(G('international'), 'international,internationale,internationaux,internationales', 'intl');
eq(G('final'), 'final,finale,finals,finales', 'final'); eq(G('beau'), 'beau,belle,beaux,belles', 'beau'); eq(G('jeune'), 'jeune,jeune,jeunes,jeunes', 'jeune'); eq(G('naturel'), 'naturel,naturelle,naturels,naturelles', 'naturel');
eq(G('fatigué'), 'fatigué,fatiguée,fatigués,fatiguées', 'fatigue'); eq(G('travailleur'), 'travailleur,travailleuse,travailleurs,travailleuses', 'travailleur'); eq(G('européen'), 'européen,européenne,européens,européennes', 'europeen'); eq(G('violet'), 'violet,violette,violets,violettes', 'violet');
eq(G('gris'), 'gris,grise,gris,grises', 'gris'); eq(G('nouveau'), 'nouveau,nouvelle,nouveaux,nouvelles', 'nouveau'); eq(G('bon'), 'bon,bonne,bons,bonnes', 'bon'); eq(G('actif'), 'actif,active,actifs,actives', 'actif');
// checker
eq(F.check('Je suis étudiant.', ['je suis étudiant']), 'right', 'check punct'); eq(F.check('je suis etudiant', ['je suis étudiant']), 'almost', 'check accent');
eq(F.check('j\'aime', ['j’aime']), 'right', 'check apostrophe'); eq(F.check('il connait', ['il connaît']), 'right', 'check reform'); eq(F.check('soeur', ['sœur']), 'right', 'check oe');
eq(F.check('est ce que', ['est-ce que']), 'almost', 'check hyphen'); eq(F.check('nous parlon', ['nous parlons']), 'almost', 'check typo'); eq(F.check('du', ['dû']), 'almost', 'check du'); eq(F.check('tu parles', ['je parle']), 'wrong', 'check wrong');
console.log(`${n - fail}/${n} passed`); process.exit(fail ? 1 : 0);
