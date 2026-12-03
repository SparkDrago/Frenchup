/* Stage 6 — B2 · Confident (L’atelier B2: intro + units 1–8) */
window.COURSE = window.COURSE || { stages: [] };

window.COURSE.stages.push({
  n: 6, title: 'Confident', fr: 'À l’aise', level: 'B2',
  blurb: 'NCLC 7 territory: nuance and argument. The subjunctive past, participles and the gérondif, complex agreement, future perfect, opinion verbs and mood, restriction, conditional past and reproach, concession and condition, and the linking words that structure a strong text.',
  lessons: [
    {
      id: 'tense-review', title: 'Tense review and the language of opinion', fr: 'Révision des temps', minutes: 40, book: 'L’atelier B2 · On agit, on coopère, on apprend',
      goals: ['Check that every tense is solid', 'Vary verbs of opinion', 'Cooperate in a discussion'],
      blocks: [
        { t: 'h', text: 'Self-check: all the tenses' },
        { t: 'p', html: 'B2 isn’t about new tenses: it’s about using all of them accurately and choosing the right one. Use the verb machine to check any form you’re unsure of.' },
        { t: 'table', cols: ['Tense', 'Example', 'Check yourself'], kg: [1], rows: [['présent', 'Je m’adapte vite.', 'Irregulars: je dois, ils peuvent, ils prennent'], ['passé composé', 'Je me suis inscrit hier.', 'être verbs, agreement'], ['imparfait', 'Je travaillais de nuit.', 'nous-stem + -ais'], ['plus-que-parfait', 'J’avais déjà postulé.', 'avoir/être (imparfait)'], ['futur simple', 'Je m’installerai à Laval.', 'irregular stems: ser-, aur-, ir-, fer-…'], ['futur antérieur', 'J’aurai fini avant juin.', 'lesson 6.5'], ['conditionnel', 'Je voudrais changer de poste.', 'future stem + -ais'], ['conditionnel passé', 'J’aurais dû accepter.', 'lesson 6.8'], ['subjonctif', 'Il faut que je fasse une demande.', 'ils-stem + -e; irregulars'], ['subjonctif passé', 'Je suis ravi que tu sois venu.', 'lesson 6.2']] },
        { t: 'widget', name: 'conj', verbs: 'devoir,faire,venir,s’inscrire', tense: 'passe_compose' },
        { t: 'h', text: 'Verbs of opinion: beyond “je pense que”' },
        { t: 'table', cols: ['Neutral', 'Stronger', 'More cautious'], kg: [0, 1, 2], rows: [['je pense que, je crois que', 'je suis convaincu(e) que', 'il me semble que'], ['je trouve que', 'je suis persuadé(e) que', 'j’ai l’impression que'], ['à mon avis, selon moi', 'il est évident que', 'je dirais que'], ['d’après moi', 'sans aucun doute', 'je ne suis pas certain(e) que + subj.']] },
        { t: 'h', text: 'Working together in a discussion' },
        { t: 'vocab', items: [['Si je comprends bien, tu veux dire que…', 'If I understand correctly, you mean that…'], ['Autrement dit…', 'In other words…'], ['Je rebondis sur ce que tu as dit…', 'Picking up on what you said…'], ['Je partage ton avis.', 'I share your opinion.'], ['Je vois les choses autrement.', 'I see things differently.'], ['C’est un bon point, mais…', 'That’s a good point, but…'], ['Pour résumer…', 'To sum up…'], ['On pourrait trouver un compromis.', 'We could find a compromise.']] },
        { t: 'tip', title: 'Synonyms make the difference', html: 'At NCLC 7, examiners look for <b>range</b>. Instead of repeating [[important]], try [[essentiel]], [[primordial]], [[crucial]]; instead of [[problème]]: [[difficulté]], [[enjeu]], [[défi]]; instead of [[dire]]: [[affirmer]], [[souligner]], [[préciser]], [[rappeler]].' }
      ],
      quiz: [
        { t: 'mc', q: '[[Hier, je ___ (s’inscrire) à un cours.]]', o: ['[[me suis inscrit]]', '[[m’ai inscrit]]', '[[m’inscrivais]] (single event)', '[[me suis inscris]]'], why: 'Pronominal → être; participle inscrit.' },
        { t: 'mc', q: '[[Quand j’habitais à Lyon, je ___ (prendre) le tram.]]', o: ['[[prenais]]', '[[ai pris]]', '[[prendrais]]', '[[avais pris]]'], why: 'Past habit: imparfait.' },
        { t: 'mc', q: 'Which expresses the strongest conviction?', o: ['[[Je suis persuadé que…]]', '[[Il me semble que…]]', '[[J’ai l’impression que…]]', '[[Je dirais que…]]'], why: 'persuadé = convinced.' },
        { t: 'mc', q: '[[Il me semble que]] is followed by…', o: ['the indicative', 'the subjunctive', 'an infinitive', 'the conditional only'], why: 'Il me semble que c’est vrai (indicative). Il semble que + subj. is also used.' },
        { t: 'mc', q: '[[Autrement dit]] means…', o: ['In other words', 'Otherwise', 'Said differently by someone else', 'On the other hand'], why: 'Used to rephrase.' },
        { t: 'mc', q: 'A more formal synonym of [[dire]] in writing:', o: ['[[affirmer]]', '[[causer]]', '[[jaser]]', '[[parler]]'], why: 'affirmer, souligner, préciser…' },
        { t: 'mc', q: '[[Je ne suis pas certain qu’il ___ (avoir) raison.]]', o: ['[[ait]]', '[[a]]', '[[aura]]', '[[avait]]'], why: 'Negated certainty → subjunctive.' },
        { t: 'type', q: 'Futur simple: “je (être) prêt”', a: ['je serai prêt', 'je serai prête', 'serai'], why: 'Stem ser-.' },
        { t: 'order', q: 'Put in order: “If I understand correctly, you mean that…”', a: 'Si je comprends bien, tu veux dire que…', fixed: true }
      ]
    },
    {
      id: 'subjonctif-b2', title: 'Subjunctive present and past · reference chains', fr: 'Le subjonctif passé', minutes: 45, book: 'L’atelier B2 · Unit 1',
      goals: ['Form and use the subjunctive past', 'Use the subjunctive after conjunctions and superlatives', 'Avoid repetition with pronouns and synonyms (reprise)'],
      blocks: [
        { t: 'h', text: 'The subjunctive past' },
        { t: 'p', html: '<b>avoir / être in the subjunctive</b> + past participle. Use it when the action in the subjunctive clause happened <b>before</b> the main verb.' },
        { t: 'compare', en: 'I’m glad you came.', fr: 'Je suis content que tu sois venu.', note: 'Present subjunctive = same time or later: [[Je suis content que tu viennes]] (that you’re coming). Past subjunctive = before: [[que tu sois venu]].' },
        { t: 'widget', name: 'conj', verbs: 'venir,finir,comprendre,partir', tense: 'subjonctif_passe' },
        { t: 'ex', items: [['Je regrette que tu n’aies pas pu venir.', 'I’m sorry you couldn’t come.'], ['Bien qu’il ait étudié, il a échoué.', 'Although he studied, he failed.'], ['Il faut que vous ayez terminé avant vendredi.', 'You must have finished before Friday.'], ['C’est le meilleur livre que j’aie jamais lu.', 'It’s the best book I have ever read.']] },
        { t: 'h', text: 'More subjunctive triggers' },
        { t: 'table', cols: ['Category', 'Triggers'], kg: [1], rows: [['conjunctions', 'avant que, jusqu’à ce que, pour que, afin que, bien que, quoique, à condition que, pourvu que, à moins que, sans que, de peur que'], ['superlatives & “only”', 'le seul … qui, le premier … que, le meilleur … que, il n’y a personne qui'], ['searching for something that may not exist', 'Je cherche un logement qui soit près du métro.'], ['“whatever / wherever”', 'qui que ce soit, quoi que tu fasses, où que tu ailles']], caption: 'après que normally takes the indicative (après qu’il est parti), even if you hear the subjunctive in speech.' },
        { t: 'h', text: 'Reference chains: avoiding repetition' },
        { t: 'p', html: 'Good B2 texts refer back to people and ideas without repeating the same noun. This is called <b>la reprise</b>.' },
        { t: 'table', cols: ['Technique', 'Example'], rows: [['pronoun', 'La ministre a parlé. <b>Elle</b> a annoncé…'], ['synonym', 'Le Canada … <b>ce pays</b> …'], ['more general word', 'Les tulipes … <b>ces fleurs</b> …'], ['description', 'Montréal … <b>la métropole québécoise</b> …'], ['nominalisation', 'Le gouvernement a réduit les délais. <b>Cette réduction</b> …'], ['demonstrative + summary noun', '<b>Cette décision / ce phénomène / cette situation</b> …']] },
        { t: 'h', text: 'Kindness and protecting others' },
        { t: 'vocab', items: [['bienveillant(e)', 'kind, caring'], ['la bienveillance', 'kindness, goodwill'], ['l’entraide (f)', 'mutual help'], ['la vie privée', 'privacy'], ['respecter l’intimité', 'to respect privacy'], ['protéger', 'to protect'], ['un lanceur d’alerte', 'a whistleblower'], ['l’empathie (f)', 'empathy'], ['un village natal', 'home village'], ['douter', 'to doubt']] }
      ],
      quiz: [
        { t: 'mc', q: '[[Je suis ravi que vous ___ (venir) hier.]]', o: ['[[soyez venus]]', '[[êtes venus]]', '[[veniez]]', '[[ayez venu]]'], why: 'Earlier action → subjonctif passé with être.' },
        { t: 'mc', q: '[[Bien qu’elle ___ (finir) tôt, elle est restée.]]', o: ['[[ait fini]]', '[[a fini]]', '[[soit finie]]', '[[avait fini]]'], why: 'bien que + subjonctif passé.' },
        { t: 'mc', q: '[[Attends ici jusqu’à ce que je ___ (revenir).]]', o: ['[[revienne]]', '[[reviens]]', '[[reviendrai]]', '[[suis revenu]]'], why: 'jusqu’à ce que + subjunctive.' },
        { t: 'mc', q: '[[C’est la seule personne qui ___ (pouvoir) m’aider.]]', o: ['[[puisse]]', '[[peut]]', '[[pourra]]', '[[pouvait]]'], why: 'le seul … qui → subjunctive (the indicative is possible for a plain fact, but the subjunctive is the expected B2 form).' },
        { t: 'mc', q: '[[Après qu’il ___ (partir), nous avons dîné.]] (standard)', o: ['[[est parti]]', '[[soit parti]]', '[[parte]]', '[[partirait]]'], why: 'après que + indicative (standard rule).' },
        { t: 'mc', q: '[[Je cherche un appartement qui ___ (être) calme.]]', o: ['[[soit]]', '[[est]]', '[[sera]]', '[[être]]'], why: 'Searching for something that may not exist → subjunctive.' },
        { t: 'mc', q: 'Which is the best “reprise” for “le télétravail” in the next sentence?', o: ['[[Cette nouvelle façon de travailler]]', '[[Le télétravail]] again', '[[Il]] when two masculine nouns came before', '[[Ça]] in a formal text'], why: 'A descriptive phrase avoids repetition and ambiguity.' },
        { t: 'mc', q: '[[C’est le meilleur film que j’___ jamais ___.]] (voir)', o: ['[[aie … vu]]', '[[ai … vu]] only', '[[avais … vu]]', '[[aurai … vu]]'], why: 'Superlative + que → subjunctive (j’ai vu is common in speech).' },
        { t: 'type', q: 'Subjonctif passé: “que nous (finir)” → que nous …', a: ['ayons fini'], why: 'avoir (subj.) + fini.' },
        { t: 'order', q: 'Put in order: “I’m sorry you couldn’t come.”', a: 'Je regrette que tu n’aies pas pu venir.' }
      ]
    },
    {
      id: 'participle-gerund', title: 'Participle, gérondif, verbal adjective · mise en relief', fr: 'Participe, gérondif, adjectif verbal', minutes: 40, book: 'L’atelier B2 · Unit 2',
      goals: ['Tell the three -ant forms apart, including spelling differences', 'Emphasise with dislocation and c’est … que', 'Talk about travel and urban art'],
      blocks: [
        { t: 'h', text: 'Three forms, three jobs' },
        { t: 'table', cols: ['Form', 'Agrees?', 'Example'], kg: [2], rows: [['participe présent (verb)', 'no', 'Les voyageurs désirant visiter le musée doivent réserver.'], ['gérondif (en + -ant)', 'no', 'Elle a découvert la ville en marchant.'], ['adjectif verbal (adjective)', 'yes', 'Ce sont des expériences fatigantes mais enrichissantes.']] },
        { t: 'warn', title: 'Spelling traps', html: 'Some verbal adjectives are spelled differently from the participle. Participle (action): [[fatiguant]], [[convainquant]], [[provoquant]], [[différant]], [[précédant]], [[négligeant]]. Adjective: [[fatigant]], [[convaincant]], [[provocant]], [[différent]], [[précédent]], [[négligent]]. Example: [[Un travail fatigant]] / [[En fatiguant ses employés, il a perdu sa meilleure équipe.]]' },
        { t: 'h', text: 'Mise en relief' },
        { t: 'p', html: 'Spoken and written French move important elements to the front or the end, and repeat them with a pronoun (<b>dislocation</b>).' },
        { t: 'table', cols: ['Structure', 'Example'], kg: [1], rows: [['c’est … qui / que', 'C’est cette ville qui m’a le plus marqué.'], ['ce qui / ce que …, c’est …', 'Ce que j’ai adoré, c’est l’art urbain.'], ['dislocation at the start', 'Le street art, je le trouve fascinant.'], ['dislocation at the end', 'Je le trouve fascinant, le street art.'], ['voilà / voici … que', 'Voilà trois ans que je voyage.']] },
        { t: 'h', text: 'Travel and urban art' },
        { t: 'vocab', items: [['voyager sans culpabiliser', 'to travel without guilt'], ['le tourisme de masse', 'mass tourism'], ['l’écotourisme (m)', 'ecotourism'], ['une destination', 'a destination'], ['dépaysant(e)', 'that takes you out of your comfort zone, exotic'], ['le dépaysement', 'the feeling of being somewhere completely different'], ['l’art urbain (m)', 'street art'], ['une fresque / une murale', 'a mural', 'Québec: une murale'], ['un graffiti', 'graffiti'], ['admirer', 'to admire']] },
        { t: 'tip', title: 'In Canada', html: 'Montréal’s MURAL festival fills Saint-Laurent Boulevard with giant murals every June. In Québec French, a mural is [[une murale]]; in France [[une fresque]] or [[une peinture murale]].' }
      ],
      quiz: [
        { t: 'mc', q: 'Une journée ___ (tiring).', o: ['[[fatigante]]', '[[fatiguante]]', '[[fatigant]]', '[[en fatiguant]]'], why: 'Verbal adjective: fatigant, agrees: fatigante.' },
        { t: 'mc', q: 'Un argument ___ (convincing).', o: ['[[convaincant]]', '[[convainquant]]', '[[convaincu]]', '[[convaincante]]'], why: 'Adjective spelling: -cant.' },
        { t: 'mc', q: 'Les personnes ___ (souhaiter) participer doivent s’inscrire.', o: ['[[souhaitant]]', '[[souhaitantes]]', '[[en souhaitant]]', '[[souhaitants]]'], why: 'Present participle: no agreement.' },
        { t: 'mc', q: '[[Il a appris l’anglais ___ (voyager).]]', o: ['[[en voyageant]]', '[[voyageant]]', '[[en voyagant]]', '[[par voyager]]'], why: 'Means: gérondif; keep the e (voyageant).' },
        { t: 'mc', q: 'Which sentence uses dislocation?', o: ['[[Le hockey, je l’adore.]]', '[[J’adore le hockey.]]', '[[Le hockey est adoré.]]', '[[J’adore beaucoup le hockey.]]'], why: 'The noun is moved out and repeated with a pronoun.' },
        { t: 'mc', q: '___ j’ai préféré, c’est le Vieux-Québec.', o: ['[[Ce que]]', '[[Ce qui]]', '[[Qu’est-ce que]]', '[[Que]]'], why: 'Object of préférer: ce que.' },
        { t: 'mc', q: '[[le dépaysement]] means…', o: ['the pleasant disorientation of being somewhere very different', 'moving house', 'leaving your country forever', 'homesickness'], why: 'Positive: a change of scenery.' },
        { t: 'mc', q: 'Spelling: [[un mot ___]] (preceding)', o: ['[[précédent]]', '[[précédant]]', '[[précédente]]', '[[précédenté]]'], why: 'Adjective: précédent (participle: précédant).' },
        { t: 'type', q: 'Adjective “different” (masculine):', a: ['différent'], why: 'Participle: différant.' },
        { t: 'order', q: 'Put in order: “What I loved was the street art.”', a: 'Ce que j’ai adoré, c’est l’art urbain.', fixed: true }
      ]
    },
    {
      id: 'past-agreement', title: 'Past tenses and difficult agreements · en, y, le', fr: 'Les accords difficiles', minutes: 45, book: 'L’atelier B2 · Unit 3',
      goals: ['Apply agreement with pronominal verbs', 'Handle en, y and the neutral le', 'Talk about work, ambition and justice'],
      blocks: [
        { t: 'h', text: 'Agreement with pronominal verbs' },
        { t: 'p', html: 'Pronominal verbs take être, but the participle agrees with the reflexive pronoun <b>only if it is a direct object</b>.' },
        { t: 'table', cols: ['Case', 'Example', 'Why'], kg: [1], rows: [['reflexive pronoun = direct object', 'Elle s’est lavée.', 'she washed herself (laver quelqu’un)'], ['body part after the verb', 'Elle s’est lavé les mains.', 'the direct object is les mains, after the verb'], ['pronoun = indirect object', 'Ils se sont parlé.', 'parler à quelqu’un: se is indirect'], ['', 'Elles se sont téléphoné / écrit / souri.', 'téléphoner à, écrire à, sourire à'], ['always-pronominal verbs', 'Elle s’est souvenue. Ils se sont enfuis.', 'agree with the subject']] },
        { t: 'eli5', html: 'Replace se with “herself / each other” and ask: did she do it <i>to</i> herself directly, or <i>to</i> something else / to someone indirectly? [[Elle s’est coupée]] (she cut herself → agrees). [[Elle s’est coupé le doigt]] (she cut the finger → no agreement).' },
        { t: 'h', text: 'No agreement with en' },
        { t: 'p', html: '[[Des pommes ? J’en ai mangé trois.]] — no agreement with en. Compare [[Les pommes ? Je les ai mangées.]]' },
        { t: 'h', text: 'The neutral le' },
        { t: 'p', html: '[[le]] can replace a whole idea, an adjective or a clause. It never agrees.' },
        { t: 'ex', items: [['Tu savais qu’il démissionnait ? — Oui, je le savais.', 'Did you know he was resigning? — Yes, I knew (it).'], ['Elle est ambitieuse ? — Oui, elle l’est.', 'Is she ambitious? — Yes, she is.'], ['Comme je vous l’ai dit…', 'As I told you…'], ['Je le crois. / Je l’espère.', 'I believe so. / I hope so.']] },
        { t: 'h', text: 'Y and en with things and ideas' },
        { t: 'table', cols: ['Verb', 'With y / en', 'Example'], kg: [2], rows: [['tenir à (care about)', 'y', 'Ce projet, j’y tiens beaucoup.'], ['s’attendre à (expect)', 'y', 'Je ne m’y attendais pas !'], ['renoncer à (give up)', 'y', 'Il voulait partir, mais il y a renoncé.'], ['se servir de (use)', 'en', 'Cet outil ? Je m’en sers tous les jours.'], ['se passer de (do without)', 'en', 'Le café ? Je ne peux pas m’en passer.'], ['être fier de', 'en', 'Ton diplôme, tu peux en être fier !']] },
        { t: 'h', text: 'Work, ambition and justice' },
        { t: 'vocab', items: [['l’ambition (f)', 'ambition'], ['se reconvertir', 'to retrain, change career'], ['une reconversion', 'a career change'], ['l’artisanat (m)', 'craftsmanship, crafts'], ['un métier manuel', 'a manual trade'], ['travailler dur', 'to work hard'], ['l’épanouissement (m)', 'fulfilment'], ['la justice', 'justice'], ['un avocat / une avocate', 'a lawyer'], ['un procès', 'a trial'], ['un tribunal', 'a court'], ['porter plainte', 'to file a complaint']] }
      ],
      quiz: [
        { t: 'mc', q: '[[Elle s’est ___ (réveiller) tôt.]]', o: ['[[réveillée]]', '[[réveillé]]', '[[réveillés]]', '[[réveiller]]'], why: 'Reflexive se = direct object → agreement.' },
        { t: 'mc', q: '[[Elle s’est ___ (brosser) les dents.]]', o: ['[[brossé]]', '[[brossée]]', '[[brossées]]', '[[brossés]]'], why: 'The direct object (les dents) comes after: no agreement.' },
        { t: 'mc', q: '[[Ils se sont ___ (téléphoner).]]', o: ['[[téléphoné]]', '[[téléphonés]]', '[[téléphonées]]', '[[téléphoner]]'], why: 'téléphoner à: se is indirect → no agreement.' },
        { t: 'mc', q: '[[Elles se sont ___ (rencontrer) à Ottawa.]]', o: ['[[rencontrées]]', '[[rencontré]]', '[[rencontrés]]', '[[rencontrée]]'], why: 'rencontrer quelqu’un: direct → agreement.' },
        { t: 'mc', q: '[[Des photos ? J’en ai ___ (prendre) beaucoup.]]', o: ['[[pris]]', '[[prises]]', '[[prise]]', '[[prit]]'], why: 'No agreement with en.' },
        { t: 'mc', q: 'Tu es fatigué ? — Oui, je ___ suis.', o: ['[[le]]', '[[la]]', '[[en]]', '[[y]]'], why: 'Neutral le replaces the adjective.' },
        { t: 'mc', q: 'Ce poste, j’___ tiens beaucoup.', o: ['[[y]]', '[[en]]', '[[le]]', '[[lui]]'], why: 'tenir à + thing → y.' },
        { t: 'mc', q: 'Mon téléphone ? Je ne peux pas m’___ passer.', o: ['[[en]]', '[[y]]', '[[le]]', '[[lui]]'], why: 'se passer de → en.' },
        { t: 'type', q: 'Agreement: “Ils se sont (écrire) pendant des années.” → Ils se sont …', a: ['écrit'], why: 'écrire à: se indirect → no agreement.' },
        { t: 'order', q: 'Put in order: “I wasn’t expecting it!”', a: 'Je ne m’y attendais pas !' }
      ]
    },
    {
      id: 'future-cause', title: 'The future perfect · cause and consequence (B2)', fr: 'Le futur antérieur', minutes: 40, book: 'L’atelier B2 · Unit 4',
      goals: ['Form and use the futur antérieur', 'Express cause and consequence with nouns and formal links', 'Talk about ecology and health'],
      blocks: [
        { t: 'h', text: 'The futur antérieur: “will have done”' },
        { t: 'p', html: '<b>avoir / être in the futur simple</b> + past participle. It describes an action that will be finished <b>before</b> another future moment.' },
        { t: 'ex', items: [['Quand tu arriveras, j’aurai fini.', 'When you arrive, I’ll have finished.'], ['Dès que j’aurai reçu ma résidence permanente, je chercherai une maison.', 'As soon as I have received my PR, I’ll look for a house.', 'English uses the present perfect here; French needs the future perfect'], ['D’ici 2030, la ville aura planté un million d’arbres.', 'By 2030, the city will have planted a million trees.'], ['Il n’est pas là ? Il aura oublié.', 'He’s not here? He must have forgotten.', 'supposition about the past']] },
        { t: 'widget', name: 'conj', verbs: 'finir,recevoir,partir,se décider', tense: 'futur_anterieur' },
        { t: 'warn', title: 'After quand, dès que, lorsque, une fois que', html: 'When the second action follows the first in the future, use the futur antérieur for the first one: [[Une fois que vous aurez rempli le formulaire, vous l’enverrez.]]' },
        { t: 'h', text: 'Cause and consequence at B2' },
        { t: 'table', cols: ['Cause', 'Consequence'], kg: [0, 1], rows: [['du fait de / en raison de + noun', 'entraîner / provoquer / engendrer + noun'], ['étant donné que / dans la mesure où + indicative', 'si bien que / de sorte que + indicative'], ['non que / non pas que + subjunctive (rejected cause)', 'par conséquent / en conséquence'], ['sous l’effet de, à la suite de', 'au point que / à tel point que']] },
        { t: 'ex', items: [['À la suite des inondations, plusieurs routes ont été fermées.', 'Following the floods, several roads were closed.'], ['La pollution de l’air entraîne des maladies respiratoires.', 'Air pollution causes respiratory diseases.'], ['Il a tellement plu que la rivière a débordé, si bien que le village a été évacué.', 'It rained so much that the river overflowed, so the village was evacuated.'], ['Je refuse, non que l’idée soit mauvaise, mais parce que je manque de temps.', 'I refuse, not because the idea is bad, but because I lack time.']] },
        { t: 'h', text: 'Ecology and health' },
        { t: 'vocab', items: [['le réchauffement climatique', 'global warming'], ['les gaz à effet de serre (m)', 'greenhouse gases'], ['la transition énergétique', 'the energy transition'], ['une énergie renouvelable', 'a renewable energy'], ['la biodiversité', 'biodiversity'], ['se mettre au vert', 'to take a break in the countryside'], ['désencombrer / faire le vide', 'to declutter'], ['le système de santé', 'the health care system'], ['la prévention', 'prevention'], ['un soignant / une soignante', 'a caregiver, health worker'], ['les délais d’attente (m)', 'waiting times'], ['une greffe', 'a transplant']] }
      ],
      quiz: [
        { t: 'mc', q: '[[Quand tu reviendras, j’___ (finir).]]', o: ['[[aurai fini]]', '[[ai fini]]', '[[finirai]]', '[[aurais fini]]'], why: 'Finished before another future moment: futur antérieur.' },
        { t: 'mc', q: '[[Dès qu’elle ___ (arriver), nous partirons.]]', o: ['[[sera arrivée]]', '[[arrive]]', '[[est arrivée]]', '[[arriverait]]'], why: 'Action completed before the next future action.' },
        { t: 'mc', q: '[[Il est en retard ; il ___ (manquer) son bus.]] (supposition)', o: ['[[aura manqué]]', '[[manquera]]', '[[a manqué]] only', '[[manquait]]'], why: 'Futur antérieur of supposition: he must have missed.' },
        { t: 'mc', q: '[[D’ici juin, nous ___ (déménager).]]', o: ['[[aurons déménagé]]', '[[sommes déménagés]]', '[[déménagions]]', '[[aurions déménagé]]'], why: 'By a future date: futur antérieur.' },
        { t: 'mc', q: '___ la tempête, l’aéroport a fermé.', o: ['[[À la suite de]]', '[[Si bien que]]', '[[De sorte que]]', '[[Non que]]'], why: 'Cause + noun.' },
        { t: 'mc', q: 'Il a beaucoup neigé, ___ les cours ont été annulés.', o: ['[[si bien que]]', '[[étant donné que]]', '[[du fait de]]', '[[non que]]'], why: 'Consequence + indicative.' },
        { t: 'mc', q: '[[Non que]] is followed by…', o: ['the subjunctive', 'the indicative', 'a noun', 'an infinitive'], why: 'A rejected cause: non que + subjunctive.' },
        { t: 'mc', q: '[[La pollution ___ des problèmes de santé.]]', o: ['[[entraîne]]', '[[résulte]]', '[[provient]]', '[[découle]]'], why: 'entraîner + noun = to cause.' },
        { t: 'type', q: 'Futur antérieur: “nous (partir)” → nous …', a: ['serons partis', 'serons parties'], why: 'être (futur) + partis.' },
        { t: 'order', q: 'Put in order: “When you arrive, I will have finished.”', a: 'Quand tu arriveras, j’aurai fini.' }
      ]
    },
    {
      id: 'opinion-verbs', title: 'Opinion verbs and mood · forms of questions', fr: 'Verbes d’opinion et interrogation', minutes: 40, book: 'L’atelier B2 · Unit 5',
      goals: ['Choose indicative or subjunctive after opinion verbs', 'Use all forms of questions, including indirect questions', 'Comment on data and arouse interest'],
      blocks: [
        { t: 'h', text: 'Opinion verbs: the mood test' },
        { t: 'table', cols: ['Indicative', 'Subjunctive'], kg: [0, 1], rows: [['Je pense / crois / trouve que…', 'Je ne pense pas / ne crois pas que…'], ['Je suis sûr(e) / certain(e) que…', 'Je ne suis pas sûr(e) que…'], ['Il est évident / clair / vrai que…', 'Il est possible / douteux que…'], ['J’espère que…', 'Je souhaite que…'], ['Il me semble que…', 'Il semble que… (often)'], ['Pensez-vous qu’il viendra ? (likely)', 'Pensez-vous qu’il vienne ? (doubtful)']] },
        { t: 'eli5', html: 'Indicative = “I put my name on it, it’s real”. Subjunctive = “it’s in someone’s head: wanted, feared, doubted, judged”. Most mistakes at B2 come from [[je ne pense pas que]] + indicative and [[j’espère que]] + subjunctive. Learn those two.' },
        { t: 'h', text: 'All the ways to ask' },
        { t: 'table', cols: ['Form', 'Example', 'Register'], kg: [1], rows: [['intonation', 'Vous venez ?', 'speech'], ['est-ce que', 'Est-ce que vous venez ?', 'neutral'], ['inversion', 'Venez-vous ?', 'formal'], ['complex inversion', 'Le ministre viendra-t-il ?', 'formal, written'], ['question word at the end', 'Vous partez quand ?', 'speech'], ['indirect question', 'Je me demande si vous viendrez.', 'all registers'], ['indirect with what', 'Pouvez-vous me dire ce que vous en pensez ?', 'polite']] },
        { t: 'warn', title: 'Indirect questions: no inversion, no est-ce que', html: 'After [[je me demande]], [[dites-moi]], [[savez-vous]], use normal word order: [[Savez-vous où se trouve la mairie ?]] / [[Savez-vous où la mairie se trouve ?]] — never “où est-ce que la mairie se trouve”. And qu’est-ce que → [[ce que]], qu’est-ce qui → [[ce qui]].' },
        { t: 'h', text: 'Commenting on data (TCF reading & writing)' },
        { t: 'vocab', items: [['selon cette étude / ce sondage', 'according to this study / poll'], ['la majorité / la minorité de', 'the majority / minority of'], ['près de la moitié', 'nearly half'], ['un tiers / un quart', 'a third / a quarter'], ['augmenter de 10 %', 'to increase by 10%'], ['diminuer / baisser', 'to decrease / fall'], ['rester stable', 'to remain stable'], ['on constate que', 'we can see that'], ['il ressort que', 'it emerges that'], ['à l’inverse', 'conversely']] },
        { t: 'ex', items: [['Selon ce sondage, près de deux tiers des Canadiens lisent les nouvelles en ligne.', 'According to this poll, nearly two thirds of Canadians read the news online.'], ['Le nombre de visiteurs a augmenté de 15 % en un an.', 'The number of visitors increased by 15% in a year.'], ['On constate que les jeunes s’intéressent de plus en plus au patrimoine.', 'We can see that young people are more and more interested in heritage.']] },
        { t: 'h', text: 'Art, heritage and politics' },
        { t: 'vocab', items: [['le patrimoine', 'heritage'], ['susciter l’intérêt', 'to arouse interest'], ['provoquer une émotion', 'to stir an emotion'], ['plaire au plus grand nombre', 'to please the majority'], ['un élu / une élue', 'an elected official'], ['une politique publique', 'a public policy'], ['un débat', 'a debate'], ['voter', 'to vote']] }
      ],
      quiz: [
        { t: 'mc', q: '[[Je ne crois pas que ce ___ (être) une bonne idée.]]', o: ['[[soit]]', '[[est]]', '[[sera]]', '[[serait]]'], why: 'Negated opinion → subjunctive.' },
        { t: 'mc', q: '[[Il est évident que nous ___ (devoir) agir.]]', o: ['[[devons]]', '[[devions]]', '[[ayons dû]]', '[[devoir]]'], why: 'Certainty → indicative.' },
        { t: 'mc', q: '[[Je souhaite que tout le monde ___ (pouvoir) participer.]]', o: ['[[puisse]]', '[[peut]]', '[[pourra]]', '[[pouvait]]'], why: 'Wish → subjunctive.' },
        { t: 'mc', q: '[[J’espère que vous ___ (aller) bien.]]', o: ['[[allez]]', '[[alliez]]', '[[ailliez]]', '[[aller]]'], why: 'espérer que → indicative.' },
        { t: 'mc', q: 'Formal: [[Le directeur a-t-il signé ?]] is an example of…', o: ['complex inversion', 'intonation', 'indirect question', 'est-ce que'], why: 'Noun + verb-t-pronoun.' },
        { t: 'mc', q: 'Indirect: « Où est la gare ? » → Pouvez-vous me dire ___ ?', o: ['[[où est la gare]]', '[[où est-ce que la gare est]]', '[[où la gare est-elle]]', '[[qu’est-ce que la gare]]'], why: 'Indirect question: no est-ce que, no inversion with pronoun.' },
        { t: 'mc', q: 'Indirect: « Qu’est-ce que vous voulez ? » → Je me demande ___.', o: ['[[ce que vous voulez]]', '[[qu’est-ce que vous voulez]]', '[[ce qui vous voulez]]', '[[que voulez-vous]]'], why: 'qu’est-ce que → ce que.' },
        { t: 'mc', q: '[[un quart]] =', o: ['25 %', '33 %', '50 %', '4 %'], why: 'un quart = a quarter; un tiers = a third.' },
        { t: 'type', q: 'Type “to increase by 10%” (augmenter…)', a: ['augmenter de 10 %', 'augmenter de 10%', 'augmenter de dix pour cent'], why: 'de + percentage.' },
        { t: 'order', q: 'Put in order: “I wonder if you will come.”', a: 'Je me demande si vous viendrez.' }
      ]
    },
    {
      id: 'negation-comparison', title: 'Restriction, advanced negation and comparison', fr: 'Négation, restriction, comparaison', minutes: 40, book: 'L’atelier B2 · Unit 6',
      goals: ['Use ne … que, ne … guère, ni … ni, sans', 'Compare with de plus en plus, plus … plus, le plus … possible', 'Argue by comparing; write a report'],
      blocks: [
        { t: 'h', text: 'Restriction and nuanced negation' },
        { t: 'table', cols: ['Structure', 'Meaning', 'Example'], kg: [0, 2], rows: [['ne … que', 'only', 'Il ne reste que deux places.'], ['ne … guère', 'hardly (formal)', 'Je n’ai guère le temps.'], ['ne … ni … ni', 'neither … nor', 'Elle ne boit ni café ni thé.'], ['ne … nulle part', 'nowhere', 'Je ne le trouve nulle part.'], ['ne … aucunement / nullement', 'not at all (formal)', 'Je ne suis nullement surpris.'], ['sans + inf. / sans que + subj.', 'without', 'Il est parti sans dire au revoir.'], ['ne pas + inf.', 'not to', 'Il est conseillé de ne pas fumer.']], caption: 'With an infinitive, both parts go before it: ne pas oublier, ne jamais mentir, ne rien dire.' },
        { t: 'tip', title: 'Spoken French', html: 'In speech, [[ne]] almost disappears: [[J’sais pas]], [[Y’a personne]]. When you listen (TCF listening), the only negative word you hear may be [[pas]], [[jamais]] or [[rien]]. In writing and in speaking tasks, keep ne.' },
        { t: 'h', text: 'Comparison at B2' },
        { t: 'table', cols: ['Structure', 'Example'], kg: [0, 1], rows: [['de plus en plus / de moins en moins', 'Les loyers sont de plus en plus chers.'], ['plus … plus / moins … moins', 'Plus on pratique, plus on progresse.'], ['plus … moins', 'Plus je dors, moins je suis fatigué.'], ['le plus / le moins … possible', 'Répondez le plus vite possible.'], ['deux fois plus / moins', 'Ce trajet est deux fois plus long.'], ['de loin le meilleur', 'C’est de loin la meilleure solution.'], ['comparé à / par rapport à', 'Par rapport à l’an dernier, les ventes ont doublé.']] },
        { t: 'h', text: 'Sport and science' },
        { t: 'vocab', items: [['repousser ses limites', 'to push one’s limits'], ['l’esprit d’équipe (m)', 'team spirit'], ['la performance', 'performance'], ['une compétition', 'a competition'], ['établir un fait', 'to establish a fact'], ['une étude scientifique', 'a scientific study'], ['démontrer', 'to demonstrate, prove'], ['les mathématiques (f)', 'mathematics'], ['un compte rendu', 'a report, summary'], ['les résultats (m)', 'the results']] }
      ],
      quiz: [
        { t: 'mc', q: '“There are only two seats left.” =', o: ['[[Il ne reste que deux places.]]', '[[Il ne reste pas que deux places.]]', '[[Il reste ne que deux places.]]', '[[Il ne reste pas deux places.]]'], why: 'ne … que = only.' },
        { t: 'mc', q: '“She drinks neither coffee nor tea.” =', o: ['[[Elle ne boit ni café ni thé.]]', '[[Elle ne boit pas ni café ni thé.]]', '[[Elle boit ni café ni thé ne.]]', '[[Elle ne boit ni de café ni de thé.]]'], why: 'ne … ni … ni, no article.' },
        { t: 'mc', q: '“It’s better not to go out.” Il vaut mieux ___.', o: ['[[ne pas sortir]]', '[[ne sortir pas]]', '[[pas sortir ne]]', '[[ne sortir]]'], why: 'Both parts before the infinitive.' },
        { t: 'mc', q: '“He left without saying goodbye.” =', o: ['[[Il est parti sans dire au revoir.]]', '[[Il est parti sans dit au revoir.]]', '[[Il est parti sans qu’il dise au revoir.]]', '[[Il est parti sans disant au revoir.]]'], why: 'Same subject: sans + infinitive.' },
        { t: 'mc', q: '“The more you practise, the more you progress.” =', o: ['[[Plus on pratique, plus on progresse.]]', '[[Le plus on pratique, le plus on progresse.]]', '[[Plus que on pratique, plus que on progresse.]]', '[[Autant on pratique, autant plus on progresse.]]'], why: 'plus … plus, no article.' },
        { t: 'mc', q: '“Prices are more and more expensive.” Les prix sont ___ chers.', o: ['[[de plus en plus]]', '[[plus et plus]]', '[[plus en plus]]', '[[encore plus plus]]'], why: 'de plus en plus.' },
        { t: 'mc', q: '“as fast as possible” =', o: ['[[le plus vite possible]]', '[[aussi vite que possible]] only', '[[plus vite possible]]', '[[le plus rapide possible]] (adverb needed)'], why: 'le plus + adverb + possible (aussi vite que possible is also correct).' },
        { t: 'mc', q: '[[Je n’ai guère dormi.]] means…', o: ['I hardly slept.', 'I didn’t sleep at all, ever.', 'I slept well.', 'I only slept.'], why: 'ne … guère = hardly (formal).' },
        { t: 'type', q: 'Type “I can’t find it anywhere.” (le trouver)', a: ['Je ne le trouve nulle part.', 'Je ne le trouve nulle part'], why: 'ne … nulle part.' },
        { t: 'order', q: 'Put in order: “Compared to last year, sales have doubled.”', a: 'Par rapport à l’an dernier, les ventes ont doublé.' }
      ]
    },
    {
      id: 'conditionnel-passe', title: 'Regret and reproach: conditionnel passé · the passive (B2)', fr: 'Le conditionnel passé', minutes: 45, book: 'L’atelier B2 · Unit 7',
      goals: ['Form the conditionnel passé', 'Express regret, reproach and unreal past (si + plus-que-parfait)', 'Use the passive with nuance', 'Talk about education and history'],
      blocks: [
        { t: 'h', text: 'Form' },
        { t: 'p', html: '<b>avoir / être in the conditionnel présent</b> + past participle.' },
        { t: 'widget', name: 'conj', verbs: 'devoir,pouvoir,venir,aimer', tense: 'conditionnel_passe' },
        { t: 'h', text: 'Uses' },
        { t: 'table', cols: ['Use', 'Example'], kg: [1], rows: [['unreal past: si + plus-que-parfait', 'Si j’avais su, je serais venu plus tôt.'], ['regret', 'J’aurais aimé étudier la médecine.'], ['reproach', 'Tu aurais pu me prévenir ! Vous auriez dû appeler.'], ['unconfirmed past fact (news)', 'L’incendie aurait fait trois blessés.'], ['mixed hypothesis', 'Si j’avais immigré plus jeune, je parlerais français aujourd’hui.']] },
        { t: 'eli5', html: '[[J’aurais dû]] = I should have. [[J’aurais pu]] = I could have. [[J’aurais aimé]] = I would have liked. Those three alone cover most regrets and reproaches in real life.' },
        { t: 'warn', title: 'Never the conditional after si', html: 'As at B1: [[Si j’avais su]], never “si j’aurais su”. The conditional goes in the other clause.' },
        { t: 'h', text: 'Reproaching politely (TCF speaking task 2 and letters)' },
        { t: 'vocab', items: [['Vous auriez dû m’informer.', 'You should have informed me.'], ['Il aurait été préférable de…', 'It would have been better to…'], ['Je regrette que vous n’ayez pas…', 'I regret that you didn’t…'], ['Je m’étonne que…', 'I’m surprised that… (+ subj.)'], ['Je vous reproche de…', 'I blame you for…'], ['Comment se fait-il que… ?', 'How is it that…? (+ subj.)']] },
        { t: 'h', text: 'The passive with nuance' },
        { t: 'p', html: 'Beyond être + participle: [[se faire]] + infinitive (often negative or involuntary), [[se voir]] + infinitive (formal), and pronominal passives ([[cela ne se fait pas]]).' },
        { t: 'ex', items: [['Il s’est fait licencier.', 'He got laid off.'], ['Elle s’est vu refuser son visa.', 'She was refused her visa.'], ['Ce plat se mange froid.', 'This dish is eaten cold.'], ['Le projet a été approuvé à l’unanimité.', 'The project was approved unanimously.']] },
        { t: 'h', text: 'Education and history' },
        { t: 'vocab', items: [['l’éducation (f)', 'education'], ['l’école de demain', 'the school of tomorrow'], ['la réussite scolaire', 'academic success'], ['le décrochage scolaire', 'dropping out of school'], ['un cégep', 'a CEGEP (Québec college between high school and university)'], ['une bourse', 'a scholarship'], ['l’Histoire (f)', 'history'], ['un événement historique', 'a historical event'], ['plonger dans l’Histoire', 'to dive into history'], ['la Conquête', 'the Conquest (1760, Québec history)']] },
        { t: 'dialog', title: 'A complaint to a school', lines: [['Parent', 'Bonjour, madame. Ma fille a été absente une semaine et personne ne m’a contacté.', 'Hello, madam. My daughter was absent for a week and nobody contacted me.'], ['Directrice', 'Je suis désolée. Normalement, le secrétariat aurait dû vous appeler.', 'I’m sorry. Normally, the office should have called you.'], ['Parent', 'Si j’avais été informé, j’aurais pu réagir plus vite.', 'If I had been informed, I could have reacted faster.'], ['Directrice', 'Vous avez raison. Il aurait été préférable de vous envoyer un courriel le premier jour.', 'You’re right. It would have been better to send you an email on the first day.']] }
      ],
      quiz: [
        { t: 'mc', q: '[[Si j’avais su, je ___ (venir).]]', o: ['[[serais venu]]', '[[aurais venu]]', '[[viendrais]]', '[[étais venu]]'], why: 'si + PQP → conditionnel passé (venir takes être).' },
        { t: 'mc', q: '“You should have called.” (vous) =', o: ['[[Vous auriez dû appeler.]]', '[[Vous devriez appeler.]]', '[[Vous aviez dû appeler.]]', '[[Vous auriez dû appelé.]]'], why: 'devoir in the conditionnel passé + infinitive.' },
        { t: 'mc', q: '“I would have liked to travel.” =', o: ['[[J’aurais aimé voyager.]]', '[[J’aimerais voyagé.]]', '[[J’avais aimé voyager.]]', '[[Je serais aimé voyager.]]'], why: 'aurais aimé + infinitive.' },
        { t: 'mc', q: 'Which sentence is correct?', o: ['[[Si nous étions partis plus tôt, nous n’aurions pas raté le train.]]', '[[Si nous serions partis plus tôt, nous n’aurions pas raté le train.]]', '[[Si nous étions partis plus tôt, nous n’avions pas raté le train.]]', '[[Si nous partions plus tôt, nous n’aurions pas raté le train hier.]]'], why: 'si + PQP / conditionnel passé.' },
        { t: 'mc', q: '[[L’accident aurait fait deux victimes.]] (news) means…', o: ['The accident reportedly caused two victims (unconfirmed).', 'The accident would cause two victims.', 'The accident caused exactly two victims, confirmed.', 'There was no accident.'], why: 'Journalistic conditional = not confirmed.' },
        { t: 'mc', q: 'Mixed: [[Si j’avais appris le français à l’école, je le ___ (parler) mieux aujourd’hui.]]', o: ['[[parlerais]]', '[[aurais parlé]]', '[[parlais]]', '[[parlerai]]'], why: 'Past condition, present result: conditionnel présent.' },
        { t: 'mc', q: '“He got laid off.” =', o: ['[[Il s’est fait licencier.]]', '[[Il a fait licencier.]]', '[[Il s’est licencié.]] (= he resigned himself)', '[[Il est fait licencié.]]'], why: 'se faire + infinitive.' },
        { t: 'mc', q: '[[Comment se fait-il que vous ___ (ne pas répondre) ?]]', o: ['[[n’ayez pas répondu]]', '[[n’avez pas répondu]]', '[[ne répondez pas]]', '[[n’auriez pas répondu]]'], why: 'Comment se fait-il que + subjunctive (past).' },
        { t: 'type', q: 'Conditionnel passé: “tu (pouvoir)” → tu …', a: ['aurais pu'], why: 'aurais + pu.' },
        { t: 'order', q: 'Put in order: “If I had known, I would have come earlier.”', a: 'Si j’avais su, je serais venu plus tôt.' }
      ]
    },
    {
      id: 'concession-condition', title: 'Concession and condition (B2)', fr: 'Concession et condition', minutes: 45, book: 'L’atelier B2 · Unit 8',
      goals: ['Concede with a full range of structures', 'Set conditions with à condition que, pourvu que, à moins que, au cas où', 'Protest and argue for a cause'],
      blocks: [
        { t: 'h', text: 'Concession: admitting, then opposing' },
        { t: 'table', cols: ['Structure', 'Followed by', 'Example'], kg: [2], rows: [['bien que / quoique', 'subjunctive', 'Bien que la mesure soit coûteuse, elle est nécessaire.'], ['même si', 'indicative', 'Même si la mesure est coûteuse, elle est nécessaire.'], ['malgré / en dépit de', 'noun', 'Malgré son coût, la mesure est nécessaire.'], ['avoir beau', 'infinitive', 'Ils ont beau protester, rien ne change.'], ['quoi que / qui que / où que', 'subjunctive', 'Quoi que vous fassiez, faites-le bien.'], ['certes …, mais', 'indicative', 'Certes, c’est cher, mais c’est utile.'], ['il n’en reste pas moins que', 'indicative', 'Il n’en reste pas moins que le problème existe.']], caption: 'quoi que (whatever, two words) ≠ quoique (although, one word).' },
        { t: 'tip', title: 'The B2 argument move', html: '<b>Concede, then counter.</b> [[Certes, le télétravail réduit les déplacements. Toutefois, il isole les employés.]] This “yes, but” pattern is exactly what TCF writing task 3 and speaking task 3 reward.' },
        { t: 'h', text: 'Condition' },
        { t: 'table', cols: ['Structure', 'Followed by', 'Example'], kg: [2], rows: [['si', 'indicative (see 5.8)', 'Si vous êtes d’accord, nous commençons.'], ['à condition que / pourvu que', 'subjunctive', 'Je viendrai à condition que tu m’aides.'], ['à moins que', 'subjunctive (+ optional ne)', 'Nous partirons à 8 h, à moins qu’il (ne) neige.'], ['à condition de / à moins de', 'infinitive (same subject)', 'Vous réussirez à condition de travailler.'], ['au cas où', 'conditional', 'Prends un parapluie au cas où il pleuvrait.'], ['en cas de', 'noun', 'En cas d’urgence, composez le 911.'], ['sinon', 'new clause', 'Dépêche-toi, sinon tu vas rater l’autobus.']] },
        { t: 'h', text: 'Commitment and protest' },
        { t: 'vocab', items: [['s’engager pour une cause', 'to commit to a cause'], ['militer', 'to campaign, be an activist'], ['la solidarité', 'solidarity'], ['revendiquer', 'to demand, claim'], ['protester contre / s’opposer à', 'to protest against / oppose'], ['une pétition', 'a petition'], ['réparer une injustice', 'to right a wrong'], ['l’humour (m)', 'humour'], ['les discriminations (f)', 'discrimination'], ['mettre tout le monde à égalité', 'to put everyone on an equal footing']] },
        { t: 'dialog', title: 'A neighbourhood meeting', lines: [['Citoyenne', 'Certes, la nouvelle piste cyclable est utile. Il n’en reste pas moins qu’elle supprime cinquante places de stationnement.', 'Admittedly, the new bike lane is useful. The fact remains that it removes fifty parking spaces.'], ['Élu', 'Je comprends. Nous pourrions créer un stationnement, à condition que le budget le permette.', 'I understand. We could create a car park, provided the budget allows it.'], ['Citoyenne', 'Et au cas où le budget ne suffirait pas ?', 'And in case the budget isn’t enough?'], ['Élu', 'Dans ce cas, nous lancerions une consultation, à moins que vous ayez une meilleure idée.', 'In that case, we would launch a consultation, unless you have a better idea.']] }
      ],
      quiz: [
        { t: 'mc', q: '___ le projet soit ambitieux, il est réaliste.', o: ['[[Bien que]]', '[[Même si]]', '[[Malgré]]', '[[Certes]]'], why: 'soit = subjunctive → bien que.' },
        { t: 'mc', q: '___ ses efforts, il n’a pas réussi.', o: ['[[Malgré]]', '[[Bien que]]', '[[Même si]]', '[[Quoique]]'], why: 'malgré + noun.' },
        { t: 'mc', q: '___ tu dises, je ne changerai pas d’avis.', o: ['[[Quoi que]]', '[[Quoique]]', '[[Bien que]]', '[[Même si]]'], why: 'Whatever = quoi que (two words) + subjunctive.' },
        { t: 'mc', q: 'J’accepte ___ tu sois à l’heure.', o: ['[[à condition que]]', '[[à condition de]]', '[[au cas où]]', '[[en cas de]]'], why: 'Different subject: à condition que + subjunctive.' },
        { t: 'mc', q: 'Prends ton manteau ___ il ferait froid.', o: ['[[au cas où]]', '[[à condition que]]', '[[pourvu que]]', '[[en cas de]]'], why: 'au cas où + conditional.' },
        { t: 'mc', q: '___ panne, appelez ce numéro.', o: ['[[En cas de]]', '[[Au cas où]]', '[[À moins que]]', '[[Pourvu que]]'], why: 'en cas de + noun.' },
        { t: 'mc', q: 'Nous partirons demain, ___ il pleuve.', o: ['[[à moins qu’]]', '[[au cas où]]', '[[même si]]', '[[sinon]]'], why: 'à moins que + subjunctive = unless.' },
        { t: 'mc', q: 'Which is the best opening for a concession?', o: ['[[Certes, …, mais …]]', '[[Donc, …]]', '[[Parce que …]]', '[[Ainsi, …]]'], why: 'Certes concedes; mais counters.' },
        { t: 'type', q: 'Type “in case of emergency”', a: ['en cas d’urgence'], why: 'en cas de → d’ before a vowel.' },
        { t: 'order', q: 'Put in order: “I will come provided that you help me.”', a: 'Je viendrai à condition que tu m’aides.' }
      ]
    },
    {
      id: 'argument', title: 'Building an argument: connectors and structure', fr: 'Structurer une argumentation', minutes: 45, book: 'L’atelier B2 · Articulateurs (units 1–8)',
      goals: ['Use connectors to reformulate, oppose, clarify, add, exemplify, conclude, cite and express purpose', 'Plan a structured opinion text', 'Avoid the classic connector mistakes'],
      blocks: [
        { t: 'h', text: 'Your connector toolkit' },
        { t: 'table', cols: ['Function', 'Connectors'], kg: [1], rows: [['introduce', 'De nos jours, … · Il est souvent dit que… · La question se pose de savoir si…'], ['add', 'De plus, · En outre, · Par ailleurs, · De surcroît,'], ['oppose', 'Cependant, · Toutefois, · En revanche, · Néanmoins,'], ['reformulate / clarify', 'Autrement dit, · C’est-à-dire · En d’autres termes, · Plus précisément,'], ['give an example', 'Par exemple, · Ainsi, · Notamment · Prenons le cas de…'], ['cause / consequence', 'En effet, · Car · Par conséquent, · C’est pourquoi'], ['cite a source', 'Selon… · D’après… · Comme le souligne… · Pour reprendre les mots de…'], ['purpose', 'Afin de / afin que · Dans le but de · En vue de'], ['conclude', 'En conclusion, · Pour conclure, · En définitive, · Tout bien considéré,']] },
        { t: 'warn', title: 'Classic connector mistakes', html: '<b>en effet</b> confirms or explains (“indeed, as a matter of fact”), it doesn’t mean “in effect”. <b>par contre</b> is fine in speech but [[en revanche]] is better in formal writing. <b>malgré que</b> is criticised: use [[bien que]]. Don’t start every sentence with a connector: two or three per paragraph is enough.' },
        { t: 'h', text: 'A plan for an opinion text' },
        { t: 'list', ordered: true, items: ['<b>Introduction</b> (1–2 sentences): present the topic and the question. [[De plus en plus d’entreprises proposent le télétravail. Est-ce une bonne chose ?]]', '<b>Argument 1 + example</b>: [[D’une part, le télétravail permet de gagner du temps. En effet, …]]', '<b>Argument 2 / counter-argument + example</b>: [[D’autre part, … Toutefois, …]]', '<b>Your opinion and conclusion</b>: [[Pour ma part, je pense que… En définitive, …]]'] },
        { t: 'h', text: 'Model paragraph' },
        { t: 'p', html: '[[De nos jours, de nombreuses villes interdisent les voitures dans leur centre. D’une part, cette mesure réduit la pollution et rend les rues plus agréables. Par exemple, à Pontevedra, en Espagne, le nombre d’accidents a fortement baissé. D’autre part, elle pénalise les personnes qui n’ont pas d’autre moyen de transport. Pour ma part, je suis favorable à cette mesure, à condition que les transports en commun soient renforcés.]]' },
        { t: 'tip', title: 'Count your words', html: 'In TCF writing task 3 (120–180 words), this plan gives roughly: introduction 20 words, two views 40–50 words each, your opinion 40–50 words. Practise with the word counter in the <a href="#tcf">TCF centre</a>.' },
        { t: 'vocab', items: [['un argument / un contre-argument', 'an argument / a counter-argument'], ['convaincre', 'to convince'], ['nuancer', 'to qualify, add nuance'], ['un point de vue', 'a point of view'], ['être favorable à / opposé à', 'to be in favour of / against'], ['les avantages et les inconvénients', 'the pros and cons'], ['un enjeu', 'an issue, a stake'], ['remettre en question', 'to question, challenge']] }
      ],
      quiz: [
        { t: 'mc', q: 'To ADD an argument in a formal text:', o: ['[[En outre,]]', '[[En revanche,]]', '[[Autrement dit,]]', '[[En définitive,]]'], why: 'En outre = furthermore.' },
        { t: 'mc', q: 'To OPPOSE (formal writing):', o: ['[[Toutefois,]]', '[[De plus,]]', '[[Ainsi,]]', '[[Notamment,]]'], why: 'Toutefois = however.' },
        { t: 'mc', q: '[[En effet]] is used to…', o: ['confirm or explain what was just said', 'mean “in effect, as a result”', 'oppose', 'conclude'], why: 'En effet = indeed / as a matter of fact.' },
        { t: 'mc', q: 'To REFORMULATE:', o: ['[[Autrement dit,]]', '[[Par conséquent,]]', '[[Néanmoins,]]', '[[Par ailleurs,]]'], why: 'Autrement dit = in other words.' },
        { t: 'mc', q: 'To CONCLUDE:', o: ['[[En définitive,]]', '[[D’une part,]]', '[[Prenons le cas de]]', '[[Selon]]'], why: 'En définitive = ultimately.' },
        { t: 'mc', q: 'Which is preferred in formal writing?', o: ['[[bien que]]', '[[malgré que]]', '[[même que]]', '[[quoi que]] (for although)'], why: 'malgré que is criticised; quoi que means “whatever”.' },
        { t: 'mc', q: 'The natural pair for [[D’une part, …]] is…', o: ['[[d’autre part, …]]', '[[d’un autre part, …]]', '[[par contre part, …]]', '[[d’ailleurs part, …]]'], why: 'd’une part … d’autre part.' },
        { t: 'mc', q: 'To cite a source:', o: ['[[Comme le souligne l’auteur, …]]', '[[En outre, …]]', '[[Bref, …]]', '[[Car, …]]'], why: 'Citing: selon, d’après, comme le souligne…' },
        { t: 'type', q: 'Type the formal “however” starting with T:', a: ['toutefois', 'Toutefois', 'Toutefois,'], why: 'Toutefois / cependant / néanmoins.' },
        { t: 'order', q: 'Put in order: “For my part, I am in favour of this measure.”', a: 'Pour ma part, je suis favorable à cette mesure.' }
      ]
    }
  ]
});
