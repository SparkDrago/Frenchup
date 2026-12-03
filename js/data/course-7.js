/* Stage 7 — TCF Canada (exam technique for all four parts)
   Format facts: France Éducation international (TCF Canada page); NCLC table: IRCC equivalency chart (Dec 2026). */
window.COURSE = window.COURSE || { stages: [] };

window.COURSE.stages.push({
  n: 7, title: 'TCF Canada', fr: 'Objectif TCF Canada', level: 'Exam',
  blurb: 'Exam technique for each part of the TCF Canada: what the tasks look like, how they are marked, the traps, and a method for each. Pair every lesson with timed practice in the TCF centre.',
  lessons: [
    {
      id: 'tcf-decoded', title: 'TCF Canada decoded: format, scoring, NCLC', fr: 'Le TCF Canada', minutes: 25,
      goals: ['Know exactly what happens on test day', 'Understand how scores turn into NCLC levels', 'Plan your last months of preparation'],
      blocks: [
        { t: 'h', text: 'The four tests' },
        { t: 'table', cols: ['Test', 'Format', 'Time', 'Score'], rows: [['Compréhension orale', '39 multiple-choice questions, 4 options, 1 correct', '35 min', '/699'], ['Compréhension écrite', '39 multiple-choice questions', '60 min', '/699'], ['Expression écrite', '3 tasks, in order', '60 min', '/20'], ['Expression orale', '3 tasks, face to face with an examiner', '12 min (incl. 2 min preparation)', '/20']], caption: 'Total 2 h 47. Paper or computer, depending on the centre. Results valid 2 years. There is a minimum wait between two sittings (France Éducation international documents mention 20 or 30 days, so check the current rule with your centre). Source: France Éducation international.' },
        { t: 'p', html: 'The comprehension questions get <b>progressively harder</b>, from A1 to C2. The first questions are easy points: don’t rush them. Only correct answers count (weighted by difficulty); a wrong answer scores 0, the same as a blank. So <b>never leave a question blank</b>.' },
        { t: 'h', text: 'From score to NCLC' },
        { t: 'widget', name: 'ncl' },
        { t: 'warn', title: 'Re-marking is suspended', html: 'France Éducation international announced that from 1 September 2026, requests to re-mark the writing and speaking tests won’t be accepted for about a year. Aim a little above your target score: if you need 10/20, train for 12.' },
        { t: 'h', text: 'Writing and speaking: what the examiners mark' },
        { t: 'list', items: ['<b>Task completion</b>: did you do exactly what was asked, for the right reader, with the right word count?', '<b>Coherence</b>: a clear plan, paragraphs, linking words.', '<b>Range</b>: varied vocabulary and structures (tenses, relatives, subjunctive, hypotheses).', '<b>Accuracy</b>: grammar, agreement, spelling (written), pronunciation and fluency (spoken).', '<b>Sociolinguistic fit</b>: tu or vous, formal or familiar, greetings and sign-offs.'] },
        { t: 'warn', title: 'Automatic fail traps (writing)', html: 'A production can be rated “A1 non atteint” if a task is <b>missing</b>, <b>off-topic</b>, <b>outside the word range</b>, or (on paper) <b>illegible</b>. One “word” = anything between two spaces, so [[c’est-à-dire]] is one word and [[un bon sujet]] is three.' },
        { t: 'h', text: 'The last 8 weeks' },
        { t: 'list', ordered: true, items: ['Weeks 1–2: one lesson of this stage every two days; diagnostic mock in the TCF centre.', 'Weeks 3–6: daily timed practice of your weakest skill; two writing tasks and three speaking tasks a week, corrected by a teacher or the community.', 'Weeks 7–8: full mocks under exam timing; review your mistake list; sleep and routine the week before.'] },
        { t: 'tip', title: 'Book early', html: 'TCF Canada sessions fill up fast in many cities. Book through an approved centre (Alliance Française, universities, France Éducation international centres) as soon as you have a target date.' }
      ],
      quiz: [
        { t: 'mc', q: 'How long is the listening test?', o: ['35 minutes', '60 minutes', '12 minutes', '2 hours'], why: '39 questions in 35 minutes.' },
        { t: 'mc', q: 'How many questions in the reading test?', o: ['39', '29', '50', '3'], why: '39 MCQ in 60 minutes.' },
        { t: 'mc', q: 'Should you leave a question blank if you’re unsure?', o: ['No: there’s no penalty for a wrong answer', 'Yes: wrong answers cost points', 'Only in listening', 'Only the last ten'], why: 'Always answer.' },
        { t: 'mc', q: 'How many words is [[c’est-à-dire]] for the TCF?', o: ['1', '3', '4', '0'], why: 'Anything between two spaces = one word.' },
        { t: 'mc', q: 'What can make a writing task “A1 non atteint”?', o: ['Being outside the word range', 'Using vous instead of tu', 'Writing two paragraphs', 'Using a linking word'], why: 'Word count, off-topic, missing task or illegible.' },
        { t: 'mc', q: 'For NCLC 7 in speaking you need…', o: ['10/20', '12/20', '458', '7/20'], why: '10–11/20 = NCLC 7.' },
        { t: 'mc', q: 'The comprehension questions are…', o: ['ordered from easiest to hardest', 'random in difficulty', 'all B2 level', 'hardest first'], why: 'They progress from A1 to C2.' },
        { t: 'mc', q: 'How are the comprehension (MCQ) scores calculated?', o: ['Correct answers are weighted by the difficulty of each question', 'Each wrong answer removes a point', 'Only the last 10 questions count', 'The average of the four tests'], why: 'France Éducation international: only correct answers count, weighted by difficulty; wrong or blank answers score 0.' }
      ]
    },
    {
      id: 'tcf-listening', title: 'Listening (compréhension orale): method', fr: 'Compréhension orale', minutes: 35,
      goals: ['Use the seconds before each recording well', 'Recognise the main question types', 'Avoid the distractor traps'],
      blocks: [
        { t: 'h', text: 'What you’ll hear' },
        { t: 'p', html: 'Short recordings from everyday life up to radio interviews and debates: messages, announcements, conversations, news items, opinions. Each recording is played <b>once</b>. Early items are slow and simple; later items are fast, natural and abstract.' },
        { t: 'h', text: 'The 4-step method' },
        { t: 'list', ordered: true, items: ['<b>Read the question and options first</b> (you have a few seconds). Underline the key word: who? where? why? what is the purpose?', '<b>Predict</b>: what kind of situation is it? A station? A doctor? A debate?', '<b>Listen for meaning, not words</b>. The right answer usually <i>rephrases</i> what you hear; the wrong ones often <i>repeat</i> words from the recording.', '<b>Decide and move on.</b> Never dwell on a lost question: the next recording starts.'] },
        { t: 'warn', title: 'The repeated-word trap', html: 'If you hear [[train]], an option saying “il prend le train” may be a trap if the speaker said [[Je ne prends plus le train depuis que j’ai une voiture.]] Listen to the whole sentence, especially <b>negations</b> ([[ne… plus]], [[jamais]]) and <b>contrasts</b> ([[mais]], [[pourtant]], [[en revanche]]).' },
        { t: 'h', text: 'Question types' },
        { t: 'table', cols: ['Type', 'Example question', 'Listen for'], rows: [['situation', 'Où se passe la scène ?', 'place words, background'], ['purpose', 'Pourquoi cette personne appelle-t-elle ?', 'je vous appelle pour…, je voudrais…'], ['detail', 'À quelle heure part le train ?', 'numbers, times, dates'], ['opinion / attitude', 'Que pense l’intervenant de… ?', 'à mon avis, je trouve dommage que…, tone'], ['main idea', 'Quel est le thème principal ?', 'the first and last sentences']] },
        { t: 'h', text: 'Sounds that decide answers' },
        { t: 'list', items: ['[[ils sont]] / [[ils ont]] — [s] or [z]', '[[le / les]], [[du / deux]] — singular or plural', '[[je fais]] / [[j’ai fait]] — present or past', '[[quatre-vingts]] / [[cent vingt]], [[soixante-dix]] / [[soixante]] — numbers', 'dropped ne: [[j’sais pas]] = je ne sais pas'] },
        { t: 'tip', title: 'Train every day', html: 'Ten minutes a day of natural audio (Radio-Canada, RFI) beats two hours on Sunday. Use the listening practice in the TCF centre: play once, answer, then read the transcript.' }
      ],
      quiz: [
        { t: 'mc', q: 'How many times is each listening recording played?', o: ['Once', 'Twice', 'Three times', 'As many as you like'], why: 'Once: prepare by reading the question first.' },
        { t: 'mc', q: 'The correct option usually…', o: ['rephrases what you hear', 'repeats the exact words you hear', 'is the longest option', 'is always option B'], why: 'Distractors often repeat words.' },
        { t: 'mc', q: 'You hear: [[Je ne prends plus le bus depuis que j’ai un vélo.]] What is true?', o: ['The speaker now cycles.', 'The speaker takes the bus.', 'The speaker bought a bus pass.', 'The speaker has no bike.'], why: 'ne… plus = no longer.' },
        { t: 'mc', q: 'Listen and choose what the speaker means.', say: 'Ils ont trois enfants.', o: ['They have three children.', 'They are three children.', 'They will have three children.', 'He has three children.'], why: '[z] liaison: ils ont.' },
        { t: 'mc', q: 'Listen: which number?', say: 'quatre-vingt-dix-sept', o: ['97', '87', '77', '417'], why: '80 + 17.' },
        { t: 'mc', q: 'To find the purpose of a phone message, listen for…', o: ['[[Je vous appelle pour…]]', '[[Il fait beau]]', 'the speaker’s name only', 'background music'], why: 'Purpose markers.' },
        { t: 'mc', q: 'What should you do if you miss an answer?', o: ['Guess and focus on the next recording', 'Wait for it to be replayed', 'Leave it blank', 'Stop the test'], why: 'There’s no replay and no penalty for guessing.' },
        { t: 'mc', q: 'Listen and choose.', say: 'J’ai fait les courses.', o: ['I did the shopping (past).', 'I’m doing the shopping (now).', 'I will do the shopping.', 'I have to do the shopping.'], why: 'j’ai fait = passé composé.' }
      ]
    },
    {
      id: 'tcf-reading', title: 'Reading (compréhension écrite): method', fr: 'Compréhension écrite', minutes: 35,
      goals: ['Manage 39 questions in 60 minutes', 'Find information fast without reading every word', 'Handle long B2–C1 texts'],
      blocks: [
        { t: 'h', text: 'What you’ll read' },
        { t: 'p', html: 'Signs, ads, messages and forms at the start; then emails, articles, opinion pieces and literary or scientific extracts. Difficulty increases steadily.' },
        { t: 'h', text: 'Timing' },
        { t: 'table', cols: ['Questions', 'Level', 'Time to spend'], rows: [['1–10', 'A1–A2', '~1 minute each (10 min)'], ['11–25', 'B1–B2', '~1½ minutes each (22 min)'], ['26–39', 'B2–C2', '~2 minutes each (28 min)']], caption: 'Keep a watch in view. If one question takes more than 3 minutes, choose your best guess and come back if time remains.' },
        { t: 'h', text: 'The method' },
        { t: 'list', ordered: true, items: ['<b>Question first.</b> Know what you’re looking for before you read.', '<b>Skim</b> the text: title, first sentence of each paragraph, the conclusion.', '<b>Scan</b> for the zone that answers the question (names, numbers, key words and their synonyms).', '<b>Read that zone carefully</b>, word by word, and compare it with each option.', '<b>Eliminate</b>: an option is wrong if even one detail is false or not said.'] },
        { t: 'h', text: 'Words that change everything' },
        { t: 'vocab', items: [['ne… que', 'only'], ['ne… guère', 'hardly'], ['toutefois / cependant', 'however'], ['en revanche', 'on the other hand'], ['certes', 'admittedly'], ['néanmoins', 'nevertheless'], ['à condition que', 'provided that'], ['sauf', 'except'], ['au contraire', 'on the contrary'], ['il est question de', 'it is about'], ['il s’agit de', 'it is about'], ['autrement dit', 'in other words']] },
        { t: 'warn', title: 'Attitude questions', html: 'For “Quelle est l’opinion de l’auteur ?”, look at adjectives and adverbs ([[malheureusement]], [[heureusement]], [[inquiétant]], [[prometteur]]), the conditional (distance: [[ce serait]]), and concessions ([[certes … mais]]). The author’s view is usually <b>after</b> the mais.' },
        { t: 'tip', title: 'Read every day', html: 'Read one short article a day in the Library (import it from a news site), and tap unknown words. At B2 you need to read quickly: aim to know 5,000+ words.' }
      ],
      quiz: [
        { t: 'mc', q: 'How long do you have for the reading test?', o: ['60 minutes for 39 questions', '35 minutes for 39 questions', '60 minutes for 50 questions', '90 minutes'], why: '60 min, 39 MCQ.' },
        { t: 'mc', q: 'What should you read first?', o: ['The question', 'The whole text, slowly', 'The last paragraph only', 'The options only'], why: 'Know what you’re looking for.' },
        { t: 'mc', q: '[[Le musée est ouvert tous les jours sauf le lundi.]] When is it closed?', o: ['Monday', 'Every day', 'Sunday', 'Never'], why: 'sauf = except.' },
        { t: 'mc', q: '[[Certes, le projet est coûteux, mais il créera des emplois.]] The author is…', o: ['rather in favour of the project', 'against the project', 'neutral, no opinion', 'only worried about cost'], why: 'The view comes after mais.' },
        { t: 'mc', q: '[[Il ne reste que quelques billets.]] means…', o: ['Only a few tickets are left.', 'No tickets are left.', 'Many tickets are left.', 'Tickets are not for sale.'], why: 'ne… que = only.' },
        { t: 'mc', q: 'An option is wrong if…', o: ['even one detail is false or not stated', 'it uses synonyms', 'it is short', 'it repeats a word from the text'], why: 'Check every detail.' },
        { t: 'mc', q: 'About how long per question for the last, hardest questions?', o: ['About 2 minutes', 'About 10 seconds', 'About 5 minutes', 'There is no time limit'], why: 'Save time on early questions for the hard ones.' },
        { t: 'mc', q: '[[Il s’agit d’un article sur…]] means…', o: ['It is an article about…', 'He is acting in an article…', 'It is necessary to read…', 'The article is old…'], why: 'il s’agit de = it is about.' }
      ]
    },
    {
      id: 'tcf-writing-12', title: 'Writing tasks 1 and 2: messages and accounts', fr: 'Expression écrite : tâches 1 et 2', minutes: 40,
      goals: ['Write a 60–120 word message (task 1)', 'Write a 120–150 word account with opinions (task 2)', 'Manage the 60 minutes for all three tasks'],
      blocks: [
        { t: 'h', text: 'The three tasks and the clock' },
        { t: 'table', cols: ['Task', 'What', 'Words', 'Suggested time'], rows: [['1', 'A message to describe, tell or explain, for a reader whose role is given (friend, colleague, landlord…)', '60–120', '~12 min'], ['2', 'An article, letter or note for several readers: an account of an experience or a story, with comments and opinions, for a purpose (complain, convince, reconcile…)', '120–150', '~20 min'], ['3', 'A text comparing two points of view on a social issue from two short documents, then your opinion', '120–180', '~25 min']], caption: 'Do them in order, and keep 3 minutes at the end to reread. Source for word ranges: France Éducation international.' },
        { t: 'h', text: 'Task 1: a short message' },
        { t: 'list', items: ['<b>Greeting</b> that fits the reader: [[Salut Léa,]] / [[Bonjour Madame Tremblay,]]', '<b>Why you’re writing</b> in one sentence: [[Je t’écris pour te raconter…]] / [[Je vous écris au sujet de…]]', '<b>2–3 details</b> answering every point in the instructions.', '<b>Closing</b>: a question, an invitation or a thank-you, then a sign-off: [[À bientôt !]] / [[Cordialement,]]'] },
        { t: 'h', text: 'Model task 1 (≈ 90 words)' },
        { t: 'p', html: '<i>Instruction: You have just moved into a new apartment. Write to a friend to describe it and invite them for dinner.</i>' },
        { t: 'p', html: '[[Salut Camille,]]<br>[[Je t’écris pour te donner de mes nouvelles : ça y est, j’ai déménagé ! Mon nouvel appartement est un 4 ½ dans le quartier Rosemont, à deux minutes du métro. Il est plus grand que l’ancien et très lumineux, avec un petit balcon où je peux prendre mon café le matin. Les voisins ont l’air sympathiques.]]<br>[[Est-ce que tu veux venir souper samedi prochain, vers dix-neuf heures ? Je prépare un couscous, ta recette préférée ! Dis-moi si tu es libre.]]<br>[[À bientôt,]]<br>[[Youssef]]' },
        { t: 'h', text: 'Task 2: an account with opinions' },
        { t: 'list', ordered: true, items: ['<b>Title or greeting</b>, depending on the format (blog article, letter, note).', '<b>Context</b>: when, where, who (imparfait for the setting).', '<b>What happened</b> (passé composé), in 2–3 steps with linking words.', '<b>Your reaction and opinion</b>: [[Ce qui m’a le plus surpris, c’est…]], [[Je trouve inacceptable que…]] (subjunctive).', '<b>Purpose</b>: a request, a recommendation, a call to action.'] },
        { t: 'h', text: 'Model task 2 (≈ 125 words)' },
        { t: 'p', html: '<i>Instruction: On a newcomers’ forum, tell about your first experience looking for a job in Canada and give advice to other newcomers.</i>' },
        { t: 'p', html: '[[Ma première recherche d’emploi au Canada]]<br>[[Quand je suis arrivé à Québec il y a un an, je pensais trouver un travail rapidement, car j’avais dix ans d’expérience en comptabilité. Pourtant, les premières semaines ont été difficiles : j’ai envoyé une trentaine de CV et je n’ai reçu aucune réponse.]]<br>[[Ensuite, une conseillère d’un organisme d’aide aux immigrants m’a expliqué qu’il fallait adapter mon CV au format québécois et surtout développer mon réseau. J’ai donc participé à des activités de réseautage et j’ai fait du bénévolat. Deux mois plus tard, j’ai décroché un poste !]]<br>[[Ce que je retiens, c’est que l’expérience ne suffit pas. Si vous venez d’arriver, je vous conseille de contacter un organisme d’accueil dès votre première semaine. Bon courage à tous !]]' },
        { t: 'tip', title: 'Check before you move on', html: 'Count your words. Check: tu/vous consistent? Every point of the instruction answered? Agreements (être verbs, adjectives)? At least three linking words? One complex structure (relative, subjunctive, hypothesis)?' }
      ],
      quiz: [
        { t: 'mc', q: 'Word range for task 1:', o: ['60–120', '120–150', '120–180', '200–250'], why: 'Task 1: 60–120 words.' },
        { t: 'mc', q: 'Word range for task 2:', o: ['120–150', '60–120', '120–180', '150–200'], why: 'Task 2: 120–150 words.' },
        { t: 'mc', q: 'Word range for task 3:', o: ['120–180', '60–120', '120–150', '250 minimum'], why: 'Task 3: 120–180 words.' },
        { t: 'mc', q: 'Total time for the writing test:', o: ['60 minutes for all three tasks', '60 minutes per task', '35 minutes', '12 minutes'], why: '60 minutes in total.' },
        { t: 'mc', q: 'A message to your landlord begins best with…', o: ['[[Madame, Monsieur,]] or [[Bonjour Monsieur Gagnon,]]', '[[Salut !]]', '[[Coucou,]]', 'No greeting'], why: 'Formal reader → formal greeting.' },
        { t: 'mc', q: 'In task 2, which tense typically sets the scene?', o: ['imparfait', 'futur simple', 'impératif', 'subjonctif'], why: 'Setting: imparfait; events: passé composé.' },
        { t: 'mc', q: 'Which sentence expresses an opinion with a B2 structure?', o: ['[[Je trouve regrettable que les délais soient si longs.]]', '[[Les délais sont longs.]]', '[[J’ai attendu.]]', '[[C’est long, les délais.]]'], why: 'Judgement + que + subjunctive.' },
        { t: 'mc', q: 'A suitable closing for a formal letter:', o: ['[[Je vous prie d’agréer, Madame, Monsieur, mes salutations distinguées.]] or [[Cordialement,]]', '[[Bisous !]]', '[[À plus !]]', '[[Salut !]]'], why: 'Formal sign-offs.' }
      ]
    },
    {
      id: 'tcf-writing-3', title: 'Writing task 3: comparing two points of view', fr: 'Expression écrite : tâche 3', minutes: 40,
      goals: ['Summarise two short documents in your own words', 'Compare them with the right connectors', 'Give a clear, argued opinion in 120–180 words'],
      blocks: [
        { t: 'h', text: 'What the task asks' },
        { t: 'p', html: 'You get two short texts that disagree on a social issue (screens at school, remote work, cars in city centres…). You write <b>one text</b> for a newspaper, a website, a colleague or a manager that (1) presents and compares the two viewpoints, then (2) gives <b>your own opinion</b>.' },
        { t: 'warn', title: 'Don’t copy the documents', html: 'Rephrase. Copying whole sentences doesn’t show your level, and examiners discount it. Change the structure: verb → noun, active → passive, and use synonyms.' },
        { t: 'h', text: 'A plan that fits 120–180 words' },
        { t: 'table', cols: ['Part', 'Content', 'Words'], rows: [['1. Introduction', 'the topic, as a question', '15–25'], ['2. Document 1', 'its view in your words + one reason', '30–40'], ['3. Document 2', 'the opposite view + one reason, with a contrast connector', '30–40'], ['4. Your opinion', 'which side (or a nuanced position), 1–2 arguments, an example', '40–60'], ['5. Conclusion', 'one sentence', '10–15']] },
        { t: 'h', text: 'Phrases to present and compare' },
        { t: 'vocab', items: [['Selon le premier document, …', 'According to the first document, …'], ['L’auteur du premier texte estime que…', 'The author of the first text believes that…'], ['Le second document, quant à lui, affirme que…', 'The second document, for its part, claims that…'], ['Alors que le premier…, le second…', 'Whereas the first…, the second…'], ['Les deux textes s’accordent sur…', 'Both texts agree on…'], ['Pour ma part, …', 'For my part, …'], ['Il me semble que…', 'It seems to me that…'], ['Je rejoins plutôt l’avis du…', 'I rather agree with the view of…']] },
        { t: 'h', text: 'Model (≈ 125 words)' },
        { t: 'p', html: '<i>Document 1: Schools should ban phones: they distract pupils and harm their results. Document 2: Phones are learning tools; banning them prepares pupils badly for the digital world.</i>' },
        { t: 'p', html: '[[Faut-il interdire le téléphone portable à l’école ? La question divise.]]<br>[[Selon le premier document, le téléphone est une source de distraction qui nuit à la concentration des élèves et donc à leurs résultats. Le second texte, quant à lui, estime au contraire qu’il s’agit d’un outil pédagogique utile et qu’une interdiction priverait les jeunes d’une compétence indispensable aujourd’hui.]]<br>[[Pour ma part, je rejoins plutôt l’avis du premier document, tout en le nuançant. En effet, il est prouvé que les notifications interrompent constamment l’attention. Toutefois, interdire totalement le téléphone ne me semble pas réaliste. Il serait préférable que les enseignants l’autorisent uniquement pour des activités précises, par exemple des recherches en classe.]]<br>[[En définitive, ce n’est pas l’objet qui pose problème, mais l’usage qu’on en fait.]]' },
        { t: 'tip', title: 'Score boosters', html: 'One concession ([[certes… mais]], [[tout en]] + participle), one subjunctive ([[il serait préférable que…]]), one hypothesis ([[si… imparfait, conditionnel]]), varied connectors, no repetition of the documents’ exact words.' }
      ],
      quiz: [
        { t: 'mc', q: 'What must task 3 include?', o: ['A comparison of both documents AND your own opinion', 'Only your opinion', 'Only a summary of document 1', 'A letter to a friend'], why: 'Compare + opinion.' },
        { t: 'mc', q: 'Copying sentences from the documents is…', o: ['a bad idea: rephrase in your own words', 'recommended to save time', 'required', 'only allowed for the introduction'], why: 'Rephrasing shows your level.' },
        { t: 'mc', q: 'To introduce the second document’s view:', o: ['[[Le second document, quant à lui, …]]', '[[Pour conclure, …]]', '[[D’abord, …]] only', '[[Bisous, …]]'], why: 'quant à lui = for its part.' },
        { t: 'mc', q: '[[Alors que le premier texte est favorable, le second…]] — alors que expresses…', o: ['contrast', 'cause', 'time only', 'purpose'], why: 'alors que = whereas.' },
        { t: 'mc', q: 'Which opinion sentence is most nuanced?', o: ['[[Je rejoins plutôt le premier avis, tout en le nuançant.]]', '[[Le premier a raison.]]', '[[Moi, je suis d’accord.]]', '[[C’est nul.]]'], why: 'Nuance + B2 structure (tout en + participle).' },
        { t: 'mc', q: '[[Il serait préférable que les élèves ___ leur téléphone éteint.]]', o: ['[[gardent]]', '[[gardaient]]', '[[garderont]]', '[[garderaient]]'], why: 'il serait préférable que + subjunctive.' },
        { t: 'mc', q: 'About how many words for your own opinion in task 3?', o: ['40–60', '5–10', '150', '0: only compare'], why: 'The opinion is the biggest part.' },
        { t: 'mc', q: '[[Les deux textes s’accordent sur…]] means…', o: ['Both texts agree on…', 'Both texts disagree about…', 'The texts are tuned…', 'The texts are written by…'], why: 's’accorder sur = to agree on.' }
      ]
    },
    {
      id: 'tcf-speaking', title: 'Speaking tasks 1, 2 and 3', fr: 'Expression orale', minutes: 45,
      goals: ['Present yourself naturally for 2 minutes (task 1)', 'Lead a role-play to obtain information (task 2)', 'Defend a point of view spontaneously (task 3)'],
      blocks: [
        { t: 'h', text: 'The 12 minutes' },
        { t: 'table', cols: ['Task', 'What', 'Time'], rows: [['1 · Entretien dirigé', 'The examiner asks about you: family, work, studies, hobbies, plans. No preparation.', '2 min'], ['2 · Exercice en interaction', 'You get a situation card and play a role to obtain information (renting, booking, enrolling…). The examiner plays the other person.', '5 min 30, incl. 2 min preparation'], ['3 · Point de vue', 'The examiner asks a question on a general topic. You give and defend your opinion. No preparation.', '4 min 30']], caption: 'Source: France Éducation international. Use vous with the examiner.' },
        { t: 'h', text: 'Task 1: present yourself' },
        { t: 'p', html: 'Prepare a flexible 90-second story, not a memorised speech. Cover: name, origin, family, job or studies, why French / why Canada, hobbies, plans. Use several tenses: [[J’ai grandi à…]] (PC), [[Quand j’étais jeune…]] (imparfait), [[Je travaille comme… depuis…]] (present), [[Si tout va bien, je m’installerai à…]] (future).' },
        { t: 'h', text: 'Task 2: ask, react, follow up' },
        { t: 'list', items: ['<b>Use the 2 minutes</b> to note 6–8 questions covering price, dates, times, conditions, documents, place, options.', '<b>Open politely</b>: [[Bonjour, je vous appelle au sujet de l’annonce pour…]]', '<b>Vary your question forms</b>: [[Est-ce que… ?]], [[Pourriez-vous me dire si… ?]], [[J’aimerais savoir combien…]], [[Serait-il possible de… ?]]', '<b>React</b> to answers: [[Ah, d’accord.]] [[C’est un peu cher, est-ce qu’il y a une réduction ?]]', '<b>Close</b>: summarise and thank: [[Donc, si je comprends bien… Merci beaucoup, au revoir.]]'] },
        { t: 'h', text: 'Task 3: a structured opinion' },
        { t: 'list', ordered: true, items: ['<b>Rephrase the question</b> to gain time: [[Alors, la question est de savoir si…]]', '<b>State your position</b>: [[Personnellement, je pense que…]]', '<b>Argument 1 + example</b> from your life or country.', '<b>Argument 2 + example</b>.', '<b>Concede</b>: [[Certes, certains diront que… mais…]]', '<b>Conclude</b>: [[Donc, pour moi…]]. If the examiner asks follow-up questions, that’s normal: answer and develop.'] },
        { t: 'vocab', title: 'Gaining time naturally', items: [['C’est une bonne question.', 'That’s a good question.'], ['Comment dire…', 'How can I put it…'], ['Laissez-moi réfléchir un instant.', 'Let me think for a moment.'], ['En fait, …', 'Actually, …'], ['Ce que je veux dire, c’est que…', 'What I mean is that…'], ['Pourriez-vous répéter la question, s’il vous plaît ?', 'Could you repeat the question, please?']] },
        { t: 'tip', title: 'Practise with the timer', html: 'In the TCF centre, the speaking trainer gives you real-format questions with the official timings, records you, and lets you listen back. Do three tasks a week and compare with the checklist.' }
      ],
      quiz: [
        { t: 'mc', q: 'How long is the whole speaking test?', o: ['12 minutes', '35 minutes', '60 minutes', '2 minutes'], why: '12 minutes including 2 minutes of preparation.' },
        { t: 'mc', q: 'Which task has preparation time?', o: ['Task 2 (2 minutes)', 'Task 1', 'Task 3', 'None'], why: 'Only the interaction task.' },
        { t: 'mc', q: 'In task 2, your role is mainly to…', o: ['obtain information by asking questions', 'give a speech about yourself', 'argue an opinion', 'read a text aloud'], why: 'Exercice en interaction: get information.' },
        { t: 'mc', q: 'Which question form is the most polite in task 2?', o: ['[[Pourriez-vous me dire si le prix comprend le chauffage ?]]', '[[C’est combien ?]]', '[[Le chauffage ?]]', '[[Dis-moi le prix.]]'], why: 'Conditional + indirect question.' },
        { t: 'mc', q: 'In task 3, a good way to gain time is…', o: ['[[Alors, la question est de savoir si…]]', 'Silence for 30 seconds', 'Switching to English', '[[Je ne sais pas.]] and stop'], why: 'Rephrasing the question.' },
        { t: 'mc', q: 'Which pronoun should you use with the examiner?', o: ['[[vous]]', '[[tu]]', '[[on]]', 'It doesn’t matter'], why: 'Formal situation.' },
        { t: 'mc', q: 'In task 1, it’s best to…', o: ['tell a flexible story using several tenses', 'recite a memorised text word for word', 'answer with one word', 'ask the examiner questions'], why: 'Natural, varied, adapted to questions.' },
        { t: 'mc', q: 'A concession in task 3 sounds like…', o: ['[[Certes, certains diront que…, mais…]]', '[[Donc voilà.]]', '[[Je suis d’accord.]]', '[[Au revoir.]]'], why: 'Concede, then counter.' }
      ]
    }
  ]
});
