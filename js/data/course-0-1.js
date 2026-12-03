/* Stage 0 — Start here   |   Stage 1 — Sounds & spelling
   Conventions: [[…]] = French (tap to hear) · | splits a word into coloured pieces ·
   in multiple-choice questions the FIRST option is the correct one (shuffled on screen). */
window.COURSE = window.COURSE || { stages: [] };

window.COURSE.stages.push({
  n: 0, title: 'Start here', fr: 'Pour commencer', level: 'Start',
  blurb: 'How French works compared with English, how the TCF Canada and NCLC levels work, and how to use this course so it actually sticks.',
  lessons: [
    {
      id: 'how-french-works', title: 'How French works', fr: 'Comment marche le français', minutes: 20,
      goals: ['See the big ideas before the details', 'Use what you already know from English', 'Know the traps English speakers fall into'],
      blocks: [
        { t: 'h', text: 'You already know thousands of French words' },
        { t: 'p', html: 'After 1066, French was the language of England’s rulers for about 300 years. That’s why English is full of French: <i>government, restaurant, question, important, information, nation, possible, table, music</i>. Roughly a third of English vocabulary comes from French, and well over half from French and Latin together. Most words ending in <b>-tion</b>, <b>-ible / -able</b>, <b>-ence / -ance</b>, <b>-ique</b> (-ic) and <b>-té</b> (-ty) are near-twins.' },
        { t: 'ex', items: [['la nation', 'the nation'], ['une information', 'a piece of information'], ['possible', 'possible'], ['la liberté', 'liberty, freedom'], ['la musique', 'music'], ['important', 'important']] },
        { t: 'warn', title: 'Same spelling, French sound', html: 'These words look English but are pronounced the French way: [[information]] has four even syllables, ends in a nasal vowel, and has no “sh” sound. Always tap and listen, even when you “know” a word.' },
        { t: 'eli5', html: 'Think of French as English’s cousin who grew up abroad. You’ll recognise the face (the words), but the voice (the sounds) and the habits (the grammar) are different. This course teaches the voice first, then the habits.' },
        { t: 'h', text: 'The six big differences' },
        { t: 'p', html: '<b>1. Every noun is masculine or feminine.</b> Not just people: [[le livre]] (the book) is masculine, [[la table]] (the table) is feminine. The words for “the” and “a” change with it. Always learn a noun together with its article.' },
        { t: 'compare', en: 'the book, the table', fr: 'le livre, la table', note: '[[le]] = the (masculine), [[la]] = the (feminine). Before a vowel both become [[l’]]: [[l’école]], [[l’hôtel]].' },
        { t: 'p', html: '<b>2. Verbs change their ending for each person.</b> English has <i>speak / speaks</i>. French has [[je parle]], [[tu parles]], [[nous parlons]], [[vous parlez]]… Many endings are silent, so they sound alike but are spelled differently.' },
        { t: 'p', html: '<b>3. Many final letters are silent.</b> [[Paris]] ends in an “ee” sound, [[petit]] ends in “tee”, [[ils parlent]] sounds like “eel parl”. Stage 1 teaches you the rules, so reading aloud becomes predictable.' },
        { t: 'p', html: '<b>4. Adjectives usually come after the noun.</b>' },
        { t: 'compare', en: 'a red car', fr: 'une voiture rouge', gloss: 'a car red', note: 'A handful of short, common adjectives go before: [[un petit café]], [[une belle maison]], [[un grand problème]].' },
        { t: 'p', html: '<b>5. “Not” has two parts.</b> They wrap around the verb like bread around a sandwich filling.' },
        { t: 'compare', en: 'I don’t speak Spanish.', fr: 'Je ne parle pas espagnol.', gloss: 'I not speak not Spanish' },
        { t: 'p', html: '<b>6. Two words for “you”.</b> [[tu]] for one person you know well (friends, family, children, classmates); [[vous]] for one person you don’t know well, for anyone in a formal situation, and for more than one person.' },
        { t: 'tip', title: 'In Canada', html: 'Canadians switch to [[tu]] faster than people in France, even at work. But in an interview, with officials, and in the TCF speaking test with the examiner, start with [[vous]]. If someone tutoies you, you can follow.' },
        { t: 'h', text: 'False friends (faux amis)' },
        { t: 'p', html: 'Some words look English but mean something else. Learn these early:' },
        { t: 'vocab', items: [['actuellement', 'currently, at the moment', 'not “actually” (= en fait)'], ['une librairie', 'a bookshop', 'a library = une bibliothèque'], ['rester', 'to stay', 'to rest = se reposer'], ['attendre', 'to wait (for)', 'to attend = assister à'], ['sensible', 'sensitive', 'sensible = raisonnable'], ['éventuellement', 'possibly, if need be', 'eventually = finalement'], ['un journal', 'a newspaper', 'also a diary'], ['une location', 'a rental', 'a location = un endroit']] },
        { t: 'h', text: 'How each lesson works' },
        { t: 'list', ordered: true, items: ['<b>Read</b> the explanation. The “Like you’re five” box gives the idea in one picture.', '<b>Listen and repeat</b>: tap every French word and say it aloud. Your mouth needs the practice as much as your brain.', '<b>Take the practice test.</b> 80% marks the lesson complete, and its words go into your review deck.', '<b>Review the next day.</b> Smart review brings words back just before you forget them. Each stage ends with a checkpoint that mixes in older material.'] }
      ],
      quiz: [
        { t: 'mc', q: 'Why does English share so many words with French?', o: ['French was spoken by England’s rulers for about 300 years after 1066', 'French and English are both Germanic languages', 'English borrowed them from Canada in the 1900s', 'They are false friends'], why: 'The Norman Conquest brought French into English. French itself is a Romance language (from Latin).' },
        { t: 'mc', q: 'Which is the right way to learn a new noun?', o: ['With its article: [[la table]]', 'Alone: table', 'In the plural only', 'With an adjective'], why: 'The article tells you the gender, which you need for every article, adjective and pronoun that goes with the noun.' },
        { t: 'mc', q: 'Where does a normal adjective like “rouge” (red) go?', o: ['After the noun: [[une voiture rouge]]', 'Before the noun: une rouge voiture', 'At the end of the sentence', 'Anywhere'], why: 'Most adjectives follow the noun. Only a few short, common ones (petit, grand, beau, bon…) go before.' },
        { t: 'mc', q: 'How do you say “I don’t speak Spanish”?', o: ['[[Je ne parle pas espagnol.]]', '[[Je pas parle espagnol.]]', '[[Je ne parle espagnol pas.]]', '[[Ne je parle pas espagnol.]]'], why: '[[ne]] goes before the verb and [[pas]] right after it.' },
        { t: 'mc', q: 'You meet an immigration officer. Which “you” do you use?', o: ['[[vous]]', '[[tu]]', 'Either: it doesn’t matter'], why: '[[vous]] is the polite form for strangers and formal situations.' },
        { t: 'mc', q: '[[actuellement]] means…', o: ['currently', 'actually', 'eventually', 'actively'], why: 'A classic false friend. “Actually” is [[en fait]].' },
        { t: 'mc', q: 'Where can you borrow books for free?', o: ['[[à la bibliothèque]]', '[[à la librairie]]', '[[au journal]]', '[[à la location]]'], why: 'A [[librairie]] sells books; a [[bibliothèque]] lends them.' },
        { t: 'mc', q: '[[ils parlent]] (they speak) sounds…', o: ['the same as [[il parle]] (he speaks)', 'like “eels par-lent”', 'completely different from il parle', 'like “eel par-lay”'], why: 'The -ent verb ending is silent, and the s of ils is silent before a consonant.' },
        { t: 'mc', q: '[[attendre]] means…', o: ['to wait (for)', 'to attend', 'to pay attention', 'to stretch'], why: 'To attend a meeting is [[assister à une réunion]].' }
      ]
    },
    {
      id: 'tcf-roadmap', title: 'Your road to NCLC 7', fr: 'Ton chemin vers le NCLC 7', minutes: 15,
      goals: ['Know which French test IRCC accepts', 'Understand NCLC levels and the score you need', 'Plan a realistic pace'],
      blocks: [
        { t: 'h', text: 'Which test counts for Canada?' },
        { t: 'p', html: 'For federal immigration (Express Entry, permanent residence, citizenship), IRCC accepts two French tests: <b>TCF Canada</b> and <b>TEF Canada</b>. This course trains you for <b>TCF Canada</b>. The DELF and DALF diplomas are excellent, but IRCC doesn’t accept them for federal programs (Québec accepts them for some of its own programs).' },
        { t: 'table', cols: ['Part', 'Format', 'Time', 'Score'], rows: [['Compréhension orale (listening)', '39 multiple-choice questions', '35 min', 'out of 699'], ['Compréhension écrite (reading)', '39 multiple-choice questions', '60 min', 'out of 699'], ['Expression écrite (writing)', '3 tasks', '60 min', 'out of 20'], ['Expression orale (speaking)', '3 tasks, face to face with an examiner', '12 min', 'out of 20']], caption: 'Total: 2 h 47. Results are valid for 2 years. Source: France Éducation international.' },
        { t: 'h', text: 'NCLC: the Canadian scale' },
        { t: 'p', html: 'IRCC converts each of your four scores into an <b>NCLC level</b> (Niveaux de compétence linguistique canadiens). NCLC 7 in all four skills is the common target: it opens the French-language category of Express Entry and gives strong bonus points.' },
        { t: 'table', cols: ['NCLC', 'Reading', 'Writing', 'Listening', 'Speaking'], rows: [['10', '549–699', '16–20', '549–699', '16–20'], ['9', '524–548', '14–15', '523–548', '14–15'], ['8', '499–523', '12–13', '503–522', '12–13'], ['<b>7</b>', '<b>453–498</b>', '<b>10–11</b>', '<b>458–502</b>', '<b>10–11</b>'], ['6', '406–452', '7–9', '398–457', '7–9'], ['5', '375–405', '6', '369–397', '6'], ['4', '342–374', '4–5', '331–368', '4–5']], caption: 'TCF Canada → NCLC, from IRCC’s equivalency chart (December 2026). Always check the current table on canada.ca before you book.' },
        { t: 'warn', title: 'Your weakest skill matters', html: 'Each skill is converted separately. If you get NCLC 8 in reading but NCLC 6 in listening, you don’t have “NCLC 7 in all four”. Most learners find listening and speaking hardest, so this course trains them from the very first lesson.' },
        { t: 'eli5', html: 'NCLC 7 is roughly CEFR level B2: you can follow a normal conversation or a radio news item on a familiar topic, read an article, write a clear structured text and defend your opinion. That’s what the course builds, step by step.' },
        { t: 'h', text: 'How this course is organised' },
        { t: 'table', cols: ['Stage', 'Level', 'Matches'], rows: [['1 · Sounds & spelling', 'pre-A1', 'the phonétique strands of L’atelier A1'], ['2 · First steps', 'A1', 'L’atelier A1, Bienvenue + units 1–4'], ['3 · Everyday life', 'A1', 'L’atelier A1, units 5–8'], ['4 · Getting around', 'A2', 'L’atelier A2, units 1–8'], ['5 · Independent', 'B1', 'L’atelier B1, units 1–10'], ['6 · Confident', 'B2', 'L’atelier B2, units 1–8'], ['7 · TCF Canada', 'exam', 'all four test parts']] },
        { t: 'h', text: 'Pacing: slow is fast' },
        { t: 'list', items: ['<b>One new lesson every 2–3 days</b> is the right speed for most adults with a job. The course warns you if you finish three new lessons in one day.', '<b>Review every day</b>, even for 10 minutes. Forgetting is normal; reviewing at the right moment is what makes words permanent.', '<b>Pass each stage checkpoint</b> before you move on. It mixes in questions from earlier stages, so weak foundations show up early.', '<b>Use the books</b> if you have them: each lesson shows the matching L’atelier unit. Do the cahier exercises for that unit after the lesson.'] },
        { t: 'tip', title: 'Set your goal now', html: 'Go to <a href="#goals">Study plan</a>, choose “NCLC 7” and how many minutes a day you can give. You’ll get a daily target and a realistic finish date.' }
      ],
      quiz: [
        { t: 'mc', q: 'Which French tests does IRCC accept for Express Entry?', o: ['TCF Canada and TEF Canada', 'DELF and DALF', 'Any French diploma', 'TCF tout public only'], why: 'Only the two Canada versions are accepted for federal programs.' },
        { t: 'mc', q: 'How many parts does TCF Canada have?', o: ['Four: listening, reading, writing, speaking', 'Two: written and oral', 'Three: grammar, reading, listening', 'Five'], why: 'All four are compulsory for IRCC.' },
        { t: 'mc', q: 'For NCLC 7 in listening you need at least…', o: ['458', '453', '10/20', '400'], why: 'Listening 458–502 = NCLC 7. Reading starts at 453.' },
        { t: 'mc', q: 'For NCLC 7 in writing you need at least…', o: ['10 out of 20', '12 out of 20', '453 out of 699', '7 out of 20'], why: 'Writing and speaking are marked out of 20; 10–11 = NCLC 7.' },
        { t: 'mc', q: 'You get NCLC 8, 8, 8 and 6. Do you have NCLC 7 in all four skills?', o: ['No: one skill is below 7', 'Yes: the average is above 7', 'Yes, if the 6 is in reading', 'Only for citizenship'], why: 'Each skill counts separately.' },
        { t: 'mc', q: 'How long are TCF Canada results valid?', o: ['2 years', '6 months', '5 years', 'For life'], why: 'Results are valid for two years.' },
        { t: 'mc', q: 'What is a sensible pace for new lessons?', o: ['One every 2–3 days, with daily review', 'Five a day', 'One a month', 'As many as possible, no review'], why: 'Spacing and review build lasting foundations.' }
      ]
    }
  ]
});

window.COURSE.stages.push({
  n: 1, title: 'Sounds & spelling', fr: 'Les sons et l’orthographe', level: 'Pre-A1',
  blurb: 'The foundation of listening and speaking: the alphabet and accents, silent letters, the vowels English doesn’t have, nasal vowels, linking between words, rhythm and the French R.',
  lessons: [
    {
      id: 'alphabet-accents', title: 'The alphabet, accents and spelling aloud', fr: 'L’alphabet et les accents', minutes: 25, book: 'L’atelier A1 · Bienvenue',
      goals: ['Say the 26 letters and spell your name', 'Know what each accent does', 'Avoid the E / I and G / J traps'],
      blocks: [
        { t: 'h', text: 'The 26 letters' },
        { t: 'p', html: 'French uses the same 26 letters as English, but their names are different. You’ll spell your name, your street and your email constantly in Canada, at the bank, at the clinic and on the phone. Tap each letter to hear it.' },
        { t: 'letters', items: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z'] },
        { t: 'warn', title: 'The four classic traps', html: '<b>E</b> sounds like the “e” in “the” (not “ee”). <b>I</b> sounds like “ee”. <b>G</b> sounds like “zhay” and <b>J</b> like “zhee”: the reverse of what English speakers expect. And <b>U</b> is the French “u” sound you’ll learn in lesson 1.3.' },
        { t: 'h', text: 'Spelling aloud' },
        { t: 'p', html: 'Useful phrases to spell things on the phone:' },
        { t: 'ex', items: [['Ça s’écrit comment ?', 'How is that spelled?'], ['Vous pouvez épeler, s’il vous plaît ?', 'Can you spell it, please?'], ['M majuscule', 'capital M'], ['deux L', 'double L (two Ls)'], ['E accent aigu', 'é'], ['arobase', '@ (at sign)'], ['point com', 'dot com'], ['tiret', 'hyphen (-)'], ['tiret bas', 'underscore (_)']] },
        { t: 'dialog', title: 'At the clinic reception', lines: [['Réceptionniste', 'Votre nom, s’il vous plaît ?', 'Your name, please?'], ['Amir', 'Amir Haddad.', 'Amir Haddad.'], ['Réceptionniste', 'Ça s’écrit comment ?', 'How is that spelled?'], ['Amir', 'H, A, deux D, A, D.', 'H, A, double D, A, D.'], ['Réceptionniste', 'Et votre courriel ?', 'And your email?'], ['Amir', 'amir point haddad arobase gmail point com.', 'amir dot haddad at gmail dot com.']] },
        { t: 'h', text: 'The accents' },
        { t: 'p', html: 'Accents are not decoration: they change the sound or the meaning. Missing accents count as spelling mistakes in the TCF writing test.' },
        { t: 'table', cols: ['Mark', 'Name', 'On', 'Effect', 'Example'], rows: [['´', 'accent aigu', 'é', 'closed “ay” sound [e]', '[[le café]], [[l’été]]'], ['`', 'accent grave', 'è, à, ù', 'è = open “eh” [ɛ]; à and ù only tell words apart', '[[la mère]], [[à]] / [[a]], [[où]] / [[ou]]'], ['^', 'accent circonflexe', 'â ê î ô û', 'ê = open [ɛ]; often an old lost s', '[[la fête]] (feast), [[la forêt]] (forest)'], ['¨', 'tréma', 'ë, ï, ü', 'pronounce the vowel separately', '[[Noël]], [[naïf]]'], ['¸', 'cédille', 'ç', 'c = [s] before a, o, u', '[[français]], [[le garçon]], [[reçu]]']] },
        { t: 'eli5', html: 'The circumflex is a little roof that remembers a missing letter: [[hôpital]] = hospital, [[forêt]] = forest, [[fête]] = feast. Spot the missing s and you’ll often guess the English word.' },
        { t: 'vocab', title: 'Words to know', items: [['l’alphabet (m)', 'the alphabet'], ['une lettre', 'a letter'], ['épeler', 'to spell (aloud)'], ['un accent', 'an accent'], ['une majuscule', 'a capital letter'], ['une minuscule', 'a small letter'], ['un courriel', 'an email', 'standard in Canada; in France also “un e-mail” or “un mail”'], ['le nom de famille', 'the surname'], ['le prénom', 'the first name']] },
        { t: 'tip', title: 'Typing accents', html: 'On your phone, hold a letter to get its accents (hold e → é è ê ë). On a computer, add the “French (Canada)” keyboard, or use the accent buttons under every typing exercise in this course.' }
      ],
      quiz: [
        { t: 'mc', q: 'Which letter is said “zhee”?', o: ['J', 'G', 'I', 'E'], why: 'J = “zhee”, G = “zhay”: the reverse of English.' },
        { t: 'mc', q: 'Which letter is said “ee”?', o: ['I', 'E', 'Y', 'A'], why: 'French I sounds like English “ee”. E sounds like the “e” in “the”.' },
        { t: 'mc', q: 'What does the cédille in [[français]] do?', o: ['Makes c sound like s before a', 'Makes c sound like k', 'Makes the vowel long', 'Nothing'], why: 'Without it, “ca” would sound “ka”.' },
        { t: 'mc', q: '[[à]] and [[a]]: what is the difference?', o: ['à = to/at, a = has', 'They mean the same', 'à is louder', 'a is plural'], why: 'The grave accent on à changes the meaning, not the sound.' },
        { t: 'mc', q: 'How do you say “@” in an email address?', o: ['[[arobase]]', '[[point]]', '[[tiret]]', '[[accent]]'], why: '@ = arobase. “.” = point.' },
        { t: 'mc', q: 'Which accent always gives the closed “ay” sound?', o: ['é (accent aigu)', 'è (accent grave)', 'ë (tréma)', 'ç (cédille)'], why: 'é is always [e]; è and ê are the open [ɛ].' },
        { t: 'mc', q: '[[la forêt]] probably means…', o: ['the forest', 'the fortress', 'the foreigner', 'the fork'], why: 'The circumflex replaces an old s: forest.' },
        { t: 'type', q: 'Type the French for “How is that spelled?”', a: ['Ça s’écrit comment ?', 'Ça s’écrit comment', 'Comment ça s’écrit ?', 'Comment ça s’écrit'], why: 'Use the accent buttons for ç and é.' },
        { t: 'mc', q: '“Double L” is said…', o: ['[[deux L]]', '[[double L]]', '[[L L]]', '[[L deux]]'], why: 'French says “two L”: [[deux L]], [[deux S]].' }
      ]
    },
    {
      id: 'silent-letters', title: 'Silent letters and the final consonant rule', fr: 'Les lettres muettes', minutes: 25, book: 'L’atelier A1 · Units 1–6 (phonétique)',
      goals: ['Know which final letters to skip', 'Use the “CaReFuL” rule', 'Read common words correctly at first sight'],
      blocks: [
        { t: 'h', text: 'Most final consonants are silent' },
        { t: 'p', html: 'The single most useful reading rule: <b>a consonant at the end of a word is usually silent.</b>' },
        { t: 'ex', items: [['Paris', 'Paris', 'say “pa-ree”'], ['petit', 'small', 'say “puh-tee”'], ['grand', 'big, tall', 'the d is silent'], ['trois', 'three', 'the s is silent'], ['le temps', 'time; weather', 'p and s are silent'], ['beaucoup', 'a lot', 'p is silent']] },
        { t: 'eli5', html: 'Imagine French words have a shy tail: the last letter is written, but it doesn’t speak. Except four brave letters: C, R, F and L. Remember the English word <b>CaReFuL</b>.' },
        { t: 'h', text: 'CaReFuL: the four that are usually heard' },
        { t: 'table', cols: ['Letter', 'Usually heard', 'Examples', 'Main exceptions'], kg: [], rows: [['C', 'yes', '[[avec]], [[le parc]], [[le sac]]', '[[blanc]], [[le tabac]], [[l’estomac]]'], ['R', 'yes, in short words', '[[la mer]], [[pour]], [[la fleur]]', '<b>-er</b> verbs and many -er nouns: [[parler]], [[le boulanger]] end in [e]'], ['F', 'yes', '[[neuf]], [[actif]], [[le chef]]', '[[la clé]] / [[la clef]] (rare)'], ['L', 'yes', '[[le sel]], [[avril]], [[le journal]]', '[[gentil]], [[le fusil]]']] },
        { t: 'warn', title: 'The -er ending', html: 'At the end of verbs, <b>-er</b> sounds like [[é]]: [[parler]] = “par-lay”, [[manger]] = “mon-zhay”. The R is silent. This matters a lot: you’ll see thousands of -er verbs.' },
        { t: 'h', text: 'The silent e at the end' },
        { t: 'p', html: 'A final <b>e</b> without an accent is silent, but it makes the consonant before it heard. This is how French marks many feminine forms:' },
        { t: 'compare', en: 'big (masc.) / big (fem.)', fr: 'grand / grande', note: 'grand: the d is silent. grande: the e is silent, so now the d is heard.' },
        { t: 'ex', items: [['petit / petite', 'small (m / f)', '“puh-tee” / “puh-teet”'], ['français / française', 'French (m / f)', 's silent / s heard as [z]'], ['vert / verte', 'green (m / f)'], ['chaud / chaude', 'hot (m / f)']] },
        { t: 'h', text: 'Silent verb endings' },
        { t: 'p', html: 'The endings <b>-e, -es, -ent</b> on verbs are all silent. So these four forms sound identical:' },
        { t: 'table', cols: ['Written', 'Said'], kg: [0], rows: [['je parle', '“zhuh parl”'], ['tu parles', '“tew parl”'], ['il parle', '“eel parl”'], ['ils parlent', '“eel parl”']], caption: 'Only nous parlons and vous parlez sound different. -ent is silent on verbs, but heard in other words: [[le vent]], [[souvent]], [[lent]].' },
        { t: 'h', text: 'Other silent letters' },
        { t: 'list', items: ['<b>h</b> is never pronounced: [[l’hôtel]] = “lo-tel”, [[le homard]] = “luh o-mar”.', '<b>-s</b> and <b>-x</b> of plurals are silent: [[les livres]] sounds like [[le livre]] except for the article.', '<b>-d, -t, -p, -g</b> at the end: silent ([[le pied]], [[le chat]], [[trop]], [[long]]).', '<b>-ez</b> and <b>-et</b> sound like [e] or [ɛ]: [[le nez]], [[le billet]].'] },
        { t: 'vocab', title: 'Practise these', items: [['le restaurant', 'the restaurant', 't silent'], ['le lit', 'the bed', 't silent'], ['le bus', 'the bus', 's heard: an exception'], ['le sud', 'the south', 'd heard: an exception'], ['le mois', 'the month'], ['l’heure (f)', 'the hour, the time', 'h silent'], ['le nez', 'the nose'], ['le chef', 'the boss, the chef', 'f heard']] },
        { t: 'widget', name: 'readdrill' }
      ],
      quiz: [
        { t: 'mc', q: 'How does [[petit]] end?', o: ['With an “ee” sound: the t is silent', 'With a t sound', 'With “it”', 'With “tay”'], why: 'Final t is silent.' },
        { t: 'mc', q: 'Which final consonant is usually heard?', o: ['L, as in [[le sel]]', 'T, as in [[le chat]]', 'D, as in [[grand]]', 'S, as in [[trois]]'], why: 'CaReFuL: c, r, f, l are usually heard.' },
        { t: 'mc', q: 'How does [[parler]] end?', o: ['Like [[é]]: “par-lay”', 'With an R: “par-lair”', 'With “-er” as in English', 'With a silent e'], why: 'The -er of verbs sounds [e].' },
        { t: 'mc', q: 'In [[grande]], which letter do you hear at the end?', o: ['d', 'e', 'nothing after the n', 'the n'], why: 'The silent e makes the d heard.' },
        { t: 'mc', q: 'Which pair sounds exactly the same?', o: ['[[il parle]] / [[ils parlent]]', '[[il parle]] / [[nous parlons]]', '[[il parle]] / [[vous parlez]]', '[[grand]] / [[grande]]'], why: 'The -ent verb ending and the s of ils are silent.' },
        { t: 'mc', q: '[[l’hôtel]] is pronounced…', o: ['“lo-tel”', '“luh hoh-tel”', '“lot-ell” with an h', '“lay-otel”'], why: 'h is never pronounced in French.' },
        { t: 'mc', q: 'In [[souvent]] (often), the final -ent…', o: ['is heard as a nasal vowel: it’s not a verb', 'is silent, like in verbs', 'sounds “ent”', 'sounds “ay”'], why: 'Only the verb ending -ent is silent. In other words, -ent is a nasal vowel.' },
        { t: 'mc', q: 'Which word ends with a heard consonant?', o: ['[[avec]]', '[[trop]]', '[[le pied]]', '[[beaucoup]]'], why: 'C is one of the CaReFuL letters.' }
      ]
    },
    {
      id: 'vowels', title: 'Vowels: u vs ou, é vs è, eu', fr: 'Les voyelles', minutes: 30, book: 'L’atelier A1 · Units 7–8 (phonétique)',
      goals: ['Make the French u, which English doesn’t have', 'Hear and say é / è', 'Read the vowel spellings ou, au, eau, ai, eu, oi'],
      blocks: [
        { t: 'h', text: 'Pure vowels' },
        { t: 'p', html: 'English vowels glide: “day” is really “de-ee”, “go” is “go-oo”. French vowels are <b>pure</b>: your tongue and lips stay still. Keep your mouth tense and steady while you say them.' },
        { t: 'h', text: 'The most important pair: u and ou' },
        { t: 'p', html: 'This pair changes meaning in hundreds of words, and the TCF listening test loves it.' },
        { t: 'eli5', html: 'Say “ee” as in “see”. Keep your tongue exactly there, and now round your lips as if you’re going to whistle. That strange sound is the French <b>u</b> [y]. The <b>ou</b> sound [u] is easier: it’s like “oo” in “food”, with very round lips.' },
        { t: 'table', cols: ['u [y]', 'ou [u]'], kg: [0, 1], rows: [['tu (you)', 'tout (all)'], ['vu (seen)', 'vous (you)'], ['dessus (on top)', 'dessous (underneath)'], ['la rue (the street)', 'la roue (the wheel)'], ['le pull (sweater)', 'la poule (hen)']] },
        { t: 'h', text: 'é, è and the e of “le”' },
        { t: 'table', cols: ['Sound', 'Like…', 'Spellings', 'Examples'], kg: [], rows: [['[e] closed', '“ay” without the glide', 'é, -er, -ez, et (and)', '[[le thé]], [[parler]], [[vous avez]], [[et]]'], ['[ɛ] open', '“e” in “bed”', 'è, ê, ai, ei, e + 2 consonants', '[[la mère]], [[la fête]], [[le lait]], [[la neige]], [[elle]]'], ['[ə] the “little e”', '“a” in “about”', 'e at the end of a syllable', '[[le]], [[de]], [[petit]], [[demain]]']] },
        { t: 'tip', title: 'Don’t panic about é / è', html: 'Many French speakers (and many Canadians) blur é and è in some words. Get the spelling right and aim for the difference: it helps comprehension more than it hurts if you’re slightly off.' },
        { t: 'h', text: 'eu / œu' },
        { t: 'p', html: 'Say [e] (“ay”) and round your lips: that’s [ø] as in [[deux]], [[bleu]], [[peu]]. Open it a little and you get [œ] as in [[la sœur]], [[le cœur]], [[jeune]]. In open syllables you hear [ø], before a pronounced consonant usually [œ].' },
        { t: 'h', text: 'Letter combinations that make one sound' },
        { t: 'table', cols: ['Letters', 'Sound', 'Examples'], kg: [2], rows: [['ou', '[u] “oo”', 'vous, rouge, toujours'], ['au, eau, o', '[o] “oh” (pure)', 'chaud, l’eau, beau, le vélo'], ['ai, ei', '[ɛ] “eh”', 'mais, la neige'], ['eu, œu', '[ø] / [œ]', 'deux, la sœur'], ['oi', '[wa] “wa”', 'moi, trois, le roi'], ['u', '[y]', 'tu, la rue, une']] },
        { t: 'vocab', title: 'Words with these vowels', items: [['la rue', 'the street'], ['la roue', 'the wheel'], ['le jus', 'the juice'], ['jaune', 'yellow'], ['l’eau (f)', 'water'], ['le lait', 'milk'], ['la neige', 'snow'], ['deux', 'two'], ['la sœur', 'the sister'], ['le soir', 'the evening']] },
        { t: 'widget', name: 'readdrill' }
      ],
      quiz: [
        { t: 'mc', q: 'How do you make the French u [y]?', o: ['Say “ee” and round your lips', 'Say “oo” as in “food”', 'Say “you”', 'Say “uh”'], why: 'Tongue for “ee”, lips for “oo”.' },
        { t: 'mc', q: 'Which word has the [u] (“oo”) sound?', o: ['[[vous]]', '[[vu]]', '[[tu]]', '[[la rue]]'], why: 'ou = [u]. u alone = [y].' },
        { t: 'mc', q: '[[dessus]] and [[dessous]] mean…', o: ['on top / underneath', 'underneath / on top', 'the same thing', 'outside / inside'], why: 'dess-u-s = on top; dess-ou-s = underneath.' },
        { t: 'mc', q: 'Which spelling does NOT make the [o] sound?', o: ['ou', 'au', 'eau', 'o'], why: 'ou is [u].' },
        { t: 'mc', q: 'How is [[oi]] pronounced in [[moi]]?', o: ['“wa”', '“oy”', '“oh-ee”', '“ee”'], why: 'oi = [wa]: moi, trois, le soir.' },
        { t: 'mc', q: 'Which word has the open [ɛ] sound?', o: ['[[la mère]]', '[[le thé]]', '[[parler]]', '[[et]]'], why: 'è is open [ɛ]; é, -er, et are closed [e].' },
        { t: 'mc', q: '[[le lait]] (milk): ai sounds like…', o: ['“e” in “bed”', '“eye”', '“ay-ee”', '“a” in “cat”'], why: 'ai = [ɛ].' },
        { t: 'mc', q: 'Which word rhymes with [[deux]]?', o: ['[[bleu]]', '[[doux]]', '[[du]]', '[[dès]]'], why: 'eu in both.' },
        { t: 'mc', q: 'Listen and choose: which word did you hear?', say: 'la roue', o: ['[[la roue]]', '[[la rue]]', '[[la reine]]', '[[le roi]]'], why: '[[la roue]] = the wheel, with the “oo” sound.' }
      ]
    },
    {
      id: 'nasals', title: 'Nasal vowels', fr: 'Les voyelles nasales', minutes: 25, book: 'L’atelier A1 · Unit 5 (phonétique)',
      goals: ['Hear the three main nasal vowels', 'Know when n / m is silent', 'Tell vin / vent / vont apart'],
      blocks: [
        { t: 'h', text: 'What is a nasal vowel?' },
        { t: 'eli5', html: 'Pinch your nose and say “ah”: nothing changes. Now say the French [[an]] with your nose pinched: you feel it buzz. In a nasal vowel, air goes out through your nose too. The n or m written after it is <b>not</b> pronounced: it’s just a signal that the vowel is nasal.' },
        { t: 'p', html: 'Standard French today has three main nasal vowels (a fourth, [œ̃] in [[un]], is often merged with [ɛ̃] in France but kept distinct in Canada).' },
        { t: 'table', cols: ['Sound', 'Spellings', 'Examples', 'Tip'], kg: [2], rows: [['[ɑ̃]', 'an, am, en, em', 'France, la chambre, le vent, le temps', 'mouth open, like “ah” through the nose'], ['[ɔ̃]', 'on, om', 'bon, le nom, nous allons', 'lips rounded, like “oh” through the nose'], ['[ɛ̃]', 'in, im, ain, ein, un, um', 'le vin, important, le pain, plein, un', 'lips spread, like “a” in “bag” through the nose']] },
        { t: 'h', text: 'Three words that trap everyone' },
        { t: 'table', cols: ['Word', 'Sound', 'Meaning'], kg: [0], rows: [['le vin', '[ɛ̃]', 'wine'], ['le vent', '[ɑ̃]', 'wind'], ['ils vont', '[ɔ̃]', 'they go']], caption: 'Practise: [[Ils vont boire du vin dans le vent.]]' },
        { t: 'h', text: 'When is it NOT nasal?' },
        { t: 'p', html: 'The vowel is <b>not</b> nasal when the n / m is followed by a vowel, or is doubled. Then you hear a normal vowel + n.' },
        { t: 'compare', en: 'good (m) / good (f)', fr: 'bon / bonne', note: '[[bon]] = nasal [ɔ̃]. [[bonne]] = “bonn”: plain o, and the n is heard. This is how many feminine forms sound different.' },
        { t: 'ex', items: [['américain / américaine', 'American (m / f)', 'nasal / not nasal'], ['canadien / canadienne', 'Canadian (m / f)', 'nasal / not nasal'], ['un an / une année', 'a year', 'an is nasal, année is not'], ['plein / pleine', 'full (m / f)']] },
        { t: 'tip', title: 'In Canada', html: 'Québec nasals sound a little different: [[an]] is pushed further forward and [[in]] sounds closer to “ẽ”. You’ll still understand: the system is the same. Switch the voice to Canada on the audio page to hear it.' },
        { t: 'vocab', items: [['le pain', 'bread'], ['le vin', 'wine'], ['le vent', 'wind'], ['la chambre', 'bedroom'], ['le nom', 'name, noun'], ['le temps', 'time; weather'], ['important', 'important'], ['enfant (m/f)', 'child'], ['un', 'one, a (m)'], ['le matin', 'morning']] }
      ],
      quiz: [
        { t: 'mc', q: 'In a nasal vowel, the n or m is…', o: ['not pronounced: it signals the nasal', 'pronounced clearly', 'pronounced as “ng”', 'always doubled'], why: 'The vowel becomes nasal; the consonant disappears.' },
        { t: 'mc', q: '[[le vin]] means…', o: ['wine', 'wind', 'they go', 'twenty'], why: 'vin [ɛ̃] = wine; vent [ɑ̃] = wind; vont [ɔ̃] = (they) go.' },
        { t: 'mc', q: 'Which word has the [ɑ̃] sound?', o: ['[[le temps]]', '[[bon]]', '[[le pain]]', '[[un]]'], why: 'en / em / an / am = [ɑ̃].' },
        { t: 'mc', q: 'Which word does NOT have a nasal vowel?', o: ['[[bonne]]', '[[bon]]', '[[le nom]]', '[[le vent]]'], why: 'Double n: the vowel is plain and the n is heard.' },
        { t: 'mc', q: '[[ain]] in [[le pain]] sounds like…', o: ['[ɛ̃], the same as in [[le vin]]', '“ane” as in “pain” (English)', '[ɑ̃]', '“ah-een”'], why: 'ain, ein, in, im all give [ɛ̃].' },
        { t: 'mc', q: 'Why do [[canadien]] and [[canadienne]] sound different?', o: ['In canadienne the n is followed by e, so the vowel isn’t nasal', 'canadienne has a silent n', 'They sound the same', 'The accent is on a different syllable'], why: 'n + vowel → not nasal, n heard.' },
        { t: 'mc', q: 'Listen and choose the word you hear.', say: 'le vent', o: ['[[le vent]]', '[[le vin]]', '[[ils vont]]', '[[le bon]]'], why: '[ɑ̃]: le vent, the wind.' },
        { t: 'mc', q: 'Listen and choose the word you hear.', say: 'ils vont', o: ['[[ils vont]]', '[[le vin]]', '[[le vent]]', '[[il vend]]'], why: '[ɔ̃]: ils vont.' }
      ]
    },
    {
      id: 'linking', title: 'Liaison, enchaînement and elision', fr: 'Liaison, enchaînement, élision', minutes: 25, book: 'L’atelier A1 · Units 1, 5, 8 (phonétique)',
      goals: ['Understand why French sounds like one long word', 'Make the compulsory liaisons', 'Elide le, je, ne, de, que before a vowel'],
      blocks: [
        { t: 'h', text: 'Why French sounds like one long word' },
        { t: 'eli5', html: 'In English, you hear a little gap between words. French joins words together like beads on a string, so the end of one word slides into the start of the next. That’s why beginners say “they speak too fast”: they’re looking for gaps that don’t exist. Knowing the three linking rules makes French much easier to understand.' },
        { t: 'h', text: '1. Enchaînement: consonant slides over' },
        { t: 'p', html: 'A pronounced final consonant joins the vowel of the next word.' },
        { t: 'ex', items: [['il a', 'he has', '“ee-la”'], ['avec elle', 'with her', '“a-ve-kel”'], ['une amie', 'a friend (f)', '“ew-na-mee”']] },
        { t: 'h', text: '2. Liaison: a silent consonant wakes up' },
        { t: 'p', html: 'A normally silent final consonant is pronounced when the next word starts with a vowel or silent h. Note the sounds: <b>s, x → [z]</b>, <b>d → [t]</b>, <b>n</b> stays [n].' },
        { t: 'table', cols: ['Compulsory liaison', 'Examples'], rows: [['article / number + noun', '[[les amis]] (le-z-amis), [[un enfant]], [[deux heures]], [[mes enfants]]'], ['pronoun + verb', '[[nous avons]], [[vous êtes]], [[ils ont]], [[elles arrivent]]'], ['short adjective + noun', '[[un petit ami]], [[un grand homme]]'], ['after short words', '[[très important]], [[chez elle]], [[dans un mois]], [[c’est un…]]']] },
        { t: 'warn', title: 'ils sont vs ils ont', html: '[[ils sont]] (they are) has an [s]: “eel son”. [[ils ont]] (they have) has a [z] liaison: “eel-zon”. In listening tests this is the only clue. Train your ear now.' },
        { t: 'p', html: 'Never make a liaison after [[et]] (and), before an aspirated h ([[les héros]]: no liaison), or between a singular noun and its adjective (in [[un étudiant anglais]], the t of étudiant stays silent).' },
        { t: 'h', text: '3. Elision: a vowel drops out' },
        { t: 'p', html: 'Short words ending in a vowel lose it before a vowel or silent h, replaced by an apostrophe. Elision is <b>compulsory in writing</b>.' },
        { t: 'table', cols: ['Word', '→', 'Example'], kg: [0, 1, 2], rows: [['le, la', 'l’', 'l’ami, l’école, l’hôtel'], ['je', 'j’', 'j’aime, j’habite'], ['ne', 'n’', 'je n’ai pas'], ['de', 'd’', 'beaucoup d’amis'], ['que', 'qu’', 'qu’est-ce que…, qu’il'], ['me, te, se', 'm’, t’, s’', 'je m’appelle, il s’appelle'], ['si + il(s)', 's’', 's’il vous plaît']], caption: 'si elides only before il and ils: [[si elle vient]] stays as it is.' },
        { t: 'vocab', items: [['les amis', 'the friends', 'liaison [z]'], ['vous avez', 'you have', 'liaison [z]'], ['ils ont', 'they have', 'liaison [z]'], ['ils sont', 'they are', 'no liaison: [s]'], ['un an', 'one year', 'liaison [n]'], ['l’école (f)', 'the school'], ['j’habite', 'I live'], ['s’il vous plaît', 'please', 'formal / plural']] }
      ],
      quiz: [
        { t: 'mc', q: 'In [[les amis]], how is the s pronounced?', o: ['[z]: “lay-zamee”', '[s]', 'silent', '[sh]'], why: 'Liaison: s → [z].' },
        { t: 'mc', q: 'Which pair do you tell apart only by [s] vs [z]?', o: ['[[ils sont]] / [[ils ont]]', '[[il a]] / [[elle a]]', '[[le vin]] / [[le vent]]', '[[tu]] / [[tout]]'], why: 'sont = [s] (are); ont = [z] liaison (have).' },
        { t: 'mc', q: 'Which is correct?', o: ['[[J’aime le café.]]', 'Je aime le café.', 'J aime le café.', 'Je’aime le café.'], why: 'je → j’ before a vowel.' },
        { t: 'mc', q: 'Which is correct?', o: ['[[l’école]]', 'la école', 'le école', 'l école'], why: 'la → l’ before a vowel.' },
        { t: 'mc', q: 'Which is correct?', o: ['[[le héros]]', 'l’héros', 'les-z-héros', 'l héros'], why: 'héros starts with an aspirated h: no elision, no liaison.' },
        { t: 'mc', q: 'Where is there NO liaison?', o: ['after [[et]]: et | elle', '[[vous avez]]', '[[les enfants]]', '[[très important]]'], why: 'Never link after et.' },
        { t: 'type', q: 'Write “I don’t have” (je + ne + ai + pas) correctly.', a: ['je n’ai pas', 'je n’ai pas.'], why: 'ne → n’ before ai.' },
        { t: 'mc', q: 'Which is correct?', o: ['[[s’il vous plaît]]', 'si il vous plaît', 'se il vous plaît', 'si’l vous plaît'], why: 'si + il → s’il.' },
        { t: 'mc', q: 'Listen: what did you hear?', say: 'ils ont', o: ['[[ils ont]]', '[[ils sont]]', '[[il sont]]', '[[ils vont]]'], why: 'The [z] liaison means “they have”.' }
      ]
    },
    {
      id: 'rhythm-r', title: 'Rhythm, intonation, the silent e and the French R', fr: 'Rythme, intonation et R', minutes: 25, book: 'L’atelier A1 · Units 3, 6, 8 (phonétique)',
      goals: ['Stress the last syllable of a word group', 'Ask a question with your voice', 'Know when to drop the little e', 'Make a French R'],
      blocks: [
        { t: 'h', text: 'Even syllables, stress at the end' },
        { t: 'p', html: 'English stresses one syllable in each word: <i>PHO-to-graph, pho-TO-gra-phy</i>. French gives every syllable the same weight and puts a slight lengthening on the <b>last syllable of each group of words</b>.' },
        { t: 'compare', en: 'information (in-for-MA-tion)', fr: 'information (in-for-ma-TION)', note: 'Four equal beats, the last one slightly longer. Clap it: ta-ta-ta-TAA.' },
        { t: 'ex', items: [['Je m’appelle Sophie.', 'My name is Sophie.', 'stress on -phie'], ['J’habite à Montréal.', 'I live in Montréal.', 'stress on -al'], ['Le matin, je travaille.', 'In the morning, I work.', 'two groups: -tin / -vaille']] },
        { t: 'h', text: 'Intonation: questions with your voice' },
        { t: 'p', html: 'In everyday French, the easiest way to ask a yes/no question is to keep the sentence as it is and <b>raise your voice at the end</b>.' },
        { t: 'ex', items: [['Tu viens.', 'You’re coming.', 'voice falls'], ['Tu viens ?', 'Are you coming?', 'voice rises'], ['Vous êtes canadien ?', 'Are you Canadian?', 'voice rises']] },
        { t: 'tip', title: 'Punctuation', html: 'French puts a space before ? ! : ; and inside « quotation marks »: [[Tu viens ?]] In Canada the space before ? and ! is often thin or omitted; the TCF accepts both.' },
        { t: 'h', text: 'The “little e” [ə] often disappears' },
        { t: 'p', html: 'In normal speech, the e in [[je]], [[le]], [[de]], [[ne]], [[petit]], [[samedi]] is often dropped when it’s not needed to pronounce the consonants. This is why spoken French sounds “compressed”.' },
        { t: 'table', cols: ['Written', 'Careful speech', 'Everyday speech'], rows: [['je ne sais pas', 'zhuh nuh say pa', '“zhn’sé pa” or even “shé pa”'], ['samedi', 'sa-muh-dee', '“sam-dee”'], ['petit', 'puh-tee', '“p’tee”'], ['tu ne peux pas', 'tew nuh puh pa', '“tu peux pas” (ne dropped)']], caption: 'Write the full form. But expect the short form when you listen, especially in Canada.' },
        { t: 'h', text: 'The French R' },
        { t: 'eli5', html: 'The French R is made at the back of the throat, where you’d gargle. Say “k”, feel where your tongue touches, then let air rub there softly without stopping, like a very gentle gargle. Practise with [[gr]]: [[gros]], [[grand]], [[la Grèce]]. Never roll it like Spanish, and never use the English R.' },
        { t: 'ex', items: [['rouge', 'red'], ['Paris', 'Paris'], ['merci', 'thank you'], ['le restaurant', 'the restaurant'], ['très', 'very'], ['la rue', 'the street']] },
        { t: 'tip', title: 'Canada', html: 'In Québec you may hear a rolled R from some older speakers in rural areas. Most young Canadians use the back-of-the-throat R, like in France.' }
      ],
      quiz: [
        { t: 'mc', q: 'Where does French put the stress in a group of words?', o: ['On the last syllable', 'On the first syllable', 'On the second syllable', 'On every syllable equally, no lengthening at all'], why: 'Equal beats, slight lengthening at the end of the group.' },
        { t: 'mc', q: 'How can you turn [[Vous êtes prêt.]] into a question without changing words?', o: ['Raise your voice at the end', 'Lower your voice', 'Say it faster', 'Stress the first word'], why: 'Rising intonation = yes/no question.' },
        { t: 'mc', q: '[[samedi]] in everyday speech often sounds like…', o: ['“sam-dee”', '“sa-may-dee”', '“sam-uh-die”', '“sa-mid”'], why: 'The little e drops out.' },
        { t: 'mc', q: 'Where is the French R made?', o: ['At the back of the throat', 'With the tip of the tongue, rolled', 'Like the English R', 'With the lips'], why: 'A soft gargle at the back, where you say k.' },
        { t: 'mc', q: 'Which spelling is standard French?', o: ['[[Tu viens ?]] (space before ?)', 'Tu viens?? ', '¿Tu viens?', 'Tu viens ? ?'], why: 'In France there’s a space before ? and !. In Canada it’s often omitted; both are accepted.' },
        { t: 'mc', q: 'In casual speech, [[je ne sais pas]] often becomes…', o: ['“chais pas” (ne and e dropped)', '“je sais pas pas”', '“je ne pas”', '“sais je pas”'], why: 'Expect this when listening. Write the full form.' },
        { t: 'mc', q: 'How many syllables in [[information]]?', o: ['4: in-for-ma-tion', '5', '3', '2'], why: 'in-for-ma-tion, the last one slightly longer.' }
      ]
    }
  ]
});
