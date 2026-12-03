/* Stage 3 — A1 · Everyday life (L’atelier A1: units 5–8) */
window.COURSE = window.COURSE || { stages: [] };

window.COURSE.stages.push({
  n: 3, title: 'Everyday life', fr: 'La vie quotidienne', level: 'A1',
  blurb: 'Shop for clothes, tell what you did (passé composé), describe your routine, your work, your family and your home, talk about health, and give simple opinions. Object pronouns, imperative, depuis.',
  lessons: [
    {
      id: 'clothes', title: 'Clothes, shopping and big numbers', fr: 'Les vêtements', minutes: 30, book: 'L’atelier A1 · Unit 5',
      goals: ['Name clothes and describe them', 'Buy clothes in a shop', 'Use mettre and porter', 'Count to a million'],
      blocks: [
        { t: 'h', text: 'Clothes' },
        { t: 'vocab', items: [['un pantalon', 'trousers, pants', 'singular in French!'], ['un jean', 'jeans'], ['une chemise', 'a shirt'], ['un t-shirt', 'a T-shirt'], ['une robe', 'a dress'], ['une jupe', 'a skirt'], ['un pull', 'a sweater', 'in Québec: un chandail'], ['une veste', 'a jacket'], ['un manteau', 'a coat'], ['des chaussures (f)', 'shoes'], ['des bottes (f)', 'boots'], ['des chaussettes (f)', 'socks'], ['une tuque', 'a winter hat (beanie)', 'Canada; in France: un bonnet'], ['des gants (m)', 'gloves'], ['des mitaines (f)', 'mittens', 'Canada; in France: des moufles']] },
        { t: 'h', text: 'Mettre and porter' },
        { t: 'p', html: '[[porter]] = to wear (regular -er). [[mettre]] = to put, to put on (irregular).' },
        { t: 'table', cols: ['', 'mettre'], kg: [1], rows: [['je', 'mets'], ['tu', 'mets'], ['il / elle / on', 'met'], ['nous', 'mettons'], ['vous', 'mettez'], ['ils / elles', 'mettent']] },
        { t: 'ex', items: [['Aujourd’hui, je porte un jean et un pull.', 'Today I’m wearing jeans and a sweater.'], ['Il fait froid : mets ton manteau !', 'It’s cold: put your coat on!'], ['Elle met la table.', 'She sets the table.']] },
        { t: 'h', text: 'In a clothes shop' },
        { t: 'dialog', title: 'At the store', lines: [['Vendeuse', 'Bonjour, je peux vous aider ?', 'Hello, can I help you?'], ['Client', 'Oui, je cherche un manteau d’hiver.', 'Yes, I’m looking for a winter coat.'], ['Vendeuse', 'Vous faites quelle taille ?', 'What size are you?'], ['Client', 'Je fais du M, je crois. Je peux l’essayer ?', 'I’m an M, I think. Can I try it on?'], ['Vendeuse', 'Bien sûr, les cabines sont au fond.', 'Of course, the fitting rooms are at the back.'], ['Client', 'Il est un peu grand. Vous l’avez en S ?', 'It’s a bit big. Do you have it in S?'], ['Vendeuse', 'Oui, voilà. Il coûte deux cent cinquante dollars.', 'Yes, here you are. It costs two hundred and fifty dollars.'], ['Client', 'Je le prends. Je peux payer par carte ?', 'I’ll take it. Can I pay by card?']] },
        { t: 'vocab', items: [['chercher', 'to look for', 'no “for”: chercher un manteau'], ['essayer', 'to try (on)'], ['la taille', 'the size (clothes)'], ['la pointure', 'the size (shoes)'], ['la cabine d’essayage', 'the fitting room'], ['trop grand / trop petit', 'too big / too small'], ['payer par carte / en espèces', 'to pay by card / in cash', 'in Québec: payer comptant'], ['en solde', 'on sale']] },
        { t: 'tip', title: 'In Canada', html: 'In Québec, [[magasiner]] = to go shopping (France: faire du shopping, faire les magasins). Prices in shops don’t include taxes (TPS + TVQ in Québec), which are added at the till.' },
        { t: 'h', text: 'Numbers 100 to 1,000,000' },
        { t: 'table', cols: ['', 'French', 'Note'], kg: [1], rows: [['100', 'cent', 'never “un cent”'], ['101', 'cent un', ''], ['200', 'deux cents', 's when nothing follows'], ['250', 'deux cent cinquante', 'no s when followed'], ['1 000', 'mille', 'never takes an s, never “un mille”'], ['2 000', 'deux mille', ''], ['1 000 000', 'un million', 'a noun: un million de personnes'], ['2 500 000', 'deux millions cinq cent mille', '']], caption: 'Numbers are written with a space (or a period in some places) between thousands and a comma for decimals: 1 250,50 $ = one thousand two hundred fifty dollars fifty. In Canada the $ sign goes after the number in French.' },
        { t: 'widget', name: 'numbers', start: '1999' },
        { t: 'h', text: 'Years' },
        { t: 'p', html: 'Say years as normal numbers: [[1998]] = [[mille neuf cent quatre-vingt-dix-huit]] (or [[dix-neuf cent quatre-vingt-dix-huit]]), [[2026]] = [[deux mille vingt-six]]. “In 2026” = [[en 2026]].' }
      ],
      quiz: [
        { t: 'mc', q: '“trousers” in French is…', o: ['[[un pantalon]] (singular)', '[[des pantalons]] for one pair', '[[une jupe]]', '[[une chemise]]'], why: 'One pair = un pantalon.' },
        { t: 'mc', q: '[[Nous ___ nos manteaux.]] (mettre)', o: ['[[mettons]]', '[[metons]]', '[[mettez]]', '[[mettent]]'], why: 'nous mettons (double t).' },
        { t: 'mc', q: 'How do you ask to try something on?', o: ['[[Je peux l’essayer ?]]', '[[Je peux le porter dehors ?]]', '[[Je cherche la taille.]]', '[[C’est en solde ?]]'], why: 'essayer = to try (on).' },
        { t: 'mc', q: 'In Québec, [[une tuque]] is…', o: ['a winter hat', 'a scarf', 'a coat', 'a boot'], why: 'France: un bonnet.' },
        { t: 'mc', q: '300 =', o: ['[[trois cents]]', '[[trois cent]]', '[[trois-cents]] only', '[[trois mille]]'], why: 'cents takes an s when nothing follows.' },
        { t: 'mc', q: '2 000 =', o: ['[[deux mille]]', '[[deux milles]]', '[[deux mil]]', '[[deux cent]]'], why: 'mille never takes an s.' },
        { t: 'mc', q: '[[cent quatre-vingt-dix]] =', o: ['190', '180', '1 090', '490'], why: '100 + 90.' },
        { t: 'mc', q: 'How do you write 1,250.50 dollars in French (Canada)?', o: ['1 250,50 $', '$1,250.50', '1.250,50$', '$ 1 250.50'], why: 'Space for thousands, comma for decimals, $ after.' },
        { t: 'type', q: 'Type in words: 250', a: ['deux cent cinquante', 'deux-cent-cinquante'], why: 'No s on cent when a number follows.' },
        { t: 'order', q: 'Put in order: “I’m looking for a winter coat.”', a: 'Je cherche un manteau d’hiver.' }
      ]
    },
    {
      id: 'passe-compose-avoir', title: 'Telling the past (1): passé composé with avoir', fr: 'Le passé composé avec avoir', minutes: 35, book: 'L’atelier A1 · Unit 5',
      goals: ['Form the passé composé with avoir', 'Know the main irregular past participles', 'Use past time words'],
      blocks: [
        { t: 'h', text: 'One tense for “I did” and “I have done”' },
        { t: 'p', html: 'The <b>passé composé</b> tells completed actions in the past. It covers both English “I ate” and “I have eaten”.' },
        { t: 'compare', en: 'I ate / I have eaten', fr: 'J’ai mangé', gloss: 'I have eaten', note: 'Two parts: <b>avoir</b> in the present + the <b>past participle</b>.' },
        { t: 'eli5', html: 'Build it like LEGO: take the right piece of [[avoir]] (ai, as, a, avons, avez, ont), then click on the past participle. The participle never changes with avoir in simple sentences: [[j’ai parlé]], [[nous avons parlé]], [[elles ont parlé]].' },
        { t: 'h', text: 'Regular past participles' },
        { t: 'table', cols: ['Verb type', 'Participle', 'Example'], kg: [1, 2], rows: [['-er → -é', 'parlé, mangé, travaillé', 'J’ai travaillé hier.'], ['-ir (finir type) → -i', 'fini, choisi, dormi', 'Nous avons fini.'], ['-re (vendre type) → -u', 'vendu, attendu, répondu', 'Ils ont attendu le bus.']], caption: 'All the -er participles sound exactly like the infinitive: parler / parlé = “par-lay”.' },
        { t: 'h', text: 'Irregular participles to learn' },
        { t: 'table', cols: ['Infinitive', 'Participle', 'Infinitive', 'Participle'], kg: [0, 1, 2, 3], rows: [['avoir', 'eu', 'être', 'été'], ['faire', 'fait', 'dire', 'dit'], ['prendre', 'pris', 'mettre', 'mis'], ['voir', 'vu', 'lire', 'lu'], ['boire', 'bu', 'vouloir', 'voulu'], ['pouvoir', 'pu', 'devoir', 'dû'], ['écrire', 'écrit', 'ouvrir', 'ouvert'], ['recevoir', 'reçu', 'connaître', 'connu'], ['vivre', 'vécu', 'comprendre', 'compris']] },
        { t: 'widget', name: 'conj', verbs: 'manger,finir,faire,prendre,voir', tense: 'passe_compose' },
        { t: 'h', text: 'The negative' },
        { t: 'p', html: 'Ne … pas goes around <b>avoir</b>, not around the participle.' },
        { t: 'compare', en: 'I didn’t eat.', fr: 'Je n’ai pas mangé.', note: '[[Nous n’avons pas fini.]] [[Il n’a jamais vu la mer.]] (He has never seen the sea.)' },
        { t: 'h', text: 'Past time words' },
        { t: 'vocab', items: [['hier', 'yesterday'], ['avant-hier', 'the day before yesterday'], ['hier soir', 'last night'], ['ce matin', 'this morning'], ['la semaine dernière', 'last week'], ['le mois dernier', 'last month'], ['l’année dernière (f)', 'last year'], ['il y a deux jours', 'two days ago'], ['déjà', 'already'], ['pas encore', 'not yet']] },
        { t: 'p', html: '[[il y a]] + time = ago: [[Je suis arrivé il y a trois mois.]] (I arrived three months ago.)' },
        { t: 'h', text: 'Telling a story' },
        { t: 'p', html: 'Link the actions with [[d’abord]] (first), [[ensuite]] / [[puis]] (then), [[après]] (after), [[enfin]] (finally).' },
        { t: 'ex', items: [['Samedi, j’ai fait les courses.', 'On Saturday I did the shopping.'], ['D’abord, j’ai acheté des légumes.', 'First I bought some vegetables.'], ['Ensuite, j’ai pris un café avec une amie.', 'Then I had a coffee with a friend.'], ['Le soir, nous avons regardé un film.', 'In the evening, we watched a film.'], ['Enfin, j’ai lu un peu et j’ai dormi.', 'Finally I read a little and slept.']] },
        { t: 'tip', title: 'Recognising it when you listen', html: 'In fast speech [[j’ai mangé]] and [[je mange]] are different only by the [e] sound at the end and the little “zhé” at the start. Listen for “zhé” + verb + “é”: that’s the past.' }
      ],
      quiz: [
        { t: 'mc', q: '“We have finished.” =', o: ['[[Nous avons fini.]]', '[[Nous sommes fini.]]', '[[Nous avons finé.]]', '[[Nous finissons.]]'], why: 'avoir + fini.' },
        { t: 'mc', q: 'The past participle of [[prendre]] is…', o: ['[[pris]]', '[[prendu]]', '[[prené]]', '[[prit]]'], why: 'Irregular: pris.' },
        { t: 'mc', q: 'The past participle of [[faire]] is…', o: ['[[fait]]', '[[faisé]]', '[[fu]]', '[[faité]]'], why: 'fait.' },
        { t: 'mc', q: '[[Ils ___ le film.]] (voir, passé composé)', o: ['[[ont vu]]', '[[sont vus]]', '[[ont voit]]', '[[avons vu]]'], why: 'ils ont + vu.' },
        { t: 'mc', q: 'Negative: [[J’ai compris.]]', o: ['[[Je n’ai pas compris.]]', '[[Je n’ai compris pas.]]', '[[Je ne pas ai compris.]]', '[[Je n’ai pas comprendre.]]'], why: 'ne … pas around avoir.' },
        { t: 'mc', q: '[[il y a deux ans]] means…', o: ['two years ago', 'there are two years', 'in two years', 'for two years'], why: 'il y a + time = ago.' },
        { t: 'mc', q: '[[J’ai déjà mangé.]] =', o: ['I’ve already eaten.', 'I haven’t eaten yet.', 'I’m eating now.', 'I’ll eat later.'], why: 'déjà = already.' },
        { t: 'mc', q: 'The past participle of [[boire]] is…', o: ['[[bu]]', '[[boiré]]', '[[bois]]', '[[buvu]]'], why: 'boire → bu.' },
        { t: 'type', q: 'Type in the passé composé: “j’ (écrire) une lettre”', a: ['j’ai écrit une lettre', 'j’ai écrit une lettre.', 'j’ai écrit'], why: 'écrire → écrit.' },
        { t: 'order', q: 'Put in order: “Then I had a coffee with a friend.”', a: 'Ensuite, j’ai pris un café avec une amie.' }
      ]
    },
    {
      id: 'passe-compose-etre', title: 'Telling the past (2): verbs with être, c’était, il y avait', fr: 'Le passé composé avec être', minutes: 35, book: 'L’atelier A1 · Units 5 & 7',
      goals: ['Know the verbs that take être', 'Make the participle agree', 'Describe in the past with c’était, il y avait, il faisait'],
      blocks: [
        { t: 'h', text: 'The être verbs' },
        { t: 'p', html: 'About 15 verbs (and their compounds) use <b>être</b> instead of avoir. Most describe <b>a movement or a change of state</b>.' },
        { t: 'eli5', html: 'Imagine a house. You are born ([[naître]]) and you arrive ([[arriver]]); you enter ([[entrer]]), go up ([[monter]]) and down ([[descendre]]), stay ([[rester]]), go out ([[sortir]]), go ([[aller]]) and come ([[venir]]), leave ([[partir]]), come back ([[retourner]], [[revenir]], [[rentrer]]), fall ([[tomber]]), pass by ([[passer]]), become ([[devenir]]) and finally die ([[mourir]]). Everything that happens in the house takes être.' },
        { t: 'table', cols: ['Infinitive', 'Participle', 'Infinitive', 'Participle'], kg: [0, 1, 2, 3], rows: [['aller', 'allé', 'venir', 'venu'], ['arriver', 'arrivé', 'partir', 'parti'], ['entrer', 'entré', 'sortir', 'sorti'], ['monter', 'monté', 'descendre', 'descendu'], ['naître', 'né', 'mourir', 'mort'], ['rester', 'resté', 'tomber', 'tombé'], ['devenir', 'devenu', 'revenir', 'revenu'], ['rentrer', 'rentré', 'retourner', 'retourné']] },
        { t: 'h', text: 'Agreement with the subject' },
        { t: 'p', html: 'With être, the participle <b>agrees with the subject</b> like an adjective: +e for feminine, +s for plural.' },
        { t: 'table', cols: ['', 'aller'], kg: [1], rows: [['je', 'suis allé / allée'], ['tu', 'es allé / allée'], ['il / elle', 'est allé / est allée'], ['nous', 'sommes allés / allées'], ['vous', 'êtes allé(e)(s)'], ['ils / elles', 'sont allés / sont allées']], caption: 'Usually you can’t hear the difference: allé, allée, allés sound the same. But in writing (and the TCF) it counts. A few participles do sound different: il est mort / elle est morte.' },
        { t: 'widget', name: 'conj', verbs: 'aller,partir,arriver,naître,rester', tense: 'passe_compose' },
        { t: 'ex', items: [['Elle est arrivée au Canada en mars.', 'She arrived in Canada in March.'], ['Nous sommes restés trois jours à Québec.', 'We stayed three days in Québec City.'], ['Mes parents sont nés en Tunisie.', 'My parents were born in Tunisia.'], ['Je ne suis pas sorti hier soir.', 'I didn’t go out last night.']] },
        { t: 'warn', title: 'Six verbs can take both', html: 'monter, descendre, sortir, rentrer, passer, retourner take <b>avoir</b> when they have a direct object: [[Je suis monté.]] (I went up) but [[J’ai monté les valises.]] (I carried the suitcases up). [[Elle est sortie.]] but [[Elle a sorti le chien.]] (She took the dog out.)' },
        { t: 'h', text: 'Describing the scene: c’était, il y avait, il faisait' },
        { t: 'p', html: 'To describe what something <i>was like</i> in the past (not an action), French uses another tense, the imparfait. You’ll study it in Stage 4. For now, learn these three ready-made forms:' },
        { t: 'ex', items: [['C’était super !', 'It was great!'], ['C’était très intéressant.', 'It was very interesting.'], ['Il y avait beaucoup de monde.', 'There were a lot of people.'], ['Il faisait beau.', 'The weather was nice.'], ['Il faisait très froid.', 'It was very cold.']] },
        { t: 'dialog', title: 'How was your weekend?', lines: [['Hugo', 'Alors, ton week-end ?', 'So, your weekend?'], ['Mei', 'Génial ! Je suis allée au festival de jazz avec ma sœur.', 'Great! I went to the jazz festival with my sister.'], ['Hugo', 'C’était comment ?', 'How was it?'], ['Mei', 'C’était super ! Il y avait beaucoup de monde et il faisait beau.', 'It was great! There were lots of people and the weather was nice.'], ['Hugo', 'Vous êtes rentrées tard ?', 'Did you get home late?'], ['Mei', 'Oui, nous sommes rentrées à une heure du matin !', 'Yes, we got home at one in the morning!']] }
      ],
      quiz: [
        { t: 'mc', q: 'Which verb takes être in the passé composé?', o: ['[[partir]]', '[[manger]]', '[[faire]]', '[[voir]]'], why: 'partir is a movement verb: je suis parti.' },
        { t: 'mc', q: 'Marie: “I went to Ottawa.” =', o: ['[[Je suis allée à Ottawa.]]', '[[J’ai allé à Ottawa.]]', '[[Je suis allé à Ottawa.]]', '[[Je suis allées à Ottawa.]]'], why: 'être + allée (Marie is a woman).' },
        { t: 'mc', q: '[[Nous ___ en 2024.]] (arriver, a mixed group)', o: ['[[sommes arrivés]]', '[[avons arrivé]]', '[[sommes arrivé]]', '[[sommes arrivées]]'], why: 'être + plural masculine (mixed group).' },
        { t: 'mc', q: '[[Mes sœurs ___ à Lyon.]] (naître)', o: ['[[sont nées]]', '[[sont nés]]', '[[ont né]]', '[[sont née]]'], why: 'Feminine plural: nées.' },
        { t: 'mc', q: '“I took the dog out.” =', o: ['[[J’ai sorti le chien.]]', '[[Je suis sorti le chien.]]', '[[J’ai sortie le chien.]]', '[[Je sors le chien hier.]]'], why: 'With a direct object, sortir takes avoir.' },
        { t: 'mc', q: '“It was very interesting.” =', o: ['[[C’était très intéressant.]]', '[[Il a été très intéressant.]]', '[[C’est été intéressant.]]', '[[Il était très intéressante.]]'], why: 'c’était = it was (description).' },
        { t: 'mc', q: '“There were a lot of people.” =', o: ['[[Il y avait beaucoup de monde.]]', '[[Il y a eu beaucoup des gens.]]', '[[C’était beaucoup de monde.]]', '[[Ils étaient beaucoup monde.]]'], why: 'il y avait = there was / there were.' },
        { t: 'mc', q: 'Negative: [[Elle est venue.]]', o: ['[[Elle n’est pas venue.]]', '[[Elle n’est venue pas.]]', '[[Elle ne pas est venue.]]', '[[Elle n’a pas venue.]]'], why: 'ne … pas around être.' },
        { t: 'type', q: 'Passé composé: “Ils (rester) à la maison.”', a: ['Ils sont restés à la maison.', 'Ils sont restés à la maison', 'ils sont restés'], why: 'être + restés (masculine plural).' },
        { t: 'order', q: 'Put in order: “She arrived in Canada in March.”', a: 'Elle est arrivée au Canada en mars.', alt: ['En mars, elle est arrivée au Canada.'] }
      ]
    },
    {
      id: 'daily-routine', title: 'Daily routine: pronominal verbs', fr: 'La routine', minutes: 30, book: 'L’atelier A1 · Unit 6',
      goals: ['Conjugate verbs like se lever', 'Describe your day', 'Use pronominal verbs in the past and the negative'],
      blocks: [
        { t: 'h', text: 'Verbs with “myself”' },
        { t: 'p', html: 'Many everyday verbs in French have an extra pronoun: [[se lever]] (to get up, literally “to raise oneself”). The pronoun matches the subject.' },
        { t: 'table', cols: ['', 'se lever', 's’habiller'], kg: [1, 2], rows: [['je', 'me lève', 'm’habille'], ['tu', 'te lèves', 't’habilles'], ['il / elle / on', 'se lève', 's’habille'], ['nous', 'nous levons', 'nous habillons'], ['vous', 'vous levez', 'vous habillez'], ['ils / elles', 'se lèvent', 's’habillent']], caption: 'me, te, se become m’, t’, s’ before a vowel or silent h.' },
        { t: 'eli5', html: 'In English you say “I wash”, and everyone guesses you wash yourself. French always says who receives the action: [[je me lave]] = I wash myself. Without [[me]], you’d be washing something else: [[je lave la voiture]].' },
        { t: 'vocab', title: 'The day', items: [['se réveiller', 'to wake up'], ['se lever', 'to get up'], ['se doucher', 'to take a shower'], ['se laver', 'to wash (oneself)'], ['se brosser les dents', 'to brush one’s teeth'], ['s’habiller', 'to get dressed'], ['se maquiller', 'to put on make-up'], ['se dépêcher', 'to hurry'], ['se reposer', 'to rest'], ['se coucher', 'to go to bed'], ['s’endormir', 'to fall asleep'], ['s’appeler', 'to be called']] },
        { t: 'widget', name: 'conj', verbs: 'se lever,s’habiller,se coucher,se reposer', tense: 'present' },
        { t: 'h', text: 'Negative and future' },
        { t: 'ex', items: [['Je ne me lève pas tôt le dimanche.', 'I don’t get up early on Sundays.', 'ne + me + verb + pas'], ['Je vais me coucher.', 'I’m going to go to bed.', 'the pronoun goes before the infinitive'], ['Nous allons nous reposer.', 'We’re going to rest.']] },
        { t: 'h', text: 'Pronominal verbs in the past' },
        { t: 'p', html: 'All pronominal verbs take <b>être</b> in the passé composé, and the participle usually agrees.' },
        { t: 'ex', items: [['Je me suis levé à six heures.', 'I got up at six (man).'], ['Elle s’est couchée tard.', 'She went to bed late.'], ['Nous nous sommes dépêchés.', 'We hurried.'], ['Il ne s’est pas rasé.', 'He didn’t shave.']] },
        { t: 'h', text: 'A typical day' },
        { t: 'p', html: '[[Le matin]], je me réveille à six heures et demie. Je me lève tout de suite, je me douche et je m’habille. Je prends mon petit-déjeuner, puis je pars au travail en métro. [[L’après-midi]], je travaille au bureau. [[Le soir]], je rentre vers dix-huit heures, je cuisine et je me repose. Je me couche vers vingt-trois heures.' },
        { t: 'vocab', items: [['tôt / tard', 'early / late'], ['tout de suite', 'right away'], ['vers', 'around (a time)'], ['le petit-déjeuner', 'breakfast', 'Québec: le déjeuner'], ['d’habitude', 'usually'], ['en général', 'generally']] }
      ],
      quiz: [
        { t: 'mc', q: '[[Nous ___ à sept heures.]] (se lever)', o: ['[[nous levons]]', '[[se levons]]', '[[nous lèvons]]', '[[levons]]'], why: 'nous nous levons.' },
        { t: 'mc', q: '[[Tu ___ comment ?]] (s’appeler)', o: ['[[t’appelles]]', '[[s’appelles]]', '[[te appelles]]', '[[appelles]]'], why: 'te → t’ before a vowel.' },
        { t: 'mc', q: 'Negative: [[Il se rase.]]', o: ['[[Il ne se rase pas.]]', '[[Il se ne rase pas.]]', '[[Il ne rase pas se.]]', '[[Il se rase pas ne.]]'], why: 'ne + se + verb + pas.' },
        { t: 'mc', q: '“I’m going to go to bed.” =', o: ['[[Je vais me coucher.]]', '[[Je me vais coucher.]]', '[[Je vais se coucher.]]', '[[Je vais coucher.]]'], why: 'The pronoun matches je and goes before the infinitive.' },
        { t: 'mc', q: '“She got dressed.” =', o: ['[[Elle s’est habillée.]]', '[[Elle a habillé.]]', '[[Elle s’a habillée.]]', '[[Elle est habillé.]]'], why: 'Pronominal verbs take être; agreement with elle.' },
        { t: 'mc', q: '[[Je lave la voiture]] vs [[je me lave]]:', o: ['I wash the car / I wash myself', 'Both mean I wash myself', 'I wash myself / I wash the car', 'Both mean I wash the car'], why: 'me = myself.' },
        { t: 'mc', q: 'Which verb means “to hurry”?', o: ['[[se dépêcher]]', '[[se reposer]]', '[[se réveiller]]', '[[s’endormir]]'], why: 'Dépêche-toi ! = Hurry up!' },
        { t: 'type', q: 'Type “I go to bed at eleven.” (onze heures)', a: ['Je me couche à onze heures.', 'Je me couche à onze heures', 'je me couche à 11 heures'], why: 'se coucher.' },
        { t: 'order', q: 'Put in order: “We hurried.” (nous, passé composé)', a: 'Nous nous sommes dépêchés.' },
        { t: 'mc', q: '[[d’habitude]] means…', o: ['usually', 'habitually never', 'at home', 'immediately'], why: 'D’habitude, je me lève tôt.' }
      ]
    },
    {
      id: 'work-a1', title: 'At work: devoir, pouvoir and describing people', fr: 'Au travail', minutes: 35, book: 'L’atelier A1 · Unit 6',
      goals: ['Say what you must and can do', 'Describe someone’s appearance and personality', 'Ask comment, où, pourquoi questions', 'Make an appointment by phone'],
      blocks: [
        { t: 'h', text: 'Devoir and pouvoir' },
        { t: 'table', cols: ['', 'devoir (must, have to)', 'pouvoir (can, be able to)'], kg: [1, 2], rows: [['je', 'dois', 'peux'], ['tu', 'dois', 'peux'], ['il / elle / on', 'doit', 'peut'], ['nous', 'devons', 'pouvons'], ['vous', 'devez', 'pouvez'], ['ils / elles', 'doivent', 'peuvent']], caption: 'Both are followed by an infinitive: Je dois partir. Vous pouvez répéter ?' },
        { t: 'ex', items: [['Je dois travailler samedi.', 'I have to work on Saturday.'], ['On ne peut pas fumer ici.', 'You can’t smoke here.'], ['Est-ce que je peux poser une question ?', 'May I ask a question?'], ['Vous devez remplir ce formulaire.', 'You must fill in this form.']] },
        { t: 'tip', title: 'Politeness', html: '[[Pourriez-vous… ?]] (Could you…?) and [[Je pourrais… ?]] (Could I…?) are the polite forms you’ll use at work and in the TCF: [[Pourriez-vous m’envoyer le document ?]]' },
        { t: 'h', text: 'Describing people' },
        { t: 'vocab', title: 'Appearance', items: [['grand / grande', 'tall'], ['petit / petite', 'short'], ['mince', 'slim'], ['les cheveux courts / longs', 'short / long hair'], ['les cheveux bruns / blonds / roux', 'dark / blond / red hair'], ['les yeux bleus / marron', 'blue / brown eyes', 'marron never changes'], ['il porte des lunettes', 'he wears glasses'], ['il a une barbe', 'he has a beard']] },
        { t: 'vocab', title: 'Personality', items: [['sympathique (sympa)', 'nice, friendly'], ['gentil / gentille', 'kind'], ['sérieux / sérieuse', 'serious, reliable'], ['travailleur / travailleuse', 'hard-working'], ['organisé / organisée', 'organised'], ['ponctuel / ponctuelle', 'punctual'], ['timide', 'shy'], ['patient / patiente', 'patient'], ['créatif / créative', 'creative'], ['curieux / curieuse', 'curious']] },
        { t: 'p', html: 'Remember agreement (lesson 2.9): [[Mon collègue est sérieux. Ma collègue est sérieuse.]]' },
        { t: 'h', text: 'More question words' },
        { t: 'ex', items: [['Comment s’appelle ta collègue ?', 'What’s your colleague’s name?'], ['Où est-ce que tu travailles ?', 'Where do you work?'], ['Pourquoi est-ce que tu veux changer de travail ?', 'Why do you want to change jobs?'], ['Depuis combien de temps travaillez-vous ici ?', 'How long have you been working here?'], ['Combien d’heures par semaine ?', 'How many hours a week?']] },
        { t: 'h', text: 'Making an appointment by phone' },
        { t: 'dialog', title: 'Calling a recruitment agency', lines: [['Secrétaire', 'Agence Emploi Plus, bonjour !', 'Emploi Plus Agency, hello!'], ['Daniel', 'Bonjour, madame. Je voudrais prendre rendez-vous avec un conseiller, s’il vous plaît.', 'Hello, madam. I’d like to make an appointment with an adviser, please.'], ['Secrétaire', 'Bien sûr. Vous pouvez venir jeudi à dix heures ?', 'Of course. Can you come on Thursday at ten?'], ['Daniel', 'Désolé, je ne peux pas jeudi. Est-ce que vendredi matin est possible ?', 'Sorry, I can’t on Thursday. Is Friday morning possible?'], ['Secrétaire', 'Vendredi à neuf heures trente, ça vous convient ?', 'Friday at 9:30, does that suit you?'], ['Daniel', 'Parfait. Je dois apporter mon CV ?', 'Perfect. Should I bring my CV?'], ['Secrétaire', 'Oui, et une pièce d’identité. À vendredi !', 'Yes, and a piece of ID. See you Friday!']] },
        { t: 'vocab', items: [['un rendez-vous', 'an appointment'], ['prendre rendez-vous', 'to make an appointment'], ['annuler', 'to cancel'], ['un conseiller / une conseillère', 'an adviser'], ['un CV', 'a CV, a résumé', 'in Canada also: un curriculum vitæ'], ['une pièce d’identité', 'a piece of ID'], ['un poste', 'a position, a job'], ['un entretien (d’embauche)', 'a (job) interview', 'in Québec also: une entrevue']] }
      ],
      quiz: [
        { t: 'mc', q: '[[Nous ___ partir à huit heures.]] (devoir)', o: ['[[devons]]', '[[doivons]]', '[[devez]]', '[[doivent]]'], why: 'nous devons.' },
        { t: 'mc', q: '[[Ils ne ___ pas venir.]] (pouvoir)', o: ['[[peuvent]]', '[[pouvent]]', '[[peut]]', '[[pouvons]]'], why: 'ils peuvent.' },
        { t: 'mc', q: 'The most polite way to ask someone to call back:', o: ['[[Pourriez-vous me rappeler ?]]', '[[Rappelle-moi !]]', '[[Vous devez me rappeler.]]', '[[Tu peux me rappeler ?]]'], why: 'Pourriez-vous = could you (conditional).' },
        { t: 'mc', q: 'Ma collègue est très ___ (organised).', o: ['[[organisée]]', '[[organisé]]', '[[organisés]]', '[[organisées]]'], why: 'Feminine singular.' },
        { t: 'mc', q: 'Mon frère est ___ (hard-working).', o: ['[[travailleur]]', '[[travailleuse]]', '[[travailleurs]]', '[[travail]]'], why: 'Masculine.' },
        { t: 'mc', q: 'Elle a les yeux ___ (brown).', o: ['[[marron]]', '[[marrons]]', '[[marronnes]]', '[[marronne]]'], why: 'marron never changes.' },
        { t: 'mc', q: '“to make an appointment” =', o: ['[[prendre rendez-vous]]', '[[faire un rendez-vous]]', '[[avoir un rendez-vous]]', '[[annuler un rendez-vous]]'], why: 'prendre rendez-vous.' },
        { t: 'mc', q: '[[Ça vous convient ?]] means…', o: ['Does that suit you?', 'Do you agree with them?', 'Are you coming?', 'Is that convenient for them?'], why: 'convenir = to suit.' },
        { t: 'type', q: 'Type “You must fill in this form.” (vous)', a: ['Vous devez remplir ce formulaire.', 'Vous devez remplir ce formulaire'], why: 'devoir + infinitive.' },
        { t: 'order', q: 'Put in order: “I would like to make an appointment.”', a: 'Je voudrais prendre rendez-vous.' }
      ]
    },
    {
      id: 'family-home', title: 'Family and home: possessives and comparing', fr: 'La famille et le logement', minutes: 35, book: 'L’atelier A1 · Unit 7',
      goals: ['Talk about your family', 'Use all the possessive adjectives', 'Describe a home', 'Compare with plus / moins / aussi … que'],
      blocks: [
        { t: 'h', text: 'The family' },
        { t: 'vocab', items: [['les parents (m)', 'parents; relatives'], ['le père / la mère', 'father / mother'], ['le mari / la femme', 'husband / wife'], ['le conjoint / la conjointe', 'spouse, partner', 'used on Canadian forms'], ['le fils / la fille', 'son / daughter', 'fils: the s is heard'], ['le frère / la sœur', 'brother / sister'], ['le grand-père / la grand-mère', 'grandfather / grandmother'], ['l’oncle / la tante', 'uncle / aunt'], ['le cousin / la cousine', 'cousin'], ['le neveu / la nièce', 'nephew / niece'], ['célibataire', 'single'], ['marié(e) / divorcé(e)', 'married / divorced']] },
        { t: 'h', text: 'All the possessive adjectives' },
        { t: 'table', cols: ['', 'masc. sing.', 'fem. sing.', 'plural'], kg: [1, 2, 3], rows: [['my', 'mon', 'ma', 'mes'], ['your (tu)', 'ton', 'ta', 'tes'], ['his / her / its', 'son', 'sa', 'ses'], ['our', 'notre', 'notre', 'nos'], ['your (vous)', 'votre', 'votre', 'vos'], ['their', 'leur', 'leur', 'leurs']] },
        { t: 'eli5', html: 'The possessive agrees with the <b>thing owned</b>, not the owner. [[sa voiture]] can be his car or her car: voiture is feminine, that’s all. To be clear, add [[à lui]] / [[à elle]]: [[C’est sa voiture à elle.]]' },
        { t: 'ex', items: [['Notre fils a dix ans.', 'Our son is ten.'], ['Vos enfants sont adorables.', 'Your children are adorable.'], ['Leurs parents habitent à Moncton.', 'Their parents live in Moncton.'], ['Mon amie Sara est infirmière.', 'My friend Sara is a nurse.', 'mon before a vowel']] },
        { t: 'h', text: 'The home' },
        { t: 'vocab', items: [['un appartement', 'an apartment', 'Québec: also un logement; a 4½ = a 2-bedroom apartment'], ['une maison', 'a house'], ['la cuisine', 'the kitchen'], ['le salon', 'the living room'], ['la chambre', 'the bedroom'], ['la salle de bains', 'the bathroom'], ['les toilettes (f)', 'the toilet'], ['le balcon', 'the balcony'], ['le sous-sol', 'the basement'], ['le loyer', 'the rent'], ['le propriétaire', 'the landlord'], ['le locataire', 'the tenant']] },
        { t: 'tip', title: 'In Canada', html: 'Québec apartments are described by number of rooms: a [[3 ½]] (trois et demie) has a kitchen, living room and one bedroom, plus the bathroom (the “half”). A [[4 ½]] has two bedrooms. Many leases start on [[le 1er juillet]], the famous moving day.' },
        { t: 'h', text: 'Comparing' },
        { t: 'table', cols: ['Meaning', 'Structure', 'Example'], kg: [2], rows: [['more … than', 'plus + adj. + que', 'Montréal est plus grand que Québec.'], ['less … than', 'moins + adj. + que', 'Cet appartement est moins cher que l’autre.'], ['as … as', 'aussi + adj. + que', 'Ma chambre est aussi grande que ton salon.'], ['better than', 'meilleur(e) que', 'Ce café est meilleur que l’autre.']], caption: 'Never “plus bon”: say meilleur (better). The adjective still agrees: plus grande, moins chères.' },
        { t: 'dialog', title: 'Visiting an apartment', lines: [['Propriétaire', 'Voilà le salon. Il est très lumineux.', 'Here is the living room. It’s very bright.'], ['Fatima', 'C’est vrai. Et il y a combien de chambres ?', 'True. And how many bedrooms are there?'], ['Propriétaire', 'Deux chambres. La grande chambre est plus calme parce qu’elle donne sur la cour.', 'Two bedrooms. The big bedroom is quieter because it looks onto the courtyard.'], ['Fatima', 'Le loyer est de combien ?', 'How much is the rent?'], ['Propriétaire', 'Mille quatre cents dollars par mois, chauffage inclus.', 'One thousand four hundred dollars a month, heating included.'], ['Fatima', 'C’est un peu plus cher que l’autre appartement, mais il est plus grand.', 'It’s a bit more expensive than the other apartment, but it’s bigger.']] }
      ],
      quiz: [
        { t: 'mc', q: '“our children” =', o: ['[[nos enfants]]', '[[notre enfants]]', '[[nôtres enfants]]', '[[leurs enfants]]'], why: 'notre → nos in the plural.' },
        { t: 'mc', q: '“their house” =', o: ['[[leur maison]]', '[[leurs maison]]', '[[sa maison]]', '[[son maison]]'], why: 'One house: leur.' },
        { t: 'mc', q: 'Paul loves ___ sister.', o: ['[[sa sœur]]', '[[son sœur]]', '[[ses sœur]]', '[[leur sœur]]'], why: 'sœur is feminine: sa.' },
        { t: 'mc', q: 'Léa loves ___ brother.', o: ['[[son frère]]', '[[sa frère]]', '[[ses frère]]', '[[sienne frère]]'], why: 'frère is masculine: son (even though Léa is a woman).' },
        { t: 'mc', q: '“my school” (une école) =', o: ['[[mon école]]', '[[ma école]]', '[[m’école]]', '[[mes école]]'], why: 'Feminine + vowel: mon.' },
        { t: 'mc', q: '“Toronto is bigger than Montréal.” Toronto est ___ grand ___ Montréal.', o: ['[[plus … que]]', '[[plus … de]]', '[[aussi … comme]]', '[[plus … comme]]'], why: 'plus + adjective + que.' },
        { t: 'mc', q: '“This bread is better.” Ce pain est ___.', o: ['[[meilleur]]', '[[plus bon]]', '[[mieux]]', '[[plus meilleur]]'], why: 'bon → meilleur.' },
        { t: 'mc', q: 'In Québec, a [[4 ½]] has…', o: ['two bedrooms', 'four bedrooms', 'four and a half bathrooms', 'one bedroom'], why: 'Kitchen + living room + 2 bedrooms + bathroom (½).' },
        { t: 'type', q: 'Type “their parents”', a: ['leurs parents'], why: 'Plural: leurs.' },
        { t: 'order', q: 'Put in order: “This apartment is less expensive than the other.”', a: 'Cet appartement est moins cher que l’autre.' }
      ]
    },
    {
      id: 'cod-pronouns', title: 'Le, la, les as pronouns · the recent past', fr: 'Les pronoms COD', minutes: 35, book: 'L’atelier A1 · Unit 7',
      goals: ['Replace a direct object with le / la / l’ / les', 'Place the pronoun before the verb', 'Say what just happened with venir de', 'Use stressed pronouns after prepositions'],
      blocks: [
        { t: 'h', text: 'Avoiding repetition' },
        { t: 'p', html: 'A <b>direct object</b> is the person or thing that receives the action, with no preposition: “I see <u>the film</u>”. To avoid repeating it, French uses [[le]], [[la]], [[l’]], [[les]], placed <b>before the verb</b>.' },
        { t: 'compare', en: 'Do you know Marc? Yes, I know him.', fr: 'Tu connais Marc ? Oui, je le connais.', gloss: 'Yes, I him know' },
        { t: 'table', cols: ['Object', 'Pronoun', 'Example'], kg: [2], rows: [['masculine singular', 'le (l’)', 'Le loyer ? Je le paie le premier du mois.'], ['feminine singular', 'la (l’)', 'La clé ? Je la cherche.'], ['plural', 'les', 'Mes clés ? Je les ai.'], ['me, you, us', 'me, te, nous, vous', 'Tu m’appelles ? Je vous écoute.']] },
        { t: 'eli5', html: 'In English the pronoun comes after the verb: “I know <u>him</u>”. In French it jumps in front: [[je <u>le</u> connais]]. Think of it as the pronoun standing guard in front of the verb.' },
        { t: 'h', text: 'Where does it go?' },
        { t: 'table', cols: ['Structure', 'Example'], kg: [1], rows: [['present', 'Je la regarde.'], ['negative', 'Je ne la regarde pas.'], ['with an infinitive', 'Je vais la regarder.'], ['passé composé', 'Je l’ai regardée.']], caption: 'In the passé composé, the participle agrees with a direct-object pronoun placed before it: la → regardée, les (f) → regardées. You’ll practise this rule properly in Stage 4.' },
        { t: 'h', text: 'Just done: venir de + infinitive' },
        { t: 'p', html: 'The <b>passé récent</b> says something has just happened. Conjugate [[venir]] in the present + [[de]] + infinitive.' },
        { t: 'ex', items: [['Je viens d’arriver.', 'I’ve just arrived.'], ['Nous venons de déménager.', 'We’ve just moved.'], ['Le train vient de partir.', 'The train has just left.'], ['Elle vient de trouver un emploi.', 'She’s just found a job.']] },
        { t: 'widget', name: 'conj', verbs: 'arriver,finir,déménager', tense: 'passe_recent' },
        { t: 'h', text: 'Stressed pronouns after prepositions' },
        { t: 'p', html: 'After prepositions ([[avec]], [[pour]], [[chez]], [[sans]], [[à côté de]]…) use the stressed pronouns: [[moi, toi, lui, elle, nous, vous, eux, elles]].' },
        { t: 'ex', items: [['Tu viens avec moi ?', 'Are you coming with me?'], ['C’est pour toi.', 'It’s for you.'], ['Je suis chez eux.', 'I’m at their place.'], ['Il habite à côté de nous.', 'He lives next to us.']] },
        { t: 'dialog', title: 'Moving day', lines: [['Max', 'On vient de recevoir les clés de l’appartement !', 'We’ve just got the keys to the apartment!'], ['Zoé', 'Super ! Tu les as où ?', 'Great! Where do you have them?'], ['Max', 'Je les ai dans mon sac. Et le camion, tu l’as réservé ?', 'In my bag. And the truck, did you book it?'], ['Zoé', 'Oui, je l’ai réservé pour samedi. Mes cousins vont nous aider.', 'Yes, I booked it for Saturday. My cousins are going to help us.'], ['Max', 'Génial. Je vais les appeler pour les remercier.', 'Great. I’m going to call them to thank them.']] }
      ],
      quiz: [
        { t: 'mc', q: 'Tu regardes le match ? — Oui, je ___ regarde.', o: ['[[le]]', '[[la]]', '[[les]]', '[[lui]]'], why: 'le match: masculine singular.' },
        { t: 'mc', q: 'Tu connais ses sœurs ? — Oui, je ___ connais.', o: ['[[les]]', '[[leur]]', '[[la]]', '[[eux]]'], why: 'Plural: les.' },
        { t: 'mc', q: 'Tu aimes cette chanson ? — Oui, je ___ adore.', o: ['[[l’]]', '[[la]]', '[[le]]', '[[elle]]'], why: 'la → l’ before a vowel.' },
        { t: 'mc', q: 'Where does the pronoun go? “I’m going to buy it.”', o: ['[[Je vais l’acheter.]]', '[[Je l’vais acheter.]]', '[[Je vais acheter le.]]', '[[Je le vais acheter.]]'], why: 'Before the infinitive it belongs to.' },
        { t: 'mc', q: 'Negative: [[Je la vois.]]', o: ['[[Je ne la vois pas.]]', '[[Je la ne vois pas.]]', '[[Je ne vois la pas.]]', '[[Je ne vois pas la.]]'], why: 'ne + pronoun + verb + pas.' },
        { t: 'mc', q: '[[Je viens de manger.]] means…', o: ['I’ve just eaten.', 'I come from eating.', 'I’m going to eat.', 'I’m coming to eat.'], why: 'venir de + infinitive = just done.' },
        { t: 'mc', q: '“We have just arrived.” =', o: ['[[Nous venons d’arriver.]]', '[[Nous venons arriver.]]', '[[Nous sommes venus arriver.]]', '[[Nous venons à arriver.]]'], why: 'venons + d’ + arriver.' },
        { t: 'mc', q: '“Come with me!” = Viens avec ___ !', o: ['[[moi]]', '[[me]]', '[[je]]', '[[mon]]'], why: 'After a preposition: moi.' },
        { t: 'type', q: 'Answer with a pronoun: “Tu prends le bus ? — Oui, je …”', a: ['le prends', 'je le prends', 'oui, je le prends'], why: 'le before the verb.' },
        { t: 'order', q: 'Put in order: “I’m going to call them.”', a: 'Je vais les appeler.' }
      ]
    },
    {
      id: 'health', title: 'Health and the body: the imperative, depuis and pendant', fr: 'La santé', minutes: 35, book: 'L’atelier A1 · Unit 8',
      goals: ['Name parts of the body and say where it hurts', 'Understand and give instructions with the imperative', 'Say how long with depuis and pendant'],
      blocks: [
        { t: 'h', text: 'The body' },
        { t: 'vocab', items: [['la tête', 'the head'], ['les yeux (un œil)', 'the eyes (an eye)'], ['l’oreille (f)', 'the ear'], ['la gorge', 'the throat'], ['le dos', 'the back'], ['le ventre', 'the belly, stomach'], ['le bras', 'the arm'], ['la main', 'the hand'], ['la jambe', 'the leg'], ['le genou', 'the knee'], ['le pied', 'the foot'], ['les dents (f)', 'the teeth']] },
        { t: 'h', text: 'Saying where it hurts: avoir mal à' },
        { t: 'p', html: '[[avoir mal à]] + body part. Remember the contractions: à + le = au, à + les = aux.' },
        { t: 'ex', items: [['J’ai mal à la tête.', 'I have a headache.'], ['J’ai mal au dos.', 'My back hurts.'], ['Il a mal aux dents.', 'He has a toothache.'], ['J’ai de la fièvre.', 'I have a fever.'], ['Je tousse.', 'I’m coughing.'], ['Je suis enrhumé(e).', 'I have a cold.']] },
        { t: 'h', text: 'The imperative: giving instructions' },
        { t: 'p', html: 'Use the tu, nous or vous form of the present, <b>without the pronoun</b>. For -er verbs (and aller), the tu form drops its s.' },
        { t: 'table', cols: ['', 'tu', 'nous (let’s)', 'vous'], kg: [1, 2, 3], rows: [['prendre', 'prends', 'prenons', 'prenez'], ['manger', 'mange', 'mangeons', 'mangez'], ['aller', 'va', 'allons', 'allez'], ['être', 'sois', 'soyons', 'soyez'], ['avoir', 'aie', 'ayons', 'ayez']] },
        { t: 'ex', items: [['Prenez ce médicament trois fois par jour.', 'Take this medicine three times a day.'], ['Buvez beaucoup d’eau.', 'Drink a lot of water.'], ['Ne mangez pas trop de sucre.', 'Don’t eat too much sugar.'], ['Repose-toi !', 'Rest!', 'pronominal: the pronoun goes after, with a hyphen'], ['Ne t’inquiète pas.', 'Don’t worry.']] },
        { t: 'widget', name: 'conj', verbs: 'prendre,boire,se reposer,être', tense: 'imperatif' },
        { t: 'h', text: 'How long? depuis and pendant' },
        { t: 'table', cols: ['Word', 'Use', 'Example'], kg: [2], rows: [['depuis', 'started in the past and still true → present tense', 'J’ai mal à la gorge depuis trois jours.'], ['pendant', 'a finished duration', 'J’ai été malade pendant une semaine.'], ['il y a', 'ago', 'Je suis allé chez le médecin il y a deux jours.']] },
        { t: 'warn', title: 'depuis + present', html: 'English says “I <u>have been</u> living here for two years”. French uses the <b>present</b>: [[J’habite ici depuis deux ans.]] Using the passé composé here is a typical mistake.' },
        { t: 'h', text: 'At the clinic' },
        { t: 'dialog', title: 'With the doctor', lines: [['Médecin', 'Bonjour. Qu’est-ce qui ne va pas ?', 'Hello. What’s wrong?'], ['Patient', 'J’ai mal à la gorge et je tousse beaucoup.', 'I have a sore throat and I’m coughing a lot.'], ['Médecin', 'Depuis quand ?', 'Since when?'], ['Patient', 'Depuis quatre jours. Et hier soir, j’ai eu de la fièvre.', 'For four days. And last night I had a fever.'], ['Médecin', 'Ouvrez la bouche, s’il vous plaît… Bon, c’est une petite infection. Prenez ces comprimés pendant cinq jours et reposez-vous.', 'Open your mouth, please… Right, it’s a small infection. Take these tablets for five days and rest.'], ['Patient', 'Je peux aller travailler ?', 'Can I go to work?'], ['Médecin', 'Restez à la maison deux jours. Je vous fais un billet médical.', 'Stay home for two days. I’ll write you a medical note.']] },
        { t: 'tip', title: 'In Canada', html: 'In Québec: [[la carte d’assurance maladie]] (health card, RAMQ), [[une clinique sans rendez-vous]] (walk-in clinic), [[le CLSC]] (local community health centre), [[le 811]] (Info-Santé, a nurse on the phone). In an emergency, call [[le 911]].' }
      ],
      quiz: [
        { t: 'mc', q: '“My back hurts.” =', o: ['[[J’ai mal au dos.]]', '[[J’ai mal à le dos.]]', '[[Mon dos a mal.]]', '[[Je suis mal au dos.]]'], why: 'avoir mal à + le = au.' },
        { t: 'mc', q: '“He has a toothache.” =', o: ['[[Il a mal aux dents.]]', '[[Il a mal à les dents.]]', '[[Il a mal des dents.]]', '[[Il est mal aux dents.]]'], why: 'à + les = aux.' },
        { t: 'mc', q: 'Imperative (tu) of [[manger]]:', o: ['[[Mange !]]', '[[Manges !]]', '[[Tu manges !]]', '[[Mangez !]]'], why: '-er verbs drop the s in the tu imperative.' },
        { t: 'mc', q: 'Imperative (vous) of [[être]]: “Be patient!”', o: ['[[Soyez patients !]]', '[[Êtes patients !]]', '[[Soyons patients !]]', '[[Sois patients !]]'], why: 'être: sois, soyons, soyez.' },
        { t: 'mc', q: '“Rest!” (tu, se reposer) =', o: ['[[Repose-toi !]]', '[[Te repose !]]', '[[Reposes-toi !]]', '[[Repose-te !]]'], why: 'Positive imperative: verb + hyphen + toi.' },
        { t: 'mc', q: '“I’ve lived in Canada for two years (and still do).” =', o: ['[[J’habite au Canada depuis deux ans.]]', '[[J’ai habité au Canada depuis deux ans.]]', '[[J’habite au Canada pendant deux ans.]]', '[[J’habite au Canada il y a deux ans.]]'], why: 'depuis + present for an ongoing situation.' },
        { t: 'mc', q: '“I was sick for a week (it’s over).” =', o: ['[[J’ai été malade pendant une semaine.]]', '[[Je suis malade depuis une semaine.]]', '[[J’ai été malade depuis une semaine.]]', '[[J’étais malade il y a une semaine pendant.]]'], why: 'pendant = a finished duration.' },
        { t: 'mc', q: '[[Qu’est-ce qui ne va pas ?]] means…', o: ['What’s wrong?', 'What’s not going?', 'Where are you going?', 'Who is not coming?'], why: 'The doctor’s classic question.' },
        { t: 'type', q: 'Type “Drink a lot of water.” (vous)', a: ['Buvez beaucoup d’eau.', 'Buvez beaucoup d’eau'], why: 'boire → buvez; beaucoup de → d’ before a vowel.' },
        { t: 'order', q: 'Put in order: “I have had a sore throat for three days.”', a: 'J’ai mal à la gorge depuis trois jours.', alt: ['Depuis trois jours, j’ai mal à la gorge.'] }
      ]
    },
    {
      id: 'opinions-a1', title: 'Opinions and technology: qui / que, celui-ci, adjective position', fr: 'Donner son opinion', minutes: 35, book: 'L’atelier A1 · Unit 8',
      goals: ['Give and ask for an opinion', 'Agree and disagree', 'Join sentences with qui and que', 'Use celui-ci / celle-là', 'Place adjectives correctly'],
      blocks: [
        { t: 'h', text: 'Giving your opinion' },
        { t: 'vocab', items: [['Je pense que…', 'I think that…'], ['Je trouve que…', 'I find that…'], ['À mon avis, …', 'In my opinion, …'], ['Pour moi, …', 'For me, …'], ['Qu’est-ce que tu en penses ?', 'What do you think (of it)?'], ['Je suis d’accord (avec toi).', 'I agree (with you).'], ['Je ne suis pas d’accord.', 'I disagree.'], ['Tu as raison / tort.', 'You’re right / wrong.'], ['C’est vrai, mais…', 'That’s true, but…']] },
        { t: 'h', text: 'Qui and que: joining sentences' },
        { t: 'p', html: '[[qui]] and [[que]] link two sentences about the same person or thing. [[qui]] replaces the <b>subject</b> (it’s followed by a verb); [[que]] replaces the <b>object</b> (it’s followed by a subject + verb).' },
        { t: 'compare', en: 'I have a friend who works at Google.', fr: 'J’ai une amie qui travaille chez Google.', note: 'qui + verb: the friend does the working.' },
        { t: 'compare', en: 'The phone (that) I bought is great.', fr: 'Le téléphone que j’ai acheté est génial.', note: 'que + subject (je) + verb. English can drop “that”; French can never drop que. Before a vowel: qu’.' },
        { t: 'eli5', html: 'Look right after the gap. A verb comes next? Use [[qui]]. A person (je, tu, Marc, mes amis…) comes next? Use [[que]].' },
        { t: 'h', text: 'This one, that one: celui-ci, celle-là' },
        { t: 'table', cols: ['', 'masculine', 'feminine'], kg: [1, 2], rows: [['singular', 'celui-ci / celui-là', 'celle-ci / celle-là'], ['plural', 'ceux-ci / ceux-là', 'celles-ci / celles-là']], caption: '-ci = this one (here); -là = that one (there). In speech, people often use -là for both.' },
        { t: 'ex', items: [['Quel ordinateur tu préfères ? — Celui-ci.', 'Which computer do you prefer? — This one.'], ['Je prends ces chaussures-ci, pas celles-là.', 'I’ll take these shoes, not those.']] },
        { t: 'h', text: 'Where adjectives go' },
        { t: 'p', html: 'Most adjectives follow the noun. A small group of very common ones come <b>before</b>. Remember <b>BAGS</b>: Beauty, Age, Goodness, Size.' },
        { t: 'table', cols: ['Group', 'Adjectives (before the noun)', 'Example'], kg: [1, 2], rows: [['Beauty', 'beau, joli', 'une belle ville'], ['Age', 'jeune, vieux, nouveau', 'un nouveau téléphone'], ['Goodness', 'bon, mauvais', 'une bonne idée'], ['Size', 'grand, petit, gros', 'un petit appartement']], caption: 'Before a masculine noun starting with a vowel: beau → bel, nouveau → nouvel, vieux → vieil: un bel homme, un nouvel ordinateur, un vieil ami.' },
        { t: 'h', text: 'Technology' },
        { t: 'vocab', items: [['un téléphone portable', 'a mobile phone', 'Québec: un cellulaire, un cell'], ['une application', 'an app'], ['les réseaux sociaux (m)', 'social media'], ['un mot de passe', 'a password'], ['télécharger', 'to download'], ['envoyer un message', 'to send a message'], ['en ligne', 'online'], ['une connexion', 'a connection']] },
        { t: 'dialog', title: 'Phones and children', lines: [['Anne', 'Qu’est-ce que tu penses des téléphones pour les enfants ?', 'What do you think about phones for children?'], ['Bruno', 'À mon avis, c’est une mauvaise idée avant douze ans.', 'In my opinion, it’s a bad idea before twelve.'], ['Anne', 'Je ne suis pas d’accord. C’est un outil qui peut être très utile.', 'I disagree. It’s a tool that can be very useful.'], ['Bruno', 'C’est vrai, mais les applications que les enfants utilisent sont souvent dangereuses.', 'That’s true, but the apps that children use are often dangerous.'], ['Anne', 'Tu as raison sur ce point.', 'You’re right on that point.']] }
      ],
      quiz: [
        { t: 'mc', q: 'J’ai un collègue ___ parle quatre langues.', o: ['[[qui]]', '[[que]]', '[[qu’]]', '[[où]]'], why: 'Followed by a verb (parle): qui.' },
        { t: 'mc', q: 'Le film ___ nous avons vu était long.', o: ['[[que]]', '[[qui]]', '[[quoi]]', '[[dont]]'], why: 'Followed by a subject (nous): que.' },
        { t: 'mc', q: 'La maison ___ il a achetée est grande.', o: ['[[qu’]]', '[[qui]]', '[[que]]', '[[quelle]]'], why: 'que → qu’ before il.' },
        { t: 'mc', q: '“I agree.” =', o: ['[[Je suis d’accord.]]', '[[J’ai d’accord.]]', '[[Je suis accord.]]', '[[Je fais d’accord.]]'], why: 'être d’accord.' },
        { t: 'mc', q: 'Which robe? — ___ (this one).', o: ['[[Celle-ci.]]', '[[Celui-ci.]]', '[[Ceux-ci.]]', '[[Cette-ci.]]'], why: 'la robe: feminine singular → celle-ci.' },
        { t: 'mc', q: '“a new computer” =', o: ['[[un nouvel ordinateur]]', '[[un nouveau ordinateur]]', '[[un ordinateur nouvel]]', '[[une nouvelle ordinateur]]'], why: 'nouveau → nouvel before a masculine vowel.' },
        { t: 'mc', q: '“a good idea” =', o: ['[[une bonne idée]]', '[[une idée bonne]]', '[[un bon idée]]', '[[une bon idée]]'], why: 'bon is a BAGS adjective (before), feminine bonne.' },
        { t: 'mc', q: '“an interesting book” =', o: ['[[un livre intéressant]]', '[[un intéressant livre]]', '[[une livre intéressante]]', '[[un livre intéressante]]'], why: 'Most adjectives follow the noun.' },
        { t: 'type', q: 'Type “In my opinion, it’s a good idea.”', a: ['À mon avis, c’est une bonne idée.', 'À mon avis, c’est une bonne idée', 'A mon avis, c’est une bonne idée.'], why: 'À mon avis.' },
        { t: 'order', q: 'Put in order: “I have a friend who works in Toronto.”', a: 'J’ai une amie qui travaille à Toronto.' }
      ]
    }
  ]
});
