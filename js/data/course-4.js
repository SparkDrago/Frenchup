/* Stage 4 — A2 · Getting around (L’atelier A2: units 1–8) */
window.COURSE = window.COURSE || { stages: [] };

window.COURSE.stages.push({
  n: 4, title: 'Getting around', fr: 'Se débrouiller', level: 'A2',
  blurb: 'Talk about the future and the past in detail (futur simple, imparfait, passé composé vs imparfait), replace words with en, y, lui, leur, join ideas with qui / que / où, compare, give reasons and set conditions.',
  lessons: [
    {
      id: 'futur-simple', title: 'Celebrations and plans: the futur simple', fr: 'Le futur simple', minutes: 35, book: 'L’atelier A2 · Unit 1',
      goals: ['Form the futur simple of any verb', 'Know the irregular future stems', 'Choose between futur proche and futur simple'],
      blocks: [
        { t: 'h', text: 'How to build it' },
        { t: 'p', html: 'Take the <b>infinitive</b> (drop the final -e of -re verbs) and add the endings <b>-ai, -as, -a, -ons, -ez, -ont</b>. These endings are the present of avoir, which makes them easy to remember.' },
        { t: 'table', cols: ['', 'parler', 'finir', 'prendre'], kg: [1, 2, 3], rows: [['je', 'parlerai', 'finirai', 'prendrai'], ['tu', 'parleras', 'finiras', 'prendras'], ['il / elle / on', 'parlera', 'finira', 'prendra'], ['nous', 'parlerons', 'finirons', 'prendrons'], ['vous', 'parlerez', 'finirez', 'prendrez'], ['ils / elles', 'parleront', 'finiront', 'prendront']] },
        { t: 'eli5', html: 'Every future form has an <b>r</b> just before the ending: parle<b>r</b>ai, fini<b>r</b>ons, prend<b>r</b>a. If you hear that r, it’s the future.' },
        { t: 'h', text: 'Irregular stems (same endings)' },
        { t: 'table', cols: ['Verb', 'Stem', 'Verb', 'Stem'], kg: [0, 1, 2, 3], rows: [['être', 'ser-', 'avoir', 'aur-'], ['aller', 'ir-', 'faire', 'fer-'], ['venir', 'viendr-', 'pouvoir', 'pourr-'], ['vouloir', 'voudr-', 'devoir', 'devr-'], ['savoir', 'saur-', 'voir', 'verr-'], ['envoyer', 'enverr-', 'falloir', 'il faudra'], ['recevoir', 'recevr-', 'courir', 'courr-']], caption: 'Spelling-change verbs keep their change: j’achèterai, j’appellerai, je paierai. Préférer: je préférerai (the 1990 spelling je préfèrerai is also accepted).' },
        { t: 'widget', name: 'conj', verbs: 'parler,être,avoir,aller,faire,venir', tense: 'futur_simple' },
        { t: 'h', text: 'Futur proche or futur simple?' },
        { t: 'table', cols: ['Futur proche (aller + inf.)', 'Futur simple'], rows: [['near, planned, certain: [[Je vais déménager samedi.]]', 'further, promises, predictions: [[Un jour, je parlerai couramment.]]'], ['everyday speech', 'more formal, writing, official texts'], ['[[Attention, tu vas tomber !]]', '[[Il fera beau demain.]] (forecast)']] },
        { t: 'warn', title: 'quand + future', html: 'After [[quand]] (when) referring to the future, French uses the <b>future</b>, unlike English: [[Quand j’arriverai au Canada, je chercherai un appartement.]] (When I arrive… not “quand j’arrive”).' },
        { t: 'h', text: 'Organising a celebration' },
        { t: 'dialog', title: 'A surprise party', lines: [['Inès', 'Samedi, ce sera l’anniversaire de Jules. On organise une fête surprise ?', 'Saturday will be Jules’s birthday. Shall we organise a surprise party?'], ['Tom', 'Bonne idée ! Je m’occuperai du gâteau.', 'Good idea! I’ll take care of the cake.'], ['Inès', 'Moi, j’enverrai les invitations. Tout le monde viendra à vingt heures.', 'I’ll send the invitations. Everyone will come at eight.'], ['Tom', 'Et quand il arrivera, on éteindra les lumières !', 'And when he arrives, we’ll turn off the lights!'], ['Inès', 'Il sera tellement surpris !', 'He’ll be so surprised!']] },
        { t: 'vocab', items: [['un anniversaire', 'a birthday; an anniversary'], ['une fête', 'a party; a holiday'], ['un cadeau', 'a present'], ['offrir', 'to give (a gift)'], ['inviter', 'to invite'], ['fêter / célébrer', 'to celebrate'], ['s’occuper de', 'to take care of'], ['Joyeux anniversaire !', 'Happy birthday!', 'in Québec also: Bonne fête !'], ['la fête nationale', 'national holiday', 'Québec: 24 June; Canada Day: 1 July']] }
      ],
      quiz: [
        { t: 'mc', q: '[[Nous ___ demain.]] (partir, futur simple)', o: ['[[partirons]]', '[[partons]]', '[[partirions]]', '[[allons partir]] (futur simple)'], why: 'Infinitive + ons.' },
        { t: 'mc', q: 'Future of [[être]] (je):', o: ['[[je serai]]', '[[j’êtrai]]', '[[je sera]]', '[[je suirai]]'], why: 'Stem ser-.' },
        { t: 'mc', q: 'Future of [[avoir]] (ils):', o: ['[[ils auront]]', '[[ils avront]]', '[[ils aureront]]', '[[ils ont]]'], why: 'Stem aur-.' },
        { t: 'mc', q: 'Future of [[aller]] (tu):', o: ['[[tu iras]]', '[[tu alleras]]', '[[tu vas]]', '[[tu iriras]]'], why: 'Stem ir-.' },
        { t: 'mc', q: 'Future of [[voir]] (nous):', o: ['[[nous verrons]]', '[[nous voirons]]', '[[nous voyerons]]', '[[nous verons]]'], why: 'Stem verr-.' },
        { t: 'mc', q: 'Future of [[pouvoir]] (je):', o: ['[[je pourrai]]', '[[je pouvrai]]', '[[je pourai]]', '[[je peuxrai]]'], why: 'Stem pourr- (two r).' },
        { t: 'mc', q: '“When I arrive, I’ll call you.” Quand j’___, je t’appellerai.', o: ['[[arriverai]]', '[[arrive]]', '[[arrivais]]', '[[suis arrivé]]'], why: 'quand + future in French.' },
        { t: 'mc', q: 'Future of [[acheter]] (je):', o: ['[[j’achèterai]]', '[[j’acheterai]]', '[[j’achetrai]]', '[[j’achèteraie]]'], why: 'The è stays in the future.' },
        { t: 'type', q: 'Futur simple: “il (faire) beau demain”', a: ['il fera beau demain', 'il fera beau demain.', 'il fera'], why: 'Stem fer-.' },
        { t: 'order', q: 'Put in order: “One day, I will speak French fluently.”', a: 'Un jour, je parlerai français couramment.', alt: ['Un jour, je parlerai couramment français.', 'Je parlerai couramment français un jour.'] }
      ]
    },
    {
      id: 'en-pronoun', title: 'Food and quantities: the pronoun en · verbs in -yer', fr: 'Le pronom en', minutes: 35, book: 'L’atelier A2 · Unit 1',
      goals: ['Replace “some / any / of it” with en', 'Use en with numbers and quantities', 'Conjugate -yer verbs (payer, envoyer, essayer)'],
      blocks: [
        { t: 'h', text: 'What en replaces' },
        { t: 'p', html: '[[en]] replaces a noun introduced by <b>de</b> (du, de la, de l’, des, de) or by a <b>quantity</b>. It means “some, any, of it, of them”. Like other object pronouns, it goes <b>before the verb</b>.' },
        { t: 'ex', items: [['Tu veux du café ? — Oui, j’en veux.', 'Do you want some coffee? — Yes, I want some.'], ['Vous avez des enfants ? — Oui, j’en ai deux.', 'Do you have children? — Yes, I have two (of them).'], ['Il y a du lait ? — Non, il n’y en a plus.', 'Is there milk? — No, there’s none left.'], ['Tu parles de ton travail ? — Oui, j’en parle souvent.', 'Do you talk about your job? — Yes, I often talk about it.']] },
        { t: 'eli5', html: 'English often drops it: “I have two.” French can’t: the number needs something to count, so [[en]] stands in: [[J’en ai deux.]] Leaving out en is one of the most common mistakes at A2.' },
        { t: 'h', text: 'With quantities, keep the quantity' },
        { t: 'table', cols: ['Question', 'Answer with en'], kg: [0, 1], rows: [['Tu manges beaucoup de fruits ?', 'Oui, j’en mange beaucoup.'], ['Vous voulez combien de tomates ?', 'J’en voudrais un kilo.'], ['Il a une voiture ?', 'Oui, il en a une.'], ['Tu as des frères ?', 'Non, je n’en ai pas.']], caption: 'With un / une, repeat it: j’en ai un, il en a une. In the negative it disappears: je n’en ai pas.' },
        { t: 'h', text: 'Position' },
        { t: 'table', cols: ['Structure', 'Example'], kg: [1], rows: [['present', 'J’en achète.'], ['negative', 'Je n’en achète pas.'], ['+ infinitive', 'Je vais en acheter.'], ['passé composé', 'J’en ai acheté.'], ['imperative', 'Prends-en ! / N’en prends pas !']], caption: 'Prends-en: the tu imperative of -er verbs gets its s back before en and y: Manges-en ! Vas-y !' },
        { t: 'h', text: 'Verbs ending in -yer' },
        { t: 'p', html: 'In the “boot” forms (je, tu, il, ils), <b>y becomes i</b> before a silent e. With -ayer verbs both spellings are accepted (je paie / je paye).' },
        { t: 'table', cols: ['', 'payer', 'envoyer', 'nettoyer'], kg: [1, 2, 3], rows: [['je', 'paie', 'envoie', 'nettoie'], ['tu', 'paies', 'envoies', 'nettoies'], ['il / elle', 'paie', 'envoie', 'nettoie'], ['nous', 'payons', 'envoyons', 'nettoyons'], ['vous', 'payez', 'envoyez', 'nettoyez'], ['ils / elles', 'paient', 'envoient', 'nettoient']], caption: 'Future: je paierai, je nettoierai, but envoyer is irregular: j’enverrai.' },
        { t: 'dialog', title: 'Planning a raclette', lines: [['Léo', 'Pour la raclette, il nous faut du fromage. Tu en as acheté ?', 'For the raclette we need cheese. Did you buy some?'], ['Sarah', 'Oui, j’en ai acheté un kilo. Et des pommes de terre, on en a assez ?', 'Yes, I bought a kilo. And potatoes, do we have enough?'], ['Léo', 'Non, il n’y en a plus. J’en achète tout de suite.', 'No, there aren’t any left. I’ll buy some right now.'], ['Sarah', 'Prends aussi du vin. On sera huit.', 'Get some wine too. There’ll be eight of us.'], ['Léo', 'D’accord, j’en prends trois bouteilles. Je paie avec ma carte ?', 'OK, I’ll get three bottles. Shall I pay with my card?']] }
      ],
      quiz: [
        { t: 'mc', q: 'Tu veux de l’eau ? — Oui, j’___ veux.', o: ['[[en]]', '[[y]]', '[[la]]', '[[le]]'], why: 'de l’eau → en.' },
        { t: 'mc', q: 'Vous avez des enfants ? — Oui, ___ trois.', o: ['[[j’en ai]]', '[[j’ai]]', '[[je les ai]]', '[[j’y ai]]'], why: 'Numbers need en.' },
        { t: 'mc', q: 'Il a une voiture ? — Oui, il ___.', o: ['[[en a une]]', '[[en a]]', '[[l’a une]]', '[[a une]]'], why: 'Keep une: il en a une.' },
        { t: 'mc', q: 'Tu as des frères ? — Non, ___.', o: ['[[je n’en ai pas]]', '[[je n’en ai pas un]]', '[[je ne les ai pas]]', '[[je n’ai pas en]]'], why: 'Negative: no un, no number.' },
        { t: 'mc', q: '“I’m going to buy some.” =', o: ['[[Je vais en acheter.]]', '[[J’en vais acheter.]]', '[[Je vais acheter en.]]', '[[Je vais y acheter.]]'], why: 'en before the infinitive.' },
        { t: 'mc', q: '[[Il n’y en a plus.]] means…', o: ['There’s none left.', 'There is more.', 'He doesn’t go there any more.', 'There are no more of us.'], why: 'il y a + en + ne… plus.' },
        { t: 'mc', q: '[[Ils ___ le loyer.]] (payer)', o: ['[[paient]] (or payent)', '[[payons]]', '[[paiez]]', '[[payeront]] (present)'], why: 'y → i in the boot forms (payent is also accepted).' },
        { t: 'mc', q: 'Future of [[envoyer]] (j’):', o: ['[[j’enverrai]]', '[[j’envoierai]]', '[[j’envoyerai]]', '[[j’enverai]]'], why: 'Irregular: enverr-.' },
        { t: 'type', q: 'Answer with en: “Tu manges de la viande ? — Non, je …”', a: ['n’en mange pas', 'je n’en mange pas', 'non, je n’en mange pas'], why: 'ne + en + verb + pas.' },
        { t: 'order', q: 'Put in order: “I bought a kilo (of it).”', a: 'J’en ai acheté un kilo.' }
      ]
    },
    {
      id: 'imparfait', title: 'The imparfait: describing the past', fr: 'L’imparfait', minutes: 35, book: 'L’atelier A2 · Unit 2',
      goals: ['Form the imparfait of any verb', 'Describe people, places and situations in the past', 'Talk about past habits'],
      blocks: [
        { t: 'h', text: 'How to build it' },
        { t: 'p', html: 'Take the <b>nous form of the present</b>, remove <b>-ons</b>, and add <b>-ais, -ais, -ait, -ions, -iez, -aient</b>. It works for every verb except être (stem ét-).' },
        { t: 'table', cols: ['', 'parler (nous parlons)', 'finir (nous finissons)', 'être'], kg: [1, 2, 3], rows: [['je', 'parlais', 'finissais', 'étais'], ['tu', 'parlais', 'finissais', 'étais'], ['il / elle / on', 'parlait', 'finissait', 'était'], ['nous', 'parlions', 'finissions', 'étions'], ['vous', 'parliez', 'finissiez', 'étiez'], ['ils / elles', 'parlaient', 'finissaient', 'étaient']], caption: 'parlais, parlait, parlaient all sound the same: “par-lè”. Spelling: je mangeais, je commençais (keep the sound before a).' },
        { t: 'widget', name: 'conj', verbs: 'avoir,être,faire,aller,habiter', tense: 'imparfait' },
        { t: 'h', text: 'When to use it' },
        { t: 'eli5', html: 'If the past were a film, the imparfait is the <b>scenery and the background music</b>: what things were like, what was going on, what people used to do. The passé composé is the <b>action</b>: what happened. (Lesson 4.11 puts them together.)' },
        { t: 'table', cols: ['Use', 'Example'], kg: [1], rows: [['description (people, places, weather, feelings)', 'Il faisait froid. La maison était petite. J’étais fatigué.'], ['habits, repeated actions', 'Quand j’étais petit, je jouais au foot tous les jours.'], ['an action in progress', 'Je regardais la télé quand tu as appelé.'], ['politeness and suggestions', 'Je voulais vous demander… / Si on allait au cinéma ?']] },
        { t: 'vocab', title: 'Words that call for the imparfait', items: [['autrefois', 'in the past, formerly'], ['avant', 'before, in the old days'], ['quand j’étais petit(e)', 'when I was little'], ['à cette époque', 'at that time'], ['tous les jours', 'every day'], ['d’habitude', 'usually'], ['souvent', 'often'], ['le samedi', 'on Saturdays']] },
        { t: 'h', text: 'Then and now' },
        { t: 'ex', items: [['Avant, j’habitais à Casablanca. Maintenant, j’habite à Montréal.', 'Before, I lived in Casablanca. Now I live in Montréal.'], ['À cette époque, il n’y avait pas d’internet.', 'At that time, there was no internet.'], ['Mes grands-parents allaient au marché chaque dimanche.', 'My grandparents used to go to the market every Sunday.'], ['Le travail était difficile, mais les collègues étaient sympas.', 'The work was hard, but the colleagues were nice.']] },
        { t: 'dialog', title: 'A first job', lines: [['Journaliste', 'Vous vous souvenez de votre premier emploi ?', 'Do you remember your first job?'], ['Mme Roy', 'Oui ! J’avais dix-sept ans. Je travaillais dans un restaurant le week-end.', 'Yes! I was seventeen. I worked in a restaurant at weekends.'], ['Journaliste', 'C’était comment ?', 'What was it like?'], ['Mme Roy', 'C’était fatigant. Je commençais à six heures du matin et je finissais tard.', 'It was tiring. I started at six in the morning and finished late.'], ['Journaliste', 'Et vous aimiez ça ?', 'And did you like it?'], ['Mme Roy', 'Oui, parce que l’équipe était géniale.', 'Yes, because the team was great.']] }
      ],
      quiz: [
        { t: 'mc', q: 'Imparfait stem of [[faire]]:', o: ['[[fais-]] (nous faisons)', '[[fer-]]', '[[fai-]]', '[[fit-]]'], why: 'nous faisons → fais- → je faisais.' },
        { t: 'mc', q: '[[Nous ___ à Lyon.]] (habiter, imparfait)', o: ['[[habitions]]', '[[habitons]]', '[[habitais]]', '[[habitaient]]'], why: 'nous → -ions.' },
        { t: 'mc', q: 'Imparfait of [[être]] (ils):', o: ['[[ils étaient]]', '[[ils soyaient]]', '[[ils sontaient]]', '[[ils été]]'], why: 'Only être has its own stem: ét-.' },
        { t: 'mc', q: '[[je ___ (manger)]], imparfait:', o: ['[[mangeais]]', '[[mangais]]', '[[mangions]]', '[[mangerais]]'], why: 'Keep the e before a: mangeais.' },
        { t: 'mc', q: 'Which use is NOT typical of the imparfait?', o: ['A single completed event: “I bought a car yesterday”', 'Description: “the house was small”', 'Habit: “I used to swim”', 'Background: “it was raining”'], why: 'Single completed events take the passé composé.' },
        { t: 'mc', q: '“When I was little, I used to live in the country.” =', o: ['[[Quand j’étais petit, j’habitais à la campagne.]]', '[[Quand j’ai été petit, j’ai habité à la campagne.]]', '[[Quand je suis petit, j’habitais à la campagne.]]', '[[Quand j’étais petit, j’ai habité à la campagne.]]'], why: 'Both description and habit: imparfait.' },
        { t: 'mc', q: '[[Il y avait]] is the imparfait of…', o: ['[[il y a]]', '[[il va]]', '[[il avait]]', '[[il fait]]'], why: 'il y a → il y avait.' },
        { t: 'mc', q: 'Imparfait of [[commencer]] (tu):', o: ['[[tu commençais]]', '[[tu commencais]]', '[[tu commencions]]', '[[tu commenceais]]'], why: 'ç before a.' },
        { t: 'type', q: 'Imparfait: “Il (faire) très froid.”', a: ['Il faisait très froid.', 'Il faisait très froid', 'il faisait'], why: 'faisait.' },
        { t: 'order', q: 'Put in order: “At that time, there was no internet.”', a: 'À cette époque, il n’y avait pas d’internet.' }
      ]
    },
    {
      id: 'relatives-1', title: 'Joining ideas: qui, que, où · professions and transport', fr: 'Les pronoms relatifs', minutes: 30, book: 'L’atelier A2 · Unit 2',
      goals: ['Choose qui, que or où', 'Make the participle agree after que', 'Describe jobs and journeys in longer sentences'],
      blocks: [
        { t: 'h', text: 'Three relative pronouns' },
        { t: 'table', cols: ['Pronoun', 'Replaces', 'Followed by', 'Example'], kg: [3], rows: [['qui', 'the subject', 'a verb', 'C’est un métier qui me plaît.'], ['que (qu’)', 'the direct object', 'subject + verb', 'Le métier que je fais est stressant.'], ['où', 'a place or a time', 'subject + verb', 'La ville où j’habite est calme. Le jour où je suis arrivé…']] },
        { t: 'warn', title: 'où for time too', html: 'English says “the day <u>when</u>”. French says [[le jour où]], [[l’année où]], [[le moment où]]: [[Je me souviens du jour où j’ai reçu ma résidence permanente.]]' },
        { t: 'h', text: 'Agreement after que' },
        { t: 'p', html: 'In the passé composé with avoir, the participle agrees with a direct object placed <b>before</b> it, and que puts it before:' },
        { t: 'ex', items: [['La lettre que j’ai écrite.', 'The letter I wrote.', 'lettre (f) → écrite'], ['Les livres que tu as lus.', 'The books you read.', 'livres (m pl) → lus'], ['Les photos que nous avons prises.', 'The photos we took.', 'photos (f pl) → prises']] },
        { t: 'h', text: 'Jobs and transport' },
        { t: 'vocab', items: [['un métier', 'a trade, an occupation'], ['un emploi', 'a job', 'Québec also: une job (informal)'], ['un employeur', 'an employer'], ['un chauffeur', 'a driver'], ['un électricien / une électricienne', 'an electrician'], ['un plombier', 'a plumber'], ['un préposé aux bénéficiaires', 'an orderly / care aide', 'Québec'], ['le transport en commun', 'public transit'], ['un trajet', 'a journey, a commute'], ['une correspondance', 'a connection (transit)'], ['un billet / un titre de transport', 'a ticket'], ['une carte OPUS / Presto', 'transit cards in Montréal / Ontario']] },
        { t: 'dialog', title: 'Talking about a job', lines: [['Amina', 'Tu fais quel travail ?', 'What work do you do?'], ['Diego', 'Je suis chauffeur d’autobus. C’est un métier qui demande beaucoup de patience.', 'I’m a bus driver. It’s a job that requires a lot of patience.'], ['Amina', 'Et la ligne où tu travailles, elle est longue ?', 'And the line where you work, is it long?'], ['Diego', 'Oui, le trajet que je fais dure une heure et demie.', 'Yes, the route I do takes an hour and a half.'], ['Amina', 'Les gens que tu rencontres sont sympas ?', 'Are the people you meet nice?'], ['Diego', 'La plupart, oui !', 'Most of them, yes!']] }
      ],
      quiz: [
        { t: 'mc', q: 'C’est une collègue ___ travaille bien.', o: ['[[qui]]', '[[que]]', '[[où]]', '[[dont]]'], why: 'Followed by a verb: qui.' },
        { t: 'mc', q: 'C’est le bureau ___ je travaille.', o: ['[[où]]', '[[que]]', '[[qui]]', '[[quand]]'], why: 'A place: où.' },
        { t: 'mc', q: 'Le cours ___ je prends cette année est intéressant.', o: ['[[que]]', '[[qui]]', '[[dont]]', '[[quoi]]'], why: 'Followed by subject + verb, and prendre un cours has a direct object: que.' },
        { t: 'mc', q: '“the year when I arrived” =', o: ['[[l’année où je suis arrivé]]', '[[l’année quand je suis arrivé]]', '[[l’année que je suis arrivé]]', '[[l’année qui je suis arrivé]]'], why: 'Time: où.' },
        { t: 'mc', q: 'La voiture que j’ai ___ (acheter).', o: ['[[achetée]]', '[[acheté]]', '[[achetés]]', '[[achetées]]'], why: 'voiture (f) placed before → achetée.' },
        { t: 'mc', q: 'Les documents que vous avez ___ (envoyer).', o: ['[[envoyés]]', '[[envoyé]]', '[[envoyées]]', '[[envoyée]]'], why: 'documents (m pl) → envoyés.' },
        { t: 'mc', q: 'Which is correct?', o: ['[[Le film que j’ai vu.]]', '[[Le film qui j’ai vu.]]', '[[Le film j’ai vu.]]', '[[Le film où j’ai vu.]]'], why: 'que cannot be dropped.' },
        { t: 'type', q: 'Join with qui: “J’ai un ami. Il parle russe.”', a: ['J’ai un ami qui parle russe.', 'J’ai un ami qui parle russe'], why: 'il (subject) → qui.' },
        { t: 'order', q: 'Put in order: “The city where I live is calm.”', a: 'La ville où j’habite est calme.' }
      ]
    },
    {
      id: 'comparison', title: 'Comparing: plus, moins, aussi, autant · media', fr: 'La comparaison', minutes: 30, book: 'L’atelier A2 · Unit 3',
      goals: ['Compare adjectives, adverbs, nouns and verbs', 'Use meilleur and mieux correctly', 'Talk about media and social networks'],
      blocks: [
        { t: 'h', text: 'Four things you can compare' },
        { t: 'table', cols: ['What', 'more', 'less', 'as / as much', 'Example'], kg: [4], rows: [['adjective', 'plus … que', 'moins … que', 'aussi … que', 'La radio est moins chère que la télé.'], ['adverb', 'plus … que', 'moins … que', 'aussi … que', 'Il parle plus vite que moi.'], ['noun', 'plus de … que', 'moins de … que', 'autant de … que', 'J’ai autant de travail que toi.'], ['verb', '… plus que', '… moins que', '… autant que', 'Elle lit plus que lui.']], caption: 'After que use stressed pronouns: plus grand que moi, que toi, que lui, qu’elle, que nous, que vous, qu’eux.' },
        { t: 'h', text: 'Better: meilleur or mieux?' },
        { t: 'eli5', html: '[[meilleur]] is the comparative of the <b>adjective</b> bon (it describes a noun and agrees). [[mieux]] is the comparative of the <b>adverb</b> bien (it describes a verb and never changes). Test: can you say “good” in the sentence? → meilleur. “Well”? → mieux.' },
        { t: 'ex', items: [['Ce journal est meilleur que l’autre.', 'This newspaper is better than the other.', 'bon → meilleur'], ['Cette émission est meilleure.', 'This programme is better.', 'agrees'], ['Elle chante mieux que moi.', 'She sings better than me.', 'bien → mieux'], ['Je me sens mieux.', 'I feel better.'], ['C’est mieux comme ça.', 'It’s better like that.', 'with c’est, mieux is common']] },
        { t: 'h', text: 'Media and social networks' },
        { t: 'vocab', items: [['les médias (m)', 'the media'], ['l’actualité (f)', 'current events, the news'], ['les nouvelles (f)', 'the news'], ['un journal / un quotidien', 'a newspaper / a daily'], ['une émission', 'a (TV / radio) programme'], ['un balado', 'a podcast', 'Québec; France: un podcast'], ['un abonné / une abonnée', 'a subscriber, follower'], ['publier', 'to post, publish'], ['partager', 'to share'], ['une fausse nouvelle', 'a fake news story', 'also: une infox'], ['s’informer', 'to keep informed'], ['fiable', 'reliable']] },
        { t: 'dialog', title: 'How do you get the news?', lines: [['Paul', 'Tu t’informes comment, toi ?', 'How do you keep up with the news?'], ['Lina', 'Surtout sur les réseaux sociaux. C’est plus rapide que la télé.', 'Mostly on social media. It’s faster than TV.'], ['Paul', 'Oui, mais c’est moins fiable. Il y a plus de fausses nouvelles.', 'Yes, but it’s less reliable. There’s more fake news.'], ['Lina', 'C’est vrai. Toi, tu écoutes la radio ?', 'True. Do you listen to the radio?'], ['Paul', 'J’écoute des balados. Pour moi, c’est le meilleur moyen de comprendre l’actualité.', 'I listen to podcasts. For me it’s the best way to understand the news.']] }
      ],
      quiz: [
        { t: 'mc', q: 'Le métro est ___ rapide ___ le bus.', o: ['[[plus … que]]', '[[plus … de]]', '[[autant … que]]', '[[plus … comme]]'], why: 'Adjective: plus … que.' },
        { t: 'mc', q: 'J’ai ___ temps ___ toi. (as much)', o: ['[[autant de … que]]', '[[aussi de … que]]', '[[aussi … que]]', '[[autant … comme]]'], why: 'Nouns: autant de.' },
        { t: 'mc', q: 'Elle travaille ___ moi. (more than)', o: ['[[plus que]]', '[[plus de]]', '[[plus que je]]', '[[davantage de]]'], why: 'Verb + plus que + stressed pronoun.' },
        { t: 'mc', q: 'Ce restaurant est ___ que l’autre. (better)', o: ['[[meilleur]]', '[[mieux]]', '[[plus bon]]', '[[plus bien]]'], why: 'Describes a noun: meilleur.' },
        { t: 'mc', q: 'Il parle français ___ que moi. (better)', o: ['[[mieux]]', '[[meilleur]]', '[[plus bon]]', '[[plus bien]]'], why: 'Describes a verb: mieux.' },
        { t: 'mc', q: 'Cette solution est ___. (better, f)', o: ['[[meilleure]]', '[[meilleur]]', '[[mieux]]', '[[mieuse]]'], why: 'meilleur agrees: meilleure.' },
        { t: 'mc', q: 'In Québec, [[un balado]] is…', o: ['a podcast', 'a ball', 'a walk', 'a radio station'], why: 'France: un podcast.' },
        { t: 'type', q: 'Type “I feel better.”', a: ['Je me sens mieux.', 'Je me sens mieux'], why: 'se sentir + mieux (adverb).' },
        { t: 'order', q: 'Put in order: “It’s faster than TV.”', a: 'C’est plus rapide que la télé.' }
      ]
    },
    {
      id: 'imperative-pronouns', title: 'Imperative with pronouns · -oir verbs · formal questions', fr: 'L’impératif et les pronoms', minutes: 35, book: 'L’atelier A2 · Unit 3',
      goals: ['Place pronouns in positive and negative commands', 'Conjugate common -oir verbs', 'Ask formal questions with inversion'],
      blocks: [
        { t: 'h', text: 'Pronouns in commands' },
        { t: 'p', html: 'In a <b>positive</b> command, the pronoun goes <b>after</b> the verb, with a hyphen, and me / te become moi / toi. In a <b>negative</b> command, everything is normal: the pronoun goes before the verb.' },
        { t: 'table', cols: ['Positive', 'Negative'], kg: [0, 1], rows: [['Regarde-le !', 'Ne le regarde pas !'], ['Appelle-moi !', 'Ne m’appelle pas !'], ['Lève-toi !', 'Ne te lève pas !'], ['Achetez-les !', 'Ne les achetez pas !'], ['Vas-y !', 'N’y va pas !'], ['Prends-en !', 'N’en prends pas !']] },
        { t: 'ex', items: [['Ce message, envoie-le à tout le monde !', 'That message, send it to everyone!'], ['Ne le publie pas avant demain.', 'Don’t post it before tomorrow.'], ['Écoutez-moi bien.', 'Listen to me carefully.'], ['Dépêchez-vous !', 'Hurry up!']] },
        { t: 'h', text: 'Verbs ending in -oir' },
        { t: 'p', html: 'Most -oir verbs are irregular, but they’re some of the most useful verbs in French. You know devoir, pouvoir, vouloir, savoir; add these:' },
        { t: 'table', cols: ['', 'voir (see)', 'recevoir (receive)', 's’asseoir (sit down)'], kg: [1, 2, 3], rows: [['je', 'vois', 'reçois', 'm’assieds'], ['tu', 'vois', 'reçois', 't’assieds'], ['il / elle', 'voit', 'reçoit', 's’assied'], ['nous', 'voyons', 'recevons', 'nous asseyons'], ['vous', 'voyez', 'recevez', 'vous asseyez'], ['ils / elles', 'voient', 'reçoivent', 's’asseyent']], caption: 's’asseoir has a second accepted set of forms (je m’assois, nous nous assoyons). Asseyez-vous ! = Sit down, please.' },
        { t: 'tip', title: 'savoir vs connaître', html: '[[savoir]] = to know a fact, or how to do something: [[Je sais nager.]] [[Je sais où il habite.]] [[connaître]] = to know a person, a place, a work: [[Je connais Montréal.]] [[Tu connais Marie ?]]' },
        { t: 'h', text: 'Formal questions: inversion' },
        { t: 'p', html: 'In writing, in formal emails and in polite speech, invert the subject pronoun and the verb, with a hyphen. Add [[-t-]] between two vowels.' },
        { t: 'table', cols: ['Everyday', 'Formal (inversion)'], kg: [0, 1], rows: [['Vous pouvez m’aider ?', 'Pouvez-vous m’aider ?'], ['Il a reçu mon courriel ?', 'A-t-il reçu mon courriel ?'], ['Où est-ce que vous habitez ?', 'Où habitez-vous ?'], ['Ta sœur vient quand ?', 'Quand ta sœur vient-elle ?']], caption: 'With a noun subject, keep the noun and add the pronoun: Votre fils parle-t-il français ? Avoid inverting je (except a few short verbs: puis-je, dois-je, ai-je, suis-je).' },
        { t: 'dialog', title: 'An information desk', lines: [['Visiteur', 'Bonjour. Pourriez-vous me dire où se trouve la salle B ?', 'Hello. Could you tell me where room B is?'], ['Agente', 'Bien sûr. Prenez l’ascenseur et montez au deuxième étage.', 'Of course. Take the elevator up to the second floor.'], ['Visiteur', 'Dois-je montrer une pièce d’identité ?', 'Do I need to show ID?'], ['Agente', 'Oui, montrez-la au gardien, s’il vous plaît. Asseyez-vous en attendant.', 'Yes, show it to the guard, please. Sit down while you wait.']] }
      ],
      quiz: [
        { t: 'mc', q: '“Call me!” (tu) =', o: ['[[Appelle-moi !]]', '[[Appelle-me !]]', '[[Me appelle !]]', '[[Appelles-moi !]]'], why: 'Positive imperative: verb-moi.' },
        { t: 'mc', q: '“Don’t call me!” (tu) =', o: ['[[Ne m’appelle pas !]]', '[[N’appelle-moi pas !]]', '[[Ne appelle-moi pas !]]', '[[Appelle-moi pas !]]'], why: 'Negative: normal order.' },
        { t: 'mc', q: '“Go there!” (tu, aller + y) =', o: ['[[Vas-y !]]', '[[Va-y !]]', '[[Y va !]]', '[[Vais-y !]]'], why: 'The s comes back before y.' },
        { t: 'mc', q: '“Sit down, please.” (vous) =', o: ['[[Asseyez-vous, s’il vous plaît.]]', '[[Asseyez-toi.]]', '[[Vous asseyez.]]', '[[Assieds-vous.]]'], why: 's’asseoir → asseyez-vous.' },
        { t: 'mc', q: '[[Ils ___ beaucoup de courriels.]] (recevoir)', o: ['[[reçoivent]]', '[[recevent]]', '[[reçoient]]', '[[recoivent]]'], why: 'ils reçoivent.' },
        { t: 'mc', q: '“I know how to swim.” =', o: ['[[Je sais nager.]]', '[[Je connais nager.]]', '[[Je peux nager]] (= I am allowed)', '[[Je sais de nager.]]'], why: 'savoir + infinitive = know how to.' },
        { t: 'mc', q: '“Do you know Québec City?” =', o: ['[[Connaissez-vous Québec ?]]', '[[Savez-vous Québec ?]]', '[[Connais-vous Québec ?]]', '[[Vous savez Québec ?]]'], why: 'Places: connaître.' },
        { t: 'mc', q: 'Inversion of [[Il a fini ?]]', o: ['[[A-t-il fini ?]]', '[[A-il fini ?]]', '[[Il a-t-il fini ?]]', '[[Fini-t-il a ?]]'], why: 'Add -t- between two vowels.' },
        { t: 'type', q: 'Inversion: “Vous pouvez m’aider ?”', a: ['Pouvez-vous m’aider ?', 'Pouvez-vous m’aider'], why: 'Verb-pronoun.' },
        { t: 'order', q: 'Put in order: “Don’t post it before tomorrow.” (tu)', a: 'Ne le publie pas avant demain.' }
      ]
    },
    {
      id: 'coi', title: 'Lui and leur: indirect object pronouns · registers', fr: 'Les pronoms COI', minutes: 35, book: 'L’atelier A2 · Unit 4',
      goals: ['Tell direct and indirect objects apart', 'Use lui and leur', 'Switch between familiar, standard and formal French'],
      blocks: [
        { t: 'h', text: 'Direct or indirect?' },
        { t: 'p', html: 'An <b>indirect object</b> is a person introduced by <b>à</b>: [[parler à quelqu’un]], [[téléphoner à]], [[écrire à]], [[répondre à]], [[demander à]], [[donner à]], [[dire à]]. Replace it with [[lui]] (him / her) or [[leur]] (them).' },
        { t: 'table', cols: ['', 'Direct (no à)', 'Indirect (à + person)'], kg: [1, 2], rows: [['me, you, us', 'me, te, nous, vous', 'me, te, nous, vous'], ['him / her', 'le, la', 'lui'], ['them', 'les', 'leur']] },
        { t: 'ex', items: [['Je parle à mon patron. → Je lui parle.', 'I talk to my boss. → I talk to him.'], ['Tu téléphones à ta mère ? → Tu lui téléphones ?', 'Are you phoning your mother? → Are you phoning her?'], ['J’ai écrit à mes collègues. → Je leur ai écrit.', 'I wrote to my colleagues. → I wrote to them.'], ['Donne-lui ton numéro.', 'Give him your number.']] },
        { t: 'warn', title: 'English and French disagree', html: 'Some verbs are direct in English but indirect in French, and vice versa. Learn the French construction with the verb: [[téléphoner à]] (to phone someone), [[répondre à]] (answer someone), [[obéir à]]; but [[écouter quelqu’un]] (listen <u>to</u> someone), [[regarder]], [[attendre]], [[chercher]] are direct.' },
        { t: 'p', html: '[[leur]] the pronoun never takes an s. [[leurs]] with an s is the possessive adjective (leurs enfants).' },
        { t: 'h', text: 'Registers: how formal?' },
        { t: 'table', cols: ['Familiar (friends)', 'Standard', 'Formal (work, letters)'], kg: [0, 1, 2], rows: [['T’as vu ?', 'Tu as vu ?', 'Avez-vous vu ?'], ['Ça marche !', 'D’accord.', 'Entendu. / Très bien.'], ['Le boulot', 'Le travail', 'L’emploi / le poste'], ['Salut !', 'Bonjour.', 'Madame, Monsieur,'], ['C’est super cool !', 'C’est très bien.', 'C’est remarquable.']], caption: 'In the TCF, choose the register the task asks for: a message to a friend can be familiar; a letter to a company must be formal.' },
        { t: 'h', text: 'Skills and qualities' },
        { t: 'vocab', items: [['une compétence', 'a skill'], ['une qualité / un défaut', 'a strength / a weakness'], ['l’expérience (f)', 'experience'], ['un diplôme', 'a qualification, degree'], ['la formation', 'training, education'], ['être capable de', 'to be able to'], ['savoir travailler en équipe', 'to know how to work in a team'], ['être autonome', 'to be independent'], ['le sens des responsabilités', 'a sense of responsibility'], ['postuler (à un poste)', 'to apply (for a job)']] },
        { t: 'dialog', title: 'After a job interview', lines: [['Clémence', 'Alors, ton entrevue ?', 'So, your interview?'], ['Arjun', 'Bien, je pense. La directrice m’a posé beaucoup de questions.', 'Good, I think. The director asked me lots of questions.'], ['Clémence', 'Tu lui as parlé de ton expérience en Inde ?', 'Did you tell her about your experience in India?'], ['Arjun', 'Oui, et je lui ai montré mon portfolio.', 'Yes, and I showed her my portfolio.'], ['Clémence', 'Et les autres candidats ?', 'And the other candidates?'], ['Arjun', 'Elle va leur répondre la semaine prochaine. À moi aussi !', 'She’ll answer them next week. Me too!']] }
      ],
      quiz: [
        { t: 'mc', q: 'Je parle à Julie. → Je ___ parle.', o: ['[[lui]]', '[[la]]', '[[leur]]', '[[elle]]'], why: 'parler à + person → lui.' },
        { t: 'mc', q: 'J’écris à mes parents. → Je ___ écris.', o: ['[[leur]]', '[[les]]', '[[leurs]]', '[[lui]]'], why: 'à + plural person → leur (no s).' },
        { t: 'mc', q: 'J’attends Paul. → Je ___ attends.', o: ['[[l’]]', '[[lui]]', '[[leur]]', '[[le lui]]'], why: 'attendre is direct: le → l’.' },
        { t: 'mc', q: 'J’écoute mes enfants. → Je ___ écoute.', o: ['[[les]]', '[[leur]]', '[[lui]]', '[[leurs]]'], why: 'écouter is direct in French.' },
        { t: 'mc', q: '“Did you phone her?” =', o: ['[[Tu lui as téléphoné ?]]', '[[Tu l’as téléphoné ?]]', '[[Tu as lui téléphoné ?]]', '[[Tu la as téléphoné ?]]'], why: 'téléphoner à → lui, before avoir.' },
        { t: 'mc', q: '“Give them the key.” (tu) =', o: ['[[Donne-leur la clé.]]', '[[Donne-les la clé.]]', '[[Leur donne la clé.]]', '[[Donne-leurs la clé.]]'], why: 'Positive imperative: verb-leur.' },
        { t: 'mc', q: 'Which is formal?', o: ['[[Avez-vous reçu mon dossier ?]]', '[[T’as reçu mon dossier ?]]', '[[Tu l’as eu, mon dossier ?]]', '[[Ça marche, le dossier ?]]'], why: 'Vous + inversion.' },
        { t: 'mc', q: '[[le boulot]] is the familiar word for…', o: ['[[le travail]]', '[[le bureau]]', '[[le patron]]', '[[le salaire]]'], why: 'Familiar register.' },
        { t: 'type', q: 'Replace: “Je réponds à la cliente.” → Je …', a: ['lui réponds', 'je lui réponds', 'Je lui réponds.'], why: 'répondre à → lui.' },
        { t: 'order', q: 'Put in order: “I showed her my portfolio.”', a: 'Je lui ai montré mon portfolio.' }
      ]
    },
    {
      id: 'obligation-pp', title: 'Obligation and agreement of the past participle', fr: 'L’obligation', minutes: 35, book: 'L’atelier A2 · Unit 4',
      goals: ['Express obligation in several ways', 'Make past participles agree with être and with a preceding object', 'Talk about well-being at work'],
      blocks: [
        { t: 'h', text: 'Saying what is necessary' },
        { t: 'table', cols: ['Structure', 'Example', 'Note'], kg: [1], rows: [['devoir + inf.', 'Je dois finir ce rapport.', 'personal obligation'], ['il faut + inf.', 'Il faut arriver à l’heure.', 'general rule; impersonal'], ['il est nécessaire de + inf.', 'Il est nécessaire de réserver.', 'formal'], ['avoir besoin de', 'J’ai besoin de repos.', 'need'], ['il est interdit de + inf.', 'Il est interdit de fumer.', 'prohibition'], ['ne pas devoir / il ne faut pas', 'Il ne faut pas oublier.', 'must NOT']], caption: 'il faut que + subject + subjunctive comes in Stage 5.' },
        { t: 'warn', title: 'Two different negatives', html: '[[Il ne faut pas partir]] = you must not leave (it’s forbidden). To say “you don’t have to”, use [[ne pas être obligé de]] or [[il n’est pas nécessaire de]]: [[Vous n’êtes pas obligé de venir.]]' },
        { t: 'h', text: 'Past participle agreement: the three rules' },
        { t: 'table', cols: ['Rule', 'Example'], kg: [1], rows: [['1. With être: agree with the subject', 'Elles sont parties. Ma mère est née en 1960.'], ['2. With avoir: no agreement with the subject', 'Elles ont mangé.'], ['3. With avoir: agree with a direct object placed BEFORE', 'Ces lettres, je les ai écrites. La robe que j’ai achetée.']] },
        { t: 'eli5', html: 'With avoir, the participle is lazy: it only agrees if it can already “see” the object before it. [[J’ai acheté la robe]] (the robe comes after → no agreement). [[La robe que j’ai achetée]] or [[Je l’ai achetée]] (the robe comes before → agreement).' },
        { t: 'ex', items: [['Tu as vu mes clés ? — Oui, je les ai vues sur la table.', 'Have you seen my keys? — Yes, I saw them on the table.'], ['Quelle formation as-tu choisie ?', 'Which training did you choose?', 'quelle formation comes before'], ['Les collègues que j’ai rencontrés sont sympas.', 'The colleagues I met are nice.']] },
        { t: 'p', html: 'Mostly you can’t hear it, but some participles sound different: [[écrit / écrite]], [[pris / prise]], [[mis / mise]], [[fait / faite]], [[ouvert / ouverte]]. In speaking tasks, these are where examiners notice.' },
        { t: 'h', text: 'Well-being at work' },
        { t: 'vocab', items: [['le bien-être', 'well-being'], ['le stress', 'stress'], ['l’équilibre travail-famille (m)', 'work–life balance', 'Canada: conciliation travail-famille'], ['les horaires flexibles (m)', 'flexible hours'], ['le télétravail', 'remote work'], ['une pause', 'a break'], ['les congés (m)', 'time off, leave', 'Québec: les vacances'], ['un congé de maladie', 'sick leave'], ['épuisé(e)', 'exhausted']] },
        { t: 'dialog', title: 'New rules at the office', lines: [['Directeur', 'À partir de lundi, il faudra badger en arrivant.', 'From Monday, you’ll have to swipe your badge when you arrive.'], ['Employée', 'Est-ce qu’on doit aussi badger pour la pause ?', 'Do we also have to swipe for the break?'], ['Directeur', 'Non, vous n’êtes pas obligés. Mais il ne faut pas dépasser trente minutes.', 'No, you don’t have to. But you must not go over thirty minutes.'], ['Employée', 'Et le télétravail ?', 'And remote work?'], ['Directeur', 'Les règles que nous avons adoptées l’année dernière restent les mêmes.', 'The rules we adopted last year stay the same.']] }
      ],
      quiz: [
        { t: 'mc', q: '“You must not smoke here.” =', o: ['[[Il ne faut pas fumer ici.]]', '[[Vous n’êtes pas obligé de fumer ici.]]', '[[Il faut ne fumer pas ici.]]', '[[Vous ne devez fumer ici pas.]]'], why: 'il ne faut pas = must not.' },
        { t: 'mc', q: '“You don’t have to come.” =', o: ['[[Vous n’êtes pas obligé de venir.]]', '[[Il ne faut pas venir.]]', '[[Vous ne devez pas venir.]] (= must not)', '[[Il faut pas venir.]]'], why: 'ne pas être obligé de = not required.' },
        { t: 'mc', q: '[[Elles sont ___ (arriver) hier.]]', o: ['[[arrivées]]', '[[arrivé]]', '[[arrivés]]', '[[arrivée]]'], why: 'être: agree with elles.' },
        { t: 'mc', q: '[[Elles ont ___ (manger).]]', o: ['[[mangé]]', '[[mangées]]', '[[mangés]]', '[[mangée]]'], why: 'avoir: no agreement with the subject.' },
        { t: 'mc', q: '[[La lettre ? Je l’ai ___ (écrire).]]', o: ['[[écrite]]', '[[écrit]]', '[[écrits]]', '[[écrites]]'], why: 'l’ = la lettre, before avoir → écrite.' },
        { t: 'mc', q: '[[J’ai ___ (écrire) une lettre.]]', o: ['[[écrit]]', '[[écrite]]', '[[écrits]]', '[[écrites]]'], why: 'The object comes after: no agreement.' },
        { t: 'mc', q: '[[Les photos que tu as ___ (prendre).]]', o: ['[[prises]]', '[[pris]]', '[[prise]]', '[[prit]]'], why: 'photos (f pl) before → prises.' },
        { t: 'mc', q: '[[Il faut]] is followed by…', o: ['an infinitive (or que + subjunctive)', 'a past participle', 'à + infinitive', 'de + infinitive'], why: 'Il faut partir. Il faut que tu partes.' },
        { t: 'type', q: 'Agree: “Mes clés ? Je les ai (perdre).” → Je les ai …', a: ['perdues', 'Je les ai perdues.', 'je les ai perdues'], why: 'les = clés (f pl) before avoir.' },
        { t: 'order', q: 'Put in order: “You must arrive on time.” (il faut)', a: 'Il faut arriver à l’heure.' }
      ]
    },
    {
      id: 'y-negation', title: 'Y and en together · negation · adjective position', fr: 'Y, en et la négation', minutes: 35, book: 'L’atelier A2 · Unit 5',
      goals: ['Choose between y and en', 'Use ne … jamais / rien / personne / plus / que', 'Know adjectives that change meaning with position'],
      blocks: [
        { t: 'h', text: 'y or en?' },
        { t: 'table', cols: ['', 'y', 'en'], rows: [['replaces', 'à + thing / place (à, en, dans, chez…)', 'de + thing (du, de la, des, de), quantities'], ['example', '[[Tu penses à ton entrevue ? — Oui, j’y pense.]]', '[[Tu parles de ton entrevue ? — Oui, j’en parle.]]'], ['place', '[[Je vais à Gatineau. → J’y vais.]]', '[[Je reviens de Gatineau. → J’en reviens.]]']] },
        { t: 'warn', title: 'People are different', html: 'For <b>people</b>, don’t use y or en. With à → lui / leur (or à lui / à elle with some verbs: [[je pense à elle]]). With de → de lui / d’elle: [[Je parle de mon frère. → Je parle de lui.]]' },
        { t: 'vocab', title: 'Verbs with à and de', items: [['penser à', 'to think about'], ['s’intéresser à', 'to be interested in'], ['participer à', 'to take part in'], ['réfléchir à', 'to think over'], ['parler de', 'to talk about'], ['avoir besoin de', 'to need'], ['s’occuper de', 'to take care of'], ['se souvenir de', 'to remember']] },
        { t: 'h', text: 'Negations beyond pas' },
        { t: 'table', cols: ['Negative', 'Meaning', 'Example'], kg: [0, 2], rows: [['ne … jamais', 'never', 'Je ne fais jamais de sport.'], ['ne … plus', 'no longer', 'Il ne fume plus.'], ['ne … rien', 'nothing', 'Je n’ai rien compris.'], ['ne … personne', 'nobody', 'Je n’ai vu personne.'], ['ne … pas encore', 'not yet', 'Elle n’est pas encore arrivée.'], ['ne … que', 'only (not a negative!)', 'Je n’ai que cinq minutes.'], ['ne … ni … ni', 'neither … nor', 'Je ne bois ni thé ni café.']] },
        { t: 'p', html: 'In the passé composé, [[rien]] and [[jamais]] go before the participle ([[je n’ai rien vu]]) but [[personne]] goes after it ([[je n’ai vu personne]]). As subjects: [[Personne n’est venu.]] [[Rien n’est impossible.]]' },
        { t: 'h', text: 'Adjectives that change meaning' },
        { t: 'table', cols: ['Before the noun', 'After the noun'], kg: [0, 1], rows: [['un ancien collègue (a former colleague)', 'un meuble ancien (an antique piece of furniture)'], ['un grand homme (a great man)', 'un homme grand (a tall man)'], ['ma propre voiture (my own car)', 'une voiture propre (a clean car)'], ['mon cher ami (my dear friend)', 'un restaurant cher (an expensive restaurant)'], ['la dernière fois (the last time, final)', 'la semaine dernière (last week, the previous one)'], ['un pauvre homme (a poor man = unfortunate)', 'un homme pauvre (a poor man = no money)']] },
        { t: 'h', text: 'Sport' },
        { t: 'vocab', items: [['faire du sport', 'to do sport'], ['s’entraîner', 'to train, work out'], ['une équipe', 'a team'], ['un match / une partie', 'a game', 'Québec: une partie de hockey'], ['gagner / perdre', 'to win / to lose'], ['un entraîneur', 'a coach'], ['le handisport / le parasport', 'disability sport'], ['les Jeux olympiques / paralympiques', 'the Olympic / Paralympic Games']] }
      ],
      quiz: [
        { t: 'mc', q: 'Tu penses à tes vacances ? — Oui, j’___ pense.', o: ['[[y]]', '[[en]]', '[[lui]]', '[[les]]'], why: 'penser à + thing → y.' },
        { t: 'mc', q: 'Tu as besoin de ton passeport ? — Oui, j’___ ai besoin.', o: ['[[en]]', '[[y]]', '[[le]]', '[[lui]]'], why: 'avoir besoin de → en.' },
        { t: 'mc', q: 'Tu parles de ta sœur ? — Oui, je parle ___.', o: ['[[d’elle]]', '[[en]]', '[[y]]', '[[la]]'], why: 'Person with de: de + stressed pronoun.' },
        { t: 'mc', q: '“I saw nobody.” =', o: ['[[Je n’ai vu personne.]]', '[[Je n’ai personne vu.]]', '[[Je n’ai pas vu personne.]]', '[[Personne je n’ai vu.]]'], why: 'personne after the participle, no pas.' },
        { t: 'mc', q: '“I didn’t understand anything.” =', o: ['[[Je n’ai rien compris.]]', '[[Je n’ai compris rien.]]', '[[Je n’ai pas rien compris.]]', '[[Je ne rien ai compris.]]'], why: 'rien before the participle.' },
        { t: 'mc', q: '[[Je n’ai que dix dollars.]] means…', o: ['I only have ten dollars.', 'I don’t have ten dollars.', 'I have no dollars.', 'I have more than ten dollars.'], why: 'ne … que = only.' },
        { t: 'mc', q: '“He doesn’t smoke any more.” =', o: ['[[Il ne fume plus.]]', '[[Il ne fume jamais.]]', '[[Il ne fume pas plus.]]', '[[Il fume ne plus.]]'], why: 'ne … plus.' },
        { t: 'mc', q: '[[mon ancien patron]] means…', o: ['my former boss', 'my old (elderly) boss', 'my antique boss', 'my ancient boss'], why: 'ancien before the noun = former.' },
        { t: 'mc', q: '[[une voiture propre]] means…', o: ['a clean car', 'my own car', 'a proper car', 'a private car'], why: 'propre after = clean; before = own.' },
        { t: 'type', q: 'Negative with ne … jamais: “Je bois du café.”', a: ['Je ne bois jamais de café.', 'Je ne bois jamais de café'], why: 'du → de after the negative.' }
      ]
    },
    {
      id: 'superlative-adverbs', title: 'The best: superlatives, -ment adverbs and lequel', fr: 'Le superlatif et les adverbes', minutes: 35, book: 'L’atelier A2 · Unit 6',
      goals: ['Form superlatives', 'Turn adjectives into adverbs', 'Ask lequel / laquelle', 'Talk about art and emotions'],
      blocks: [
        { t: 'h', text: 'The superlative' },
        { t: 'p', html: '[[le / la / les + plus / moins + adjective]] — and “in” after a superlative is [[de]].' },
        { t: 'ex', items: [['C’est la ville la plus froide du Canada.', 'It’s the coldest city in Canada.', 'adjective after the noun: repeat the article'], ['C’est le plus grand musée de la ville.', 'It’s the biggest museum in the city.', 'BAGS adjective: before the noun'], ['C’est le meilleur film de l’année.', 'It’s the best film of the year.'], ['C’est elle qui chante le mieux.', 'She’s the one who sings best.', 'adverb: always le mieux'], ['C’est le moins cher.', 'It’s the cheapest.']] },
        { t: 'h', text: 'Adverbs in -ment' },
        { t: 'table', cols: ['Adjective ends in…', 'Rule', 'Example'], kg: [2], rows: [['a consonant', 'feminine + ment', 'lent → lentement, heureux → heureusement'], ['a vowel', 'masculine + ment', 'vrai → vraiment, poli → poliment'], ['-ant', '-amment', 'courant → couramment'], ['-ent', '-emment (sounds “amment”)', 'récent → récemment, évident → évidemment']], caption: 'Irregular: bon → bien, mauvais → mal, gentil → gentiment, bref → brièvement. Adverbs usually follow the verb: Il parle couramment.' },
        { t: 'h', text: 'Which one? lequel' },
        { t: 'table', cols: ['', 'singular', 'plural'], kg: [1, 2], rows: [['masculine', 'lequel', 'lesquels'], ['feminine', 'laquelle', 'lesquelles']] },
        { t: 'ex', items: [['Il y a deux expositions. Laquelle veux-tu voir ?', 'There are two exhibitions. Which one do you want to see?'], ['Lequel de ces tableaux préfères-tu ?', 'Which of these paintings do you prefer?'], ['Qui a peint ce tableau ?', 'Who painted this picture?'], ['Qu’est-ce qui t’intéresse ?', 'What interests you?', 'qu’est-ce qui = what (subject)']] },
        { t: 'h', text: 'Art and emotions' },
        { t: 'vocab', items: [['une exposition', 'an exhibition'], ['un tableau', 'a painting'], ['une œuvre', 'a work (of art)'], ['un artiste', 'an artist'], ['émouvant(e)', 'moving'], ['impressionnant(e)', 'impressive'], ['ennuyeux / ennuyeuse', 'boring', 'Québec also: plate (informal)'], ['ça me plaît', 'I like it'], ['ressentir', 'to feel'], ['la joie / la tristesse', 'joy / sadness'], ['la colère / la peur', 'anger / fear'], ['être ému(e)', 'to be moved']] },
        { t: 'dialog', title: 'At the museum', lines: [['Rose', 'Quel est ton tableau préféré ?', 'What’s your favourite painting?'], ['Félix', 'Celui-ci. C’est le plus émouvant de l’exposition.', 'This one. It’s the most moving in the exhibition.'], ['Rose', 'Vraiment ? Moi, je le trouve un peu triste.', 'Really? I find it a bit sad.'], ['Félix', 'Justement : il exprime parfaitement la solitude.', 'Exactly: it expresses loneliness perfectly.'], ['Rose', 'Et la sculpture, là-bas ?', 'And the sculpture over there?'], ['Félix', 'Laquelle ? La rouge ? Elle est impressionnante !', 'Which one? The red one? It’s impressive!']] }
      ],
      quiz: [
        { t: 'mc', q: '“the tallest building in Toronto” =', o: ['[[le plus haut immeuble de Toronto]]', '[[le plus haut immeuble dans Toronto]]', '[[le immeuble le plus haut en Toronto]]', '[[l’immeuble plus haut que Toronto]]'], why: 'Superlative + de.' },
        { t: 'mc', q: '“the most interesting book” =', o: ['[[le livre le plus intéressant]]', '[[le plus livre intéressant]]', '[[le livre plus intéressant]]', '[[le livre le intéressant plus]]'], why: 'Adjective after the noun: repeat le.' },
        { t: 'mc', q: '“the best idea” =', o: ['[[la meilleure idée]]', '[[la plus bonne idée]]', '[[la mieux idée]]', '[[la idée meilleure]]'], why: 'bon → le meilleur.' },
        { t: 'mc', q: 'Adverb from [[lent]]:', o: ['[[lentement]]', '[[lentment]]', '[[lentamment]]', '[[lentemment]]'], why: 'Feminine lente + ment.' },
        { t: 'mc', q: 'Adverb from [[courant]]:', o: ['[[couramment]]', '[[courantement]]', '[[couremment]]', '[[couramant]]'], why: '-ant → -amment.' },
        { t: 'mc', q: 'Adverb from [[évident]]:', o: ['[[évidemment]]', '[[évidamment]]', '[[évidentement]]', '[[évidament]]'], why: '-ent → -emment.' },
        { t: 'mc', q: 'Two jackets: “Which one do you want?” ___ veux-tu ?', o: ['[[Laquelle]]', '[[Lequel]]', '[[Quelle]]', '[[Lesquelles]]'], why: 'une veste: feminine singular.' },
        { t: 'mc', q: '“What interests you?” =', o: ['[[Qu’est-ce qui t’intéresse ?]]', '[[Qu’est-ce que t’intéresse ?]]', '[[Quoi t’intéresse ?]]', '[[Qui t’intéresse ?]] (= who)'], why: 'Subject “what” = qu’est-ce qui.' },
        { t: 'type', q: 'Adverb from [[vrai]]:', a: ['vraiment'], why: 'Vowel: masculine + ment.' },
        { t: 'order', q: 'Put in order: “It is the coldest city in Canada.”', a: 'C’est la ville la plus froide du Canada.' }
      ]
    },
    {
      id: 'pc-vs-imparfait', title: 'Passé composé vs imparfait', fr: 'Passé composé ou imparfait ?', minutes: 40, book: 'L’atelier A2 · Unit 7',
      goals: ['Choose the right past tense', 'Tell a story with background and events', 'Recognise the tense from signal words'],
      blocks: [
        { t: 'h', text: 'The film metaphor' },
        { t: 'eli5', html: 'A story in the past is a film. The <b>imparfait</b> is the setting: the weather, the place, how people felt, what was going on, what used to happen. The <b>passé composé</b> is the plot: each new thing that happens, one after the other. Ask: <i>Is this a new event that moves the story forward?</i> Yes → passé composé. No, it’s background → imparfait.' },
        { t: 'table', cols: ['Imparfait (background)', 'Passé composé (events)'], rows: [['description: [[Il faisait beau.]]', 'a completed action: [[J’ai pris le train.]]'], ['in progress: [[Je dormais…]]', 'interrupting: [[… quand le téléphone a sonné.]]'], ['habit: [[Le dimanche, nous allions au parc.]]', 'one time: [[Dimanche dernier, nous sommes allés au parc.]]'], ['states: [[J’avais peur.]]', 'a change: [[Tout à coup, j’ai eu peur.]]'], ['how long it lasted — not specified', 'limited duration: [[J’ai vécu trois ans à Paris.]]']] },
        { t: 'h', text: 'Signal words' },
        { t: 'table', cols: ['Often imparfait', 'Often passé composé'], kg: [0, 1], rows: [['d’habitude, souvent, tous les jours', 'un jour, soudain, tout à coup'], ['autrefois, à cette époque', 'hier, la semaine dernière, en 2020'], ['pendant que (while)', 'd’abord, ensuite, puis, enfin'], ['quand j’étais jeune', 'pendant trois ans (finished period)']] },
        { t: 'h', text: 'A story, step by step' },
        { t: 'ex', items: [['C’était un samedi de janvier.', 'It was a Saturday in January.', 'setting: imparfait'], ['Il neigeait et il faisait moins quinze.', 'It was snowing and it was minus fifteen.', 'setting'], ['J’attendais l’autobus depuis vingt minutes.', 'I had been waiting for the bus for twenty minutes.', 'in progress'], ['Tout à coup, une voiture s’est arrêtée.', 'Suddenly a car stopped.', 'event'], ['C’était ma voisine. Elle m’a proposé de m’emmener.', 'It was my neighbour. She offered me a lift.', 'description + event'], ['Je suis monté et nous sommes partis.', 'I got in and we left.', 'events']] },
        { t: 'warn', title: 'One verb, two meanings', html: 'Some verbs change meaning: [[je savais]] (I knew) / [[j’ai su]] (I found out); [[je connaissais]] (I knew someone) / [[j’ai connu]] (I met, got to know); [[je devais partir]] (I was supposed to leave) / [[j’ai dû partir]] (I had to leave, and did).' },
        { t: 'h', text: 'Style and family' },
        { t: 'vocab', items: [['la mode', 'fashion'], ['un style', 'a style'], ['être à la mode', 'to be in fashion'], ['s’habiller', 'to dress'], ['élégant(e) / décontracté(e)', 'elegant / casual'], ['les beaux-parents (m)', 'parents-in-law'], ['le beau-frère / la belle-sœur', 'brother- / sister-in-law'], ['les petits-enfants (m)', 'grandchildren'], ['une famille recomposée', 'a blended family'], ['élever des enfants', 'to raise children']] }
      ],
      quiz: [
        { t: 'mc', q: '[[Quand je suis arrivé, il ___ (pleuvoir).]]', o: ['[[pleuvait]]', '[[a plu]]', '[[pleut]]', '[[pleuvra]]'], why: 'Background: imparfait.' },
        { t: 'mc', q: '[[Je regardais la télé quand mon frère ___ (entrer).]]', o: ['[[est entré]]', '[[entrait]]', '[[a entré]]', '[[entre]]'], why: 'An event interrupting: passé composé (with être).' },
        { t: 'mc', q: '[[Quand j’étais enfant, je ___ (aller) à l’école à pied.]]', o: ['[[allais]]', '[[suis allé]]', '[[vais]]', '[[irai]]'], why: 'A habit: imparfait.' },
        { t: 'mc', q: '[[Hier, je ___ (aller) chez le dentiste.]]', o: ['[[suis allé]]', '[[allais]]', '[[vais]]', '[[ai allé]]'], why: 'A single completed event: passé composé.' },
        { t: 'mc', q: '[[J’___ (vivre) trois ans à Paris, puis je suis venu ici.]]', o: ['[[ai vécu]]', '[[vivais]]', '[[vis]]', '[[avais vécu]] (here)'], why: 'Finished, limited period: passé composé.' },
        { t: 'mc', q: '[[Pendant que je ___ (cuisiner), le téléphone a sonné.]]', o: ['[[cuisinais]]', '[[ai cuisiné]]', '[[cuisine]]', '[[cuisinerai]]'], why: 'pendant que = while: an action in progress → imparfait.' },
        { t: 'mc', q: '[[Tout à coup]] usually introduces…', o: ['the passé composé', 'the imparfait', 'the future', 'the present only'], why: 'Suddenly = an event.' },
        { t: 'mc', q: '[[J’ai su la nouvelle hier.]] means…', o: ['I found out the news yesterday.', 'I knew the news yesterday.', 'I knew how to make news.', 'I will know tomorrow.'], why: 'savoir in the PC = found out.' },
        { t: 'mc', q: '[[Il ___ beau, alors nous ___.]] (faire, sortir)', o: ['[[faisait … sommes sortis]]', '[[a fait … sortions]]', '[[faisait … sortions]]', '[[a fait … avons sorti]]'], why: 'Background (imparfait) + event (passé composé with être).' },
        { t: 'order', q: 'Put in order: “Suddenly a car stopped.”', a: 'Tout à coup, une voiture s’est arrêtée.' }
      ]
    },
    {
      id: 'cause-quantity', title: 'Because and so: cause and consequence · indefinites', fr: 'La cause et la conséquence', minutes: 35, book: 'L’atelier A2 · Unit 7',
      goals: ['Give reasons with parce que, car, comme, grâce à, à cause de', 'Express results with donc, alors, c’est pourquoi', 'Use quelques, plusieurs, chaque, aucun, tout'],
      blocks: [
        { t: 'h', text: 'Giving a cause' },
        { t: 'table', cols: ['Word', 'Use', 'Example'], kg: [2], rows: [['parce que', 'answers pourquoi', 'Je suis en retard parce que le métro est en panne.'], ['car', 'written, formal; never at the start', 'Je ne viendrai pas, car je suis malade.'], ['comme', 'at the start of the sentence', 'Comme il pleuvait, nous sommes restés à la maison.'], ['puisque', 'a cause both people know', 'Puisque tu es là, aide-moi.'], ['grâce à + noun', 'positive cause', 'J’ai trouvé un emploi grâce à mon réseau.'], ['à cause de + noun', 'negative cause', 'Le vol est annulé à cause de la tempête.']] },
        { t: 'h', text: 'Giving a result' },
        { t: 'table', cols: ['Word', 'Register', 'Example'], kg: [2], rows: [['donc', 'neutral', 'Il neige, donc les écoles sont fermées.'], ['alors', 'speech', 'J’étais fatigué, alors je me suis couché.'], ['c’est pourquoi', 'neutral / written', 'Je veux immigrer, c’est pourquoi j’apprends le français.'], ['par conséquent', 'formal', 'Les prix ont augmenté ; par conséquent, les ventes ont baissé.']] },
        { t: 'tip', title: 'For the TCF', html: 'Examiners reward a range of linking words. Instead of using parce que five times, vary: comme, car, grâce à, à cause de, donc, c’est pourquoi. Each one shows a different structure.' },
        { t: 'h', text: 'How many? Indefinite words' },
        { t: 'table', cols: ['Word', 'Meaning', 'Example'], kg: [0, 2], rows: [['quelques', 'a few', 'quelques amis'], ['plusieurs', 'several', 'plusieurs fois'], ['chaque', 'each, every (singular)', 'chaque jour'], ['tout / toute / tous / toutes', 'all, every', 'tous les jours, toute la journée'], ['aucun(e) … ne / ne … aucun(e)', 'no, not a single', 'Je n’ai aucune idée. Aucun élève n’est venu.'], ['certains / certaines', 'some (certain ones)', 'Certains pensent que…'], ['la plupart (de)', 'most', 'La plupart des gens travaillent.']], caption: 'tous as a pronoun: the s is heard: Ils sont tous venus (“tooss”).' },
        { t: 'dialog', title: 'An exhibition that went wrong', lines: [['Louise', 'Tu es allé à l’exposition gratuite samedi ?', 'Did you go to the free exhibition on Saturday?'], ['Malik', 'Oui, mais il y avait tellement de monde que je n’ai vu que quelques œuvres.', 'Yes, but there were so many people that I only saw a few works.'], ['Louise', 'C’est dommage ! Pourquoi ?', 'That’s a shame! Why?'], ['Malik', 'Comme c’était gratuit, tout le monde est venu. Et à cause de la pluie, personne ne voulait sortir !', 'Since it was free, everyone came. And because of the rain, nobody wanted to leave!'], ['Louise', 'Donc tu vas y retourner ?', 'So are you going back?'], ['Malik', 'Oui, plusieurs amis m’ont conseillé d’y aller un mardi matin.', 'Yes, several friends advised me to go on a Tuesday morning.']] }
      ],
      quiz: [
        { t: 'mc', q: '___ il faisait froid, j’ai mis mon manteau.', o: ['[[Comme]]', '[[Car]]', '[[Parce que]]', '[[Donc]]'], why: 'At the start of the sentence, comme is the natural choice (parce que is possible but less elegant, and here it would need elision: parce qu’il). Car and donc never start a sentence like this.' },
        { t: 'mc', q: 'J’ai réussi ___ ton aide. (positive)', o: ['[[grâce à]]', '[[à cause de]]', '[[parce que]]', '[[car]]'], why: 'grâce à + noun, positive.' },
        { t: 'mc', q: 'Le match est annulé ___ la pluie.', o: ['[[à cause de]]', '[[grâce à]]', '[[parce que]]', '[[comme]]'], why: 'Negative cause + noun.' },
        { t: 'mc', q: 'Which word is NOT used for a result?', o: ['[[puisque]]', '[[donc]]', '[[c’est pourquoi]]', '[[par conséquent]]'], why: 'puisque gives a cause.' },
        { t: 'mc', q: '“I have no idea.” =', o: ['[[Je n’ai aucune idée.]]', '[[Je n’ai pas aucune idée.]]', '[[Je n’ai aucun idée.]]', '[[J’ai aucune pas idée.]]'], why: 'idée is feminine: aucune, no pas.' },
        { t: 'mc', q: '“every day” =', o: ['[[tous les jours]] or [[chaque jour]]', '[[tout les jours]]', '[[chaque jours]]', '[[toutes les jours]]'], why: 'jour: masculine plural → tous; chaque + singular.' },
        { t: 'mc', q: '“most people” =', o: ['[[la plupart des gens]]', '[[la plupart de gens]]', '[[le plus des gens]]', '[[la plupart les gens]]'], why: 'la plupart des + plural noun.' },
        { t: 'mc', q: 'Where can [[car]] NOT go?', o: ['At the start of a sentence', 'In the middle of a sentence', 'In formal writing', 'After a comma'], why: 'Car joins two clauses; it can’t open the sentence.' },
        { t: 'type', q: 'Type “several times”', a: ['plusieurs fois'], why: 'plusieurs: always plural.' },
        { t: 'order', q: 'Put in order: “I want to immigrate, that’s why I’m learning French.”', a: 'Je veux immigrer, c’est pourquoi j’apprends le français.', fixed: true }
      ]
    },
    {
      id: 'condition-a2', title: 'If…: si + present, the polite conditional · housing and services', fr: 'La condition', minutes: 35, book: 'L’atelier A2 · Unit 8',
      goals: ['Make real conditions with si', 'Use the conditional for politeness and wishes', 'Use imperative with indirect pronouns', 'Talk about housing and volunteering'],
      blocks: [
        { t: 'h', text: 'Real conditions: si + present' },
        { t: 'table', cols: ['si + …', 'then …', 'Example'], kg: [2], rows: [['present', 'present', 'Si tu as le temps, tu peux m’aider.'], ['present', 'future', 'S’il fait beau, nous irons au parc.'], ['present', 'imperative', 'Si tu as faim, mange !']], caption: 'Never the future after si (in this meaning): S’il pleut demain… not “s’il pleuvra”. si + il → s’il, but si + elle stays.' },
        { t: 'h', text: 'The conditional: polite and wishing' },
        { t: 'p', html: 'Form: <b>future stem + imparfait endings</b> (-ais, -ais, -ait, -ions, -iez, -aient). You already know [[je voudrais]] and [[pourriez-vous]].' },
        { t: 'table', cols: ['', 'vouloir', 'pouvoir', 'aimer'], kg: [1, 2, 3], rows: [['je', 'voudrais', 'pourrais', 'aimerais'], ['tu', 'voudrais', 'pourrais', 'aimerais'], ['il / elle', 'voudrait', 'pourrait', 'aimerait'], ['nous', 'voudrions', 'pourrions', 'aimerions'], ['vous', 'voudriez', 'pourriez', 'aimeriez'], ['ils / elles', 'voudraient', 'pourraient', 'aimeraient']] },
        { t: 'ex', items: [['Je voudrais un rendez-vous, s’il vous plaît.', 'I would like an appointment, please.'], ['Pourriez-vous m’envoyer le formulaire ?', 'Could you send me the form?'], ['J’aimerais travailler dans la santé.', 'I would like to work in health care.'], ['Tu devrais te reposer.', 'You should rest.', 'devoir in the conditional = advice'], ['Ce serait parfait.', 'That would be perfect.']] },
        { t: 'widget', name: 'conj', verbs: 'vouloir,pouvoir,devoir,être,avoir', tense: 'conditionnel' },
        { t: 'h', text: 'Imperative with lui and leur' },
        { t: 'ex', items: [['Téléphone-lui !', 'Phone him / her!'], ['Ne lui téléphone pas !', 'Don’t phone him / her!'], ['Expliquez-leur la situation.', 'Explain the situation to them.'], ['Rendez-moi service : aidez-moi à porter ça.', 'Do me a favour: help me carry this.']] },
        { t: 'h', text: 'Verbs like rendre' },
        { t: 'p', html: 'Regular -re verbs: je rends, tu rends, il rend, nous rendons, vous rendez, ils rendent; passé composé [[j’ai rendu]]. Same: [[attendre]], [[entendre]], [[répondre]], [[vendre]], [[perdre]], [[descendre]]. Useful: [[rendre service à quelqu’un]] (to do someone a favour), [[rendre visite à quelqu’un]] (to visit someone).' },
        { t: 'h', text: 'Housing and volunteering' },
        { t: 'vocab', items: [['un bail', 'a lease'], ['signer un bail', 'to sign a lease'], ['le dépôt de garantie', 'the security deposit', 'note: in Québec, landlords generally may not require one'], ['meublé(e)', 'furnished'], ['chauffé(e), éclairé(e)', 'heating, electricity included', 'Québec ads'], ['un voisin / une voisine', 'a neighbour'], ['le bénévolat', 'volunteering'], ['un bénévole / une bénévole', 'a volunteer'], ['un organisme communautaire', 'a community organisation'], ['s’engager', 'to get involved'], ['une banque alimentaire', 'a food bank']] },
        { t: 'dialog', title: 'Calling about an apartment', lines: [['Ahmed', 'Bonjour, je vous appelle pour l’annonce du 4 ½. Il est encore disponible ?', 'Hello, I’m calling about the ad for the 4½. Is it still available?'], ['Propriétaire', 'Oui. Si vous voulez, vous pouvez le visiter demain.', 'Yes. If you want, you can visit it tomorrow.'], ['Ahmed', 'Ce serait parfait. Est-ce qu’il est chauffé ?', 'That would be perfect. Is heating included?'], ['Propriétaire', 'Oui, chauffé et éclairé. Si vous êtes intéressé, apportez une pièce d’identité.', 'Yes, heating and electricity. If you’re interested, bring ID.'], ['Ahmed', 'D’accord. Pourriez-vous m’envoyer l’adresse par texto ?', 'OK. Could you send me the address by text?']] }
      ],
      quiz: [
        { t: 'mc', q: 'S’il ___ demain, je resterai à la maison.', o: ['[[pleut]]', '[[pleuvra]]', '[[pleuvait]]', '[[pleuvrait]]'], why: 'si + present.' },
        { t: 'mc', q: 'Si tu viens, nous ___ au cinéma.', o: ['[[irons]]', '[[irions]]', '[[allions]]', '[[sommes allés]]'], why: 'si + present → future.' },
        { t: 'mc', q: 'Polite: “Could you help me?” =', o: ['[[Pourriez-vous m’aider ?]]', '[[Pouvez-vous m’aidez ?]]', '[[Pourrez-vous m’aider ?]] (future)', '[[Vous pourriez m’aidiez ?]]'], why: 'Conditional: pourriez.' },
        { t: 'mc', q: '“You should rest.” (tu) =', o: ['[[Tu devrais te reposer.]]', '[[Tu dois te reposer.]] (= must)', '[[Tu devras te reposer.]]', '[[Tu devais te reposer.]]'], why: 'devoir in the conditional = should.' },
        { t: 'mc', q: '[[nous ___ (aimer)]], conditionnel:', o: ['[[aimerions]]', '[[aimions]]', '[[aimerons]]', '[[aimeriez]]'], why: 'Future stem aimer- + ions.' },
        { t: 'mc', q: '“Phone her!” (tu) =', o: ['[[Téléphone-lui !]]', '[[Téléphone-la !]]', '[[Lui téléphone !]]', '[[Téléphones-lui !]]'], why: 'téléphoner à → lui, after the verb.' },
        { t: 'mc', q: '[[J’ai ___ visite à ma tante.]] (rendre)', o: ['[[rendu]]', '[[rendé]]', '[[rendi]]', '[[rendus]]'], why: '-re verbs → -u.' },
        { t: 'mc', q: 'In Québec rental ads, [[chauffé]] means…', o: ['heating is included', 'the apartment is hot', 'it has a fireplace', 'it’s south-facing'], why: 'chauffé, éclairé = heating, electricity included.' },
        { t: 'type', q: 'Type “That would be perfect.”', a: ['Ce serait parfait.', 'Ce serait parfait', 'Ça serait parfait.', 'Ça serait parfait'], why: 'être in the conditional: serait.' },
        { t: 'order', q: 'Put in order: “If you have time, you can help me.”', a: 'Si tu as le temps, tu peux m’aider.' }
      ]
    }
  ]
});
