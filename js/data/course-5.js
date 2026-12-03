/* Stage 5 — B1 · Independent (L’atelier B1: units 1–10) */
window.COURSE = window.COURSE || { stages: [] };

window.COURSE.stages.push({
  n: 5, title: 'Independent', fr: 'Autonome', level: 'B1',
  blurb: 'Express feelings, doubts and necessity with the subjunctive, link causes and consequences, tell stories with the plus-que-parfait, report what people said, read the news (passive, nominalisation), make hypotheses and argue with concession.',
  lessons: [
    {
      id: 'subjonctif-1', title: 'The subjunctive (1): forms and necessity', fr: 'Le subjonctif présent', minutes: 40, book: 'L’atelier B1 · Unit 1',
      goals: ['Form the present subjunctive of regular and irregular verbs', 'Use it after il faut que and expressions of necessity and wish'],
      blocks: [
        { t: 'h', text: 'What is the subjunctive?' },
        { t: 'eli5', html: 'The indicative (the tenses you know) states <b>facts</b>. The subjunctive is a <b>mood</b> for things that are not facts yet: what is necessary, wanted, feared, doubted. It almost always comes after [[que]], and the two subjects are different: [[Il faut <u>que tu</u> viennes.]]' },
        { t: 'compare', en: 'You have to come. / It is necessary that you come.', fr: 'Il faut que tu viennes.', note: 'English barely has a subjunctive left (“I insist that he <i>be</i> on time”). French uses it every day.' },
        { t: 'h', text: 'Regular forms' },
        { t: 'p', html: 'Take the <b>ils</b> form of the present, remove <b>-ent</b>, add <b>-e, -es, -e, -ions, -iez, -ent</b>. Nous and vous look like the imparfait.' },
        { t: 'table', cols: ['', 'parler (ils parlent)', 'finir (ils finissent)', 'prendre (ils prennent)'], kg: [1, 2, 3], rows: [['que je', 'parle', 'finisse', 'prenne'], ['que tu', 'parles', 'finisses', 'prennes'], ['qu’il / elle', 'parle', 'finisse', 'prenne'], ['que nous', 'parlions', 'finissions', 'prenions'], ['que vous', 'parliez', 'finissiez', 'preniez'], ['qu’ils / elles', 'parlent', 'finissent', 'prennent']] },
        { t: 'h', text: 'The irregular ones' },
        { t: 'table', cols: ['', 'être', 'avoir', 'aller', 'faire'], kg: [1, 2, 3, 4], rows: [['que je / j’', 'sois', 'aie', 'aille', 'fasse'], ['que tu', 'sois', 'aies', 'ailles', 'fasses'], ['qu’il', 'soit', 'ait', 'aille', 'fasse'], ['que nous', 'soyons', 'ayons', 'allions', 'fassions'], ['que vous', 'soyez', 'ayez', 'alliez', 'fassiez'], ['qu’ils', 'soient', 'aient', 'aillent', 'fassent']], caption: 'Also irregular: pouvoir → que je puisse; savoir → que je sache; vouloir → que je veuille (nous voulions).' },
        { t: 'widget', name: 'conj', verbs: 'être,avoir,aller,faire,pouvoir,venir', tense: 'subjonctif' },
        { t: 'h', text: 'After necessity and wishes' },
        { t: 'table', cols: ['Trigger', 'Example'], kg: [0, 1], rows: [['il faut que', 'Il faut que vous remplissiez ce formulaire.'], ['il est nécessaire / important que', 'Il est important que tu sois à l’heure.'], ['vouloir que', 'Je veux que tu m’écoutes.'], ['souhaiter / aimer que', 'Je souhaite que vous réussissiez.'], ['demander que / exiger que', 'L’employeur exige que les candidats parlent français.'], ['avant que, pour que, bien que, à condition que', 'Je t’explique pour que tu comprennes.']] },
        { t: 'warn', title: 'Same subject? Use the infinitive', html: 'If both parts have the <b>same subject</b>, use an infinitive, not que + subjunctive: [[Je veux partir.]] (I want to leave) but [[Je veux que tu partes.]] (I want you to leave). Never “je veux que je parte”.' },
        { t: 'h', text: 'Listening well' },
        { t: 'vocab', items: [['écouter attentivement', 'to listen carefully'], ['entendre', 'to hear'], ['un malentendu', 'a misunderstanding'], ['interrompre', 'to interrupt'], ['prendre la parole', 'to speak up, take the floor'], ['reformuler', 'to rephrase'], ['un conseil', 'a piece of advice'], ['donner la parole à quelqu’un', 'to let someone speak']] }
      ],
      quiz: [
        { t: 'mc', q: '[[Il faut que tu ___ (venir).]]', o: ['[[viennes]]', '[[viens]]', '[[viendras]]', '[[venir]]'], why: 'ils viennent → vienn- + es.' },
        { t: 'mc', q: '[[Il faut que nous ___ (être) prêts.]]', o: ['[[soyons]]', '[[sommes]]', '[[soyions]]', '[[étions]]'], why: 'être: que nous soyons.' },
        { t: 'mc', q: '[[Je veux que vous ___ (avoir) confiance.]]', o: ['[[ayez]]', '[[avez]]', '[[ayiez]]', '[[aviez]]'], why: 'avoir: que vous ayez.' },
        { t: 'mc', q: '[[Il est important qu’il ___ (faire) attention.]]', o: ['[[fasse]]', '[[fait]]', '[[faise]]', '[[fera]]'], why: 'faire: qu’il fasse.' },
        { t: 'mc', q: '[[Il faut que j’___ (aller) à la banque.]]', o: ['[[aille]]', '[[alle]]', '[[vais]]', '[[irai]]'], why: 'aller: que j’aille.' },
        { t: 'mc', q: '“I want to leave.” =', o: ['[[Je veux partir.]]', '[[Je veux que je parte.]]', '[[Je veux que je pars.]]', '[[Je veux de partir.]]'], why: 'Same subject: infinitive.' },
        { t: 'mc', q: '“I want you to leave.” =', o: ['[[Je veux que tu partes.]]', '[[Je veux que tu pars.]]', '[[Je veux toi partir.]]', '[[Je veux tu partir.]]'], why: 'Different subjects: que + subjunctive.' },
        { t: 'mc', q: '[[Il faut que vous ___ (finir) avant midi.]]', o: ['[[finissiez]]', '[[finissez]]', '[[finiez]]', '[[finirez]]'], why: 'vous → -iez with the iss- stem.' },
        { t: 'mc', q: '[[Il faut qu’elle ___ (pouvoir) venir.]]', o: ['[[puisse]]', '[[peut]]', '[[peuve]]', '[[pouvait]]'], why: 'pouvoir: que je puisse.' },
        { t: 'type', q: 'Subjunctive: “Il faut que tu (prendre) le métro.” → Il faut que tu …', a: ['prennes le métro', 'prennes', 'Il faut que tu prennes le métro.'], why: 'ils prennent → prenn- + es.' },
        { t: 'order', q: 'Put in order: “It is important that you be on time.”', a: 'Il est important que tu sois à l’heure.' }
      ]
    },
    {
      id: 'subjonctif-2', title: 'The subjunctive (2): feelings, doubt — or the indicative?', fr: 'Subjonctif ou indicatif ?', minutes: 40, book: 'L’atelier B1 · Units 1 & 8',
      goals: ['Use the subjunctive after feelings and doubt', 'Know when to use the indicative instead (penser que, être sûr que)', 'Use ce qui / ce que'],
      blocks: [
        { t: 'h', text: 'Feelings and judgements' },
        { t: 'ex', items: [['Je suis content que tu sois là.', 'I’m happy you’re here.'], ['C’est dommage qu’il ne puisse pas venir.', 'It’s a pity he can’t come.'], ['J’ai peur qu’il soit trop tard.', 'I’m afraid it’s too late.'], ['Je suis surpris que vous connaissiez ce restaurant.', 'I’m surprised you know this restaurant.'], ['Ça m’étonne qu’elle ait démissionné.', 'I’m amazed she resigned.', 'subjonctif passé: lesson 6.2']] },
        { t: 'h', text: 'Certainty vs doubt' },
        { t: 'table', cols: ['Indicative (fact, certainty, belief)', 'Subjunctive (doubt, possibility, denial)'], kg: [0, 1], rows: [['Je pense qu’il viendra.', 'Je ne pense pas qu’il vienne.'], ['Je crois que c’est vrai.', 'Je doute que ce soit vrai.'], ['Je suis sûr qu’il a raison.', 'Je ne suis pas sûr qu’il ait raison.'], ['Il est certain que…', 'Il est possible que… / Il se peut que…'], ['Il est probable que… (indicative!)', 'Il est peu probable que…']] },
        { t: 'eli5', html: 'The subjunctive is the mood of a <b>wobbly</b> fact. [[Je pense que]] = I believe it, it’s solid → indicative. [[Je ne pense pas que]] / [[je doute que]] = it’s wobbly → subjunctive. In questions with inversion, it also wobbles: [[Penses-tu qu’il vienne ?]] (both moods are heard).' },
        { t: 'warn', title: 'espérer que + indicative', html: 'Hope looks like a wish, but French treats it as a likely fact: [[J’espère que tu vas bien.]] [[J’espère qu’il fera beau.]] Never “j’espère que tu ailles bien”.' },
        { t: 'h', text: 'ce qui, ce que: “what” in the middle of a sentence' },
        { t: 'p', html: 'When “what” means “the thing that”, use [[ce qui]] (subject) or [[ce que]] (object). Same rule as qui / que.' },
        { t: 'ex', items: [['Ce qui m’intéresse, c’est le travail en équipe.', 'What interests me is teamwork.'], ['Dis-moi ce que tu veux.', 'Tell me what you want.'], ['Je ne comprends pas ce qui se passe.', 'I don’t understand what’s going on.'], ['Ce que j’aime au Canada, c’est la nature.', 'What I like in Canada is nature.']] },
        { t: 'tip', title: 'For the TCF', html: 'The structure [[Ce qui / Ce que …, c’est …]] (“what … is …”) is excellent in speaking task 3 and writing task 3: it organises your opinion and shows a B1+ structure.' },
        { t: 'dialog', title: 'A complaint call', lines: [['Client', 'Bonjour. J’ai commandé un ordinateur et il est arrivé cassé. Je suis très déçu que ce soit la deuxième fois.', 'Hello. I ordered a computer and it arrived broken. I’m very disappointed that it’s the second time.'], ['Conseillère', 'Je suis désolée que vous ayez eu ce problème. Je ne pense pas que ce soit un défaut du produit, c’est sûrement le transport.', 'I’m sorry you had this problem. I don’t think it’s a product defect; it must be the delivery.'], ['Client', 'Ce que je veux, c’est un remboursement.', 'What I want is a refund.'], ['Conseillère', 'Je comprends. Il faut que vous nous renvoyiez l’appareil, et nous vous rembourserons.', 'I understand. You need to send the device back to us, and we will refund you.'], ['Client', 'J’espère que ça ne prendra pas trop de temps.', 'I hope it won’t take too long.']] }
      ],
      quiz: [
        { t: 'mc', q: '[[Je suis content que tu ___ (venir).]]', o: ['[[viennes]]', '[[viens]]', '[[viendras]]', '[[es venu]]'], why: 'Feeling + que → subjunctive.' },
        { t: 'mc', q: '[[Je pense qu’il ___ (avoir) raison.]]', o: ['[[a]]', '[[ait]]', '[[aie]]', '[[avoir]]'], why: 'penser que (positive) → indicative.' },
        { t: 'mc', q: '[[Je ne pense pas qu’il ___ (avoir) raison.]]', o: ['[[ait]]', '[[a]]', '[[aura]]', '[[avait]]'], why: 'Negative belief → subjunctive.' },
        { t: 'mc', q: '[[Je doute que ce ___ (être) possible.]]', o: ['[[soit]]', '[[est]]', '[[sera]]', '[[serait]]'], why: 'douter que → subjunctive.' },
        { t: 'mc', q: '[[J’espère que tu ___ (aller) bien.]]', o: ['[[vas]]', '[[ailles]]', '[[aller]]', '[[allais]]'], why: 'espérer que → indicative.' },
        { t: 'mc', q: '[[Il est probable qu’il ___ (pleuvoir) demain.]]', o: ['[[pleuvra]]', '[[pleuve]]', '[[pleuvoir]]', '[[ait plu]]'], why: 'probable → indicative (peu probable → subjunctive).' },
        { t: 'mc', q: '___ me plaît, c’est l’ambiance.', o: ['[[Ce qui]]', '[[Ce que]]', '[[Qu’est-ce qui]]', '[[Quoi]]'], why: 'Subject of plaît: ce qui.' },
        { t: 'mc', q: 'Explique-moi ___ tu as fait.', o: ['[[ce que]]', '[[ce qui]]', '[[qu’est-ce que]]', '[[quoi que]]'], why: 'Object (tu as fait …): ce que.' },
        { t: 'mc', q: '[[C’est dommage qu’elle ne ___ (pouvoir) pas venir.]]', o: ['[[puisse]]', '[[peut]]', '[[pourra]]', '[[pouvait]]'], why: 'Judgement → subjunctive.' },
        { t: 'type', q: 'Choose the mood: “Je suis sûr qu’il (venir) demain.” → Je suis sûr qu’il …', a: ['viendra demain', 'viendra', 'va venir demain', 'va venir'], why: 'Certainty → indicative (future).' },
        { t: 'order', q: 'Put in order: “What I like in Canada is nature.”', a: 'Ce que j’aime au Canada, c’est la nature.', fixed: true }
      ]
    },
    {
      id: 'work-b1', title: 'Working life: time expressions, lequel and agreement', fr: 'Le monde du travail', minutes: 40, book: 'L’atelier B1 · Unit 2',
      goals: ['Master il y a, depuis, pendant, en, dans', 'Use lequel as a relative pronoun after prepositions', 'Revise past participle agreement', 'Talk about a career and a job search'],
      blocks: [
        { t: 'h', text: 'Time expressions that confuse everyone' },
        { t: 'table', cols: ['Word', 'Meaning', 'Example'], kg: [0, 2], rows: [['il y a + time', 'ago', 'J’ai commencé il y a deux ans.'], ['depuis + time / date', 'for / since (still true)', 'Je travaille ici depuis 2023.'], ['il y a … que / ça fait … que', 'for (still true), spoken', 'Ça fait deux ans que je travaille ici.'], ['pendant + time', 'for (finished, or planned)', 'J’ai travaillé pendant six mois au Mexique.'], ['en + time', 'in (how long it takes)', 'J’ai écrit mon CV en une heure.'], ['dans + time', 'in (from now)', 'Je commence mon nouvel emploi dans trois semaines.']] },
        { t: 'warn', title: 'en vs dans', html: '[[en deux heures]] = it takes two hours. [[dans deux heures]] = two hours from now. [[Je finis en deux heures]] (my work takes two hours) / [[Je finis dans deux heures]] (I’ll be done at 4 if it’s 2 now).' },
        { t: 'h', text: 'lequel after a preposition' },
        { t: 'p', html: 'After prepositions like [[avec]], [[pour]], [[sur]], [[dans]], [[sans]], use [[lequel / laquelle / lesquels / lesquelles]] for things. For people, [[qui]] is preferred: [[la collègue avec qui je travaille]].' },
        { t: 'ex', items: [['L’entreprise pour laquelle je travaille est canadienne.', 'The company I work for is Canadian.'], ['Le logiciel avec lequel nous travaillons est nouveau.', 'The software we work with is new.'], ['Les raisons pour lesquelles j’ai démissionné sont personnelles.', 'The reasons why I resigned are personal.'], ['Le projet sur lequel elle travaille est secret.', 'The project she’s working on is secret.']] },
        { t: 'p', html: 'English puts the preposition at the end (“the company I work <u>for</u>”). French never does: the preposition must come before lequel.' },
        { t: 'h', text: 'Agreement check' },
        { t: 'p', html: 'Remember the three rules (lesson 4.8). With lequel and que, watch the object placed before avoir: [[Les tâches que j’ai effectuées]], [[Quelle formation avez-vous suivie ?]]' },
        { t: 'h', text: 'A career in Canada' },
        { t: 'vocab', items: [['un parcours professionnel', 'a career path'], ['une offre d’emploi', 'a job offer, job ad'], ['postuler / poser sa candidature', 'to apply'], ['une lettre de motivation', 'a cover letter', 'Québec also: lettre de présentation'], ['un ordre professionnel', 'a professional order (regulates nurses, engineers…)', 'Québec'], ['la reconnaissance des diplômes', 'recognition of qualifications'], ['le salaire', 'the salary, wage'], ['à temps plein / partiel', 'full-time / part-time'], ['embaucher', 'to hire'], ['démissionner', 'to resign'], ['licencier', 'to lay off, dismiss'], ['un stage', 'an internship']] },
        { t: 'dialog', title: 'A job interview', lines: [['Recruteuse', 'Depuis combien de temps travaillez-vous dans ce domaine ?', 'How long have you been working in this field?'], ['Kofi', 'Ça fait huit ans. J’ai commencé il y a huit ans comme technicien.', 'Eight years. I started eight years ago as a technician.'], ['Recruteuse', 'Et pourquoi voulez-vous quitter l’entreprise pour laquelle vous travaillez ?', 'And why do you want to leave the company you work for?'], ['Kofi', 'Je cherche un poste dans lequel je pourrai gérer une équipe.', 'I’m looking for a position in which I can manage a team.'], ['Recruteuse', 'Quand seriez-vous disponible ?', 'When would you be available?'], ['Kofi', 'Dans un mois, après mon préavis.', 'In a month, after my notice period.']] }
      ],
      quiz: [
        { t: 'mc', q: '“I arrived in Canada two years ago.” =', o: ['[[Je suis arrivé au Canada il y a deux ans.]]', '[[Je suis arrivé au Canada depuis deux ans.]]', '[[Je suis arrivé au Canada pendant deux ans.]]', '[[J’arrive au Canada il y a deux ans.]]'], why: 'il y a = ago, with the past.' },
        { t: 'mc', q: '“I have lived here for five years (and still do).” =', o: ['[[J’habite ici depuis cinq ans.]]', '[[J’ai habité ici depuis cinq ans.]]', '[[J’habite ici pendant cinq ans.]]', '[[J’habite ici il y a cinq ans.]]'], why: 'depuis + present.' },
        { t: 'mc', q: '“I’ll start in three weeks.” =', o: ['[[Je commencerai dans trois semaines.]]', '[[Je commencerai en trois semaines.]]', '[[Je commencerai pendant trois semaines.]]', '[[Je commencerai depuis trois semaines.]]'], why: 'dans = from now.' },
        { t: 'mc', q: '“I did the exercise in ten minutes.” =', o: ['[[J’ai fait l’exercice en dix minutes.]]', '[[J’ai fait l’exercice dans dix minutes.]]', '[[J’ai fait l’exercice depuis dix minutes.]]', '[[J’ai fait l’exercice il y a dix minutes.]] (different meaning)'], why: 'en = how long it took.' },
        { t: 'mc', q: 'L’entreprise pour ___ je travaille.', o: ['[[laquelle]]', '[[lequel]]', '[[que]]', '[[qui]] (for a thing)'], why: 'entreprise: feminine singular.' },
        { t: 'mc', q: 'Les outils avec ___ nous travaillons.', o: ['[[lesquels]]', '[[lesquelles]]', '[[lequel]]', '[[que]]'], why: 'outils: masculine plural.' },
        { t: 'mc', q: 'La collègue avec ___ je déjeune.', o: ['[[qui]]', '[[que]]', '[[lequel]]', '[[dont]]'], why: 'For a person after a preposition, qui is preferred.' },
        { t: 'mc', q: '[[Quelle formation avez-vous ___ (suivre) ?]]', o: ['[[suivie]]', '[[suivi]]', '[[suivis]]', '[[suivies]]'], why: 'formation (f) placed before avoir.' },
        { t: 'type', q: 'Type the spoken way to say “I’ve been working here for two years”, starting “Ça fait…”', a: ['Ça fait deux ans que je travaille ici.', 'Ça fait deux ans que je travaille ici', 'ça fait deux ans que je travaille ici'], why: 'Ça fait + time + que + present.' },
        { t: 'order', q: 'Put in order: “The reasons why I resigned are personal.”', a: 'Les raisons pour lesquelles j’ai démissionné sont personnelles.' }
      ]
    },
    {
      id: 'cause-consequence', title: 'Cause, consequence and the gérondif', fr: 'Cause, conséquence, gérondif', minutes: 40, book: 'L’atelier B1 · Unit 3',
      goals: ['Express cause and consequence with a wider range of structures', 'Use the gérondif (en + -ant) for simultaneity, means and condition', 'Talk about lifestyle and well-being'],
      blocks: [
        { t: 'h', text: 'More ways to express cause' },
        { t: 'table', cols: ['Structure', 'Example'], kg: [0, 1], rows: [['étant donné que / vu que', 'Étant donné que le loyer a augmenté, nous déménageons.'], ['en raison de + noun (formal)', 'Le cours est annulé en raison d’une grève.'], ['faute de + noun', 'Faute de temps, je n’ai pas pu finir.'], ['à force de + inf. / noun', 'À force de pratiquer, il parle couramment.'], ['sous prétexte que', 'Il n’est pas venu sous prétexte qu’il était malade.']] },
        { t: 'h', text: 'More ways to express consequence' },
        { t: 'table', cols: ['Structure', 'Example'], kg: [0, 1], rows: [['si / tellement … que', 'Il fait tellement froid que les écoles sont fermées.'], ['tant de / tellement de + noun + que', 'J’ai tant de travail que je ne dors plus.'], ['d’où + noun', 'Les prix ont augmenté, d’où le mécontentement.'], ['ainsi / de sorte que', 'Il a tout préparé, de sorte que la réunion s’est bien passée.'], ['provoquer, entraîner, causer + noun', 'La tempête a provoqué des pannes.']] },
        { t: 'h', text: 'The gérondif: en + present participle' },
        { t: 'p', html: 'Form the present participle from the <b>nous</b> form: remove -ons, add <b>-ant</b>. Put [[en]] in front. Irregular: [[étant]], [[ayant]], [[sachant]].' },
        { t: 'table', cols: ['Use', 'Example', 'English'], kg: [1], rows: [['two actions at the same time (same subject)', 'Je travaille en écoutant de la musique.', 'I work while listening to music.'], ['how (means)', 'J’ai appris le français en regardant des séries.', 'I learned French by watching series.'], ['condition', 'En partant maintenant, tu arriveras à l’heure.', 'If you leave now, you’ll be on time.']] },
        { t: 'warn', title: 'Same subject only', html: 'The gérondif must refer to the subject of the main verb. [[En sortant du métro, j’ai vu un accident.]] (I came out and I saw.) Saying “En sortant du métro, un accident s’est produit” would mean the accident was coming out of the subway!' },
        { t: 'h', text: 'Lifestyle and slowing down' },
        { t: 'vocab', items: [['ralentir', 'to slow down'], ['prendre son temps', 'to take one’s time'], ['le rythme de vie', 'the pace of life'], ['l’épuisement professionnel (m)', 'burnout', 'also: le burn-out'], ['s’organiser', 'to get organised'], ['une priorité', 'a priority'], ['gérer son temps', 'to manage one’s time'], ['la charge mentale', 'mental load']] },
        { t: 'dialog', title: 'Changing your life', lines: [['Journaliste', 'Pourquoi avez-vous quitté la ville ?', 'Why did you leave the city?'], ['Hélène', 'J’étais tellement stressée que je ne dormais plus. À force de travailler soixante heures par semaine, j’ai fait un épuisement professionnel.', 'I was so stressed that I couldn’t sleep any more. From working sixty hours a week, I burned out.'], ['Journaliste', 'Et maintenant ?', 'And now?'], ['Hélène', 'Je travaille à temps partiel en télétravail, d’où plus de temps pour ma famille.', 'I work part-time remotely, hence more time for my family.'], ['Journaliste', 'Vous avez trouvé l’équilibre ?', 'Have you found balance?'], ['Hélène', 'Oui, en apprenant à dire non !', 'Yes, by learning to say no!']] }
      ],
      quiz: [
        { t: 'mc', q: '___ la neige, l’école est fermée. (formal)', o: ['[[En raison de]]', '[[Parce que]]', '[[Car]]', '[[Puisque]]'], why: 'en raison de + noun.' },
        { t: 'mc', q: 'Il est ___ fatigué ___ il dort au bureau.', o: ['[[tellement … que]]', '[[tant de … que]]', '[[si … comme]]', '[[très … donc]]'], why: 'tellement + adjective + que.' },
        { t: 'mc', q: 'J’ai ___ travail ___ je ne sors plus.', o: ['[[tellement de … que]]', '[[tellement … que]]', '[[si … que]]', '[[tant … comme]]'], why: 'With a noun: tellement de / tant de.' },
        { t: 'mc', q: '___ temps, je n’ai pas fini.', o: ['[[Faute de]]', '[[Grâce à]]', '[[À force de]]', '[[D’où]]'], why: 'faute de = for lack of.' },
        { t: 'mc', q: 'Present participle of [[faire]]:', o: ['[[faisant]]', '[[faitant]]', '[[fesant]]', '[[faiant]]'], why: 'nous faisons → fais- + ant.' },
        { t: 'mc', q: 'Present participle of [[savoir]]:', o: ['[[sachant]]', '[[savant]]', '[[saissant]]', '[[sait]]'], why: 'Irregular: sachant.' },
        { t: 'mc', q: '“I learned French by watching films.” =', o: ['[[J’ai appris le français en regardant des films.]]', '[[J’ai appris le français par regarder des films.]]', '[[J’ai appris le français regardant des films.]]', '[[J’ai appris le français en regarder des films.]]'], why: 'en + -ant = by doing.' },
        { t: 'mc', q: 'Which sentence is correct?', o: ['[[En arrivant au bureau, j’ai vu mon patron.]]', '[[En arrivant au bureau, mon patron m’a vu.]] (meaning I arrived)', '[[En arrivant au bureau, le téléphone a sonné.]]', '[[Arrivant en au bureau, j’ai vu mon patron.]]'], why: 'The gérondif refers to the subject of the main verb.' },
        { t: 'type', q: 'Gérondif of [[prendre]] (with en):', a: ['en prenant'], why: 'nous prenons → prenant.' },
        { t: 'order', q: 'Put in order: “It is so cold that the schools are closed.”', a: 'Il fait tellement froid que les écoles sont fermées.' }
      ]
    },
    {
      id: 'dont-pqp', title: 'Dont and the plus-que-parfait', fr: 'Dont et le plus-que-parfait', minutes: 40, book: 'L’atelier B1 · Units 4 & 10',
      goals: ['Use dont for de + noun', 'Form the plus-que-parfait', 'Order past events clearly', 'Talk about recycling and the environment'],
      blocks: [
        { t: 'h', text: 'dont: replacing de + noun' },
        { t: 'p', html: '[[dont]] replaces a noun introduced by <b>de</b>, with verbs like [[parler de]], [[avoir besoin de]], [[se souvenir de]], [[être fier de]], and for possession (“whose”).' },
        { t: 'ex', items: [['C’est le livre dont je t’ai parlé.', 'It’s the book I told you about.', 'parler de'], ['Voici le formulaire dont vous avez besoin.', 'Here’s the form you need.', 'avoir besoin de'], ['C’est un projet dont je suis fière.', 'It’s a project I’m proud of.', 'être fier de'], ['La femme dont le fils est médecin.', 'The woman whose son is a doctor.', 'possession'], ['C’est la ville d’où je viens.', 'It’s the town I come from.', 'a place you come from: d’où, not dont']] },
        { t: 'eli5', html: 'Ask: in the full sentence, is there a <b>de</b>? “Je t’ai parlé <u>du livre</u>” → [[le livre dont je t’ai parlé]]. No de, but a direct object? → que. A place or time? → où. After another preposition? → lequel / qui.' },
        { t: 'table', cols: ['Pronoun', 'Use', 'Example'], kg: [2], rows: [['qui', 'subject', 'la femme qui parle'], ['que', 'direct object', 'la femme que je connais'], ['où', 'place, time', 'la ville où je suis né'], ['dont', 'de + noun', 'la femme dont je parle'], ['lequel / qui', 'after other prepositions', 'la femme avec qui je travaille']] },
        { t: 'h', text: 'The plus-que-parfait: “had done”' },
        { t: 'p', html: '<b>avoir / être in the imparfait</b> + past participle. It describes an action that happened <b>before</b> another past action. Same agreement rules as the passé composé.' },
        { t: 'table', cols: ['', 'finir', 'partir'], kg: [1, 2], rows: [['je / j’', 'avais fini', 'étais parti(e)'], ['tu', 'avais fini', 'étais parti(e)'], ['il / elle', 'avait fini', 'était parti / partie'], ['nous', 'avions fini', 'étions parti(e)s'], ['vous', 'aviez fini', 'étiez parti(e)(s)'], ['ils / elles', 'avaient fini', 'étaient partis / parties']] },
        { t: 'ex', items: [['Quand je suis arrivé, le train était déjà parti.', 'When I arrived, the train had already left.'], ['Elle m’a dit qu’elle avait trouvé un emploi.', 'She told me she had found a job.'], ['Nous avions économisé pendant trois ans avant d’immigrer.', 'We had saved for three years before immigrating.'], ['Si j’avais su…', 'If I had known…', 'see lesson 6.8']] },
        { t: 'widget', name: 'conj', verbs: 'finir,partir,faire,se lever', tense: 'plus_que_parfait' },
        { t: 'h', text: 'Recycling and the environment' },
        { t: 'vocab', items: [['recycler', 'to recycle'], ['les déchets (m)', 'waste'], ['le bac de recyclage', 'the recycling bin', 'Québec'], ['le compost', 'compost'], ['le gaspillage', 'waste (wasting)'], ['jeter', 'to throw away'], ['réutiliser', 'to reuse'], ['réparer', 'to repair'], ['une seconde vie', 'a second life'], ['jetable', 'disposable'], ['l’emballage (m)', 'packaging'], ['réduire', 'to reduce']] },
        { t: 'dialog', title: 'A repair café', lines: [['Bénévole', 'Bonjour ! Qu’est-ce qu’on peut réparer pour vous ?', 'Hello! What can we repair for you?'], ['Visiteur', 'Voici la lampe dont je vous avais parlé au téléphone.', 'Here’s the lamp I had told you about on the phone.'], ['Bénévole', 'Ah oui. Vous l’aviez déjà apportée chez un électricien ?', 'Oh yes. Had you already taken it to an electrician?'], ['Visiteur', 'Oui, mais il m’avait dit qu’il valait mieux en acheter une nouvelle.', 'Yes, but he had told me it was better to buy a new one.'], ['Bénévole', 'Voyons… C’est juste un fil. Les objets dont les gens se débarrassent sont souvent faciles à réparer !', 'Let’s see… It’s just a wire. The things people get rid of are often easy to fix!']] }
      ],
      quiz: [
        { t: 'mc', q: 'C’est le collègue ___ je t’ai parlé.', o: ['[[dont]]', '[[que]]', '[[qui]]', '[[où]]'], why: 'parler de → dont.' },
        { t: 'mc', q: 'Voici les documents ___ vous avez besoin.', o: ['[[dont]]', '[[que]]', '[[lesquels]]', '[[où]]'], why: 'avoir besoin de → dont.' },
        { t: 'mc', q: 'C’est le documentaire ___ j’ai vu hier.', o: ['[[que]]', '[[dont]]', '[[qui]]', '[[où]]'], why: 'voir quelque chose: direct object → que.' },
        { t: 'mc', q: 'La ville ___ je viens est petite.', o: ['[[d’où]]', '[[où]]', '[[que]]', '[[qui]]'], why: 'A place you come from → d’où. (dont is used for family origin: la famille dont il est issu.)' },
        { t: 'mc', q: '“the man whose wife is a nurse” =', o: ['[[l’homme dont la femme est infirmière]]', '[[l’homme qui sa femme est infirmière]]', '[[l’homme que la femme est infirmière]]', '[[l’homme dont sa femme est infirmière]]'], why: 'dont + la (not sa).' },
        { t: 'mc', q: '[[Quand je suis arrivé, le film ___ (commencer) une heure plus tôt.]]', o: ['[[avait commencé]]', '[[a commencé]]', '[[commençait]]', '[[aura commencé]]'], why: 'Earlier past: plus-que-parfait.' },
        { t: 'mc', q: '[[Elle ___ (partir) avant mon arrivée.]] (plus-que-parfait)', o: ['[[était partie]]', '[[avait parti]]', '[[était parti]]', '[[est partie]]'], why: 'être + agreement.' },
        { t: 'mc', q: '[[Il m’a dit qu’il ___ (recevoir) ma lettre.]]', o: ['[[avait reçu]]', '[[a reçu]]', '[[recevra]]', '[[reçoit]]'], why: 'Reported earlier past: plus-que-parfait.' },
        { t: 'type', q: 'Plus-que-parfait: “nous (finir)” → nous …', a: ['avions fini'], why: 'avoir in the imparfait + fini.' },
        { t: 'order', q: 'Put in order: “It’s a project I am proud of.” (fier)', a: 'C’est un projet dont je suis fier.' }
      ]
    },
    {
      id: 'reported-speech', title: 'Reported speech and mise en relief', fr: 'Le discours rapporté', minutes: 40, book: 'L’atelier B1 · Unit 5',
      goals: ['Report statements, questions and orders in the present', 'Change pronouns and time words', 'Emphasise with c’est … qui / c’est … que'],
      blocks: [
        { t: 'h', text: 'Reporting in the present' },
        { t: 'p', html: 'When the reporting verb is in the present ([[il dit que]], [[elle demande si]]), the tenses <b>don’t change</b>. Only pronouns and possessives change.' },
        { t: 'table', cols: ['Direct', 'Reported', 'Link word'], kg: [0, 1], rows: [['« Je suis fatigué. »', 'Il dit qu’il est fatigué.', 'statement → que'], ['« Tu viens ? »', 'Elle demande si je viens.', 'yes/no question → si'], ['« Où est la gare ? »', 'Il demande où est la gare.', 'question word stays'], ['« Qu’est-ce que tu veux ? »', 'Elle demande ce que je veux.', 'qu’est-ce que → ce que'], ['« Qu’est-ce qui se passe ? »', 'Il demande ce qui se passe.', 'qu’est-ce qui → ce qui'], ['« Ferme la porte ! »', 'Il me dit de fermer la porte.', 'order → de + infinitive']] },
        { t: 'vocab', title: 'Reporting verbs', items: [['dire que', 'to say that'], ['demander si', 'to ask whether'], ['répondre que', 'to answer that'], ['expliquer que', 'to explain that'], ['affirmer que', 'to state that'], ['annoncer que', 'to announce that'], ['conseiller de', 'to advise to'], ['proposer de', 'to suggest'], ['promettre de / que', 'to promise to / that'], ['ordonner de', 'to order to']] },
        { t: 'h', text: 'Mise en relief: putting the focus' },
        { t: 'p', html: 'To stress one element, put it between [[c’est … qui]] (subject) or [[c’est … que]] (anything else). It’s extremely common in speech, and useful in the TCF to sound natural.' },
        { t: 'ex', items: [['C’est Marie qui a trouvé la solution.', 'It was Marie who found the solution.'], ['C’est à Montréal que je veux vivre.', 'It’s in Montréal that I want to live.'], ['C’est pour mes enfants que j’immigre.', 'It’s for my children that I’m immigrating.'], ['Ce qui me surprend, c’est la gentillesse des gens.', 'What surprises me is how kind people are.'], ['Moi, ce que je préfère, c’est l’automne.', 'Me, what I prefer is autumn.']] },
        { t: 'tip', title: 'Pronouns after c’est', html: 'Use stressed pronouns: [[C’est moi qui ai raison.]] The verb agrees with the pronoun: [[C’est nous qui sommes en retard.]] [[C’est vous qui avez appelé ?]]' },
        { t: 'h', text: 'Curiosity and science' },
        { t: 'vocab', items: [['la curiosité', 'curiosity'], ['se demander', 'to wonder'], ['une découverte', 'a discovery'], ['une expérience', 'an experiment; an experience'], ['un chercheur / une chercheuse', 'a researcher'], ['une hypothèse', 'a hypothesis'], ['vulgariser', 'to popularise (science)'], ['une conférence', 'a lecture, talk']] },
        { t: 'dialog', title: 'Passing on a message', lines: [['Nora', 'Le directeur a appelé. Il dit qu’il sera en retard et il demande si tu peux commencer la réunion.', 'The director called. He says he’ll be late and asks if you can start the meeting.'], ['Sam', 'D’accord. Il a dit pourquoi ?', 'OK. Did he say why?'], ['Nora', 'Il explique qu’il y a un accident sur l’autoroute. Il te conseille de présenter le budget d’abord.', 'He explains there’s an accident on the highway. He advises you to present the budget first.'], ['Sam', 'C’est moi qui dois présenter ? Je pensais que c’était Julien !', 'I’m the one who has to present? I thought it was Julien!'], ['Nora', 'Non, c’est toi qu’il a choisi.', 'No, you’re the one he chose.']] }
      ],
      quiz: [
        { t: 'mc', q: '« Je suis malade. » → Il dit ___.', o: ['[[qu’il est malade]]', '[[que je suis malade]]', '[[s’il est malade]]', '[[qu’il était malade]] (present reporting)'], why: 'Present reporting verb: tense stays; pronoun changes.' },
        { t: 'mc', q: '« Tu as faim ? » → Elle demande ___.', o: ['[[si j’ai faim]]', '[[que j’ai faim]]', '[[est-ce que j’ai faim]]', '[[si tu as faim]] (to me)'], why: 'Yes/no question → si.' },
        { t: 'mc', q: '« Qu’est-ce que vous faites ? » → Il demande ___.', o: ['[[ce que nous faisons]]', '[[qu’est-ce que nous faisons]]', '[[ce qui nous faisons]]', '[[que nous faisons]]'], why: 'qu’est-ce que → ce que.' },
        { t: 'mc', q: '« Fermez la fenêtre ! » → Il nous dit ___.', o: ['[[de fermer la fenêtre]]', '[[que nous fermons la fenêtre]]', '[[fermer la fenêtre]]', '[[si nous fermons la fenêtre]]'], why: 'Order → de + infinitive.' },
        { t: 'mc', q: '« Qu’est-ce qui ne va pas ? » → Elle demande ___.', o: ['[[ce qui ne va pas]]', '[[ce que ne va pas]]', '[[qu’est-ce qui ne va pas]]', '[[si ne va pas]]'], why: 'qu’est-ce qui → ce qui.' },
        { t: 'mc', q: '“It was Paul who called.” =', o: ['[[C’est Paul qui a appelé.]]', '[[C’est Paul que a appelé.]]', '[[Il est Paul qui a appelé.]]', '[[C’est Paul qu’il a appelé.]] (different meaning)'], why: 'Subject → c’est … qui.' },
        { t: 'mc', q: '“It’s in Québec that I want to work.” =', o: ['[[C’est au Québec que je veux travailler.]]', '[[C’est au Québec qui je veux travailler.]]', '[[C’est le Québec où je veux travailler.]] (different)', '[[Il est au Québec que je veux travailler.]]'], why: 'Not the subject → c’est … que.' },
        { t: 'mc', q: '[[C’est nous qui ___ en retard.]]', o: ['[[sommes]]', '[[sont]]', '[[est]]', '[[êtes]]'], why: 'The verb agrees with nous.' },
        { t: 'type', q: 'Report: « Où habitez-vous ? » → Il me demande où …', a: ['j’habite', 'il me demande où j’habite', 'Il me demande où j’habite.'], why: 'vous → je (I’m the one asked).' },
        { t: 'order', q: 'Put in order: “What surprises me is the kindness of people.”', a: 'Ce qui me surprend, c’est la gentillesse des gens.', fixed: true }
      ]
    },
    {
      id: 'passive-nominal', title: 'Reading the news: the passive and nominalisation', fr: 'La voix passive', minutes: 40, book: 'L’atelier B1 · Unit 6',
      goals: ['Form and recognise the passive in all tenses', 'Avoid the passive with on and se faire', 'Turn verbs into nouns (nominalisation) like headlines do'],
      blocks: [
        { t: 'h', text: 'The passive voice' },
        { t: 'p', html: '<b>être</b> (in the tense you need) + <b>past participle</b>, which agrees with the subject. The doer is introduced by [[par]] (or [[de]] with feelings and states).' },
        { t: 'table', cols: ['Tense', 'Active', 'Passive'], kg: [1, 2], rows: [['présent', 'Le maire inaugure le pont.', 'Le pont est inauguré par le maire.'], ['passé composé', 'La police a arrêté deux suspects.', 'Deux suspects ont été arrêtés par la police.'], ['futur', 'Le gouvernement annoncera les résultats.', 'Les résultats seront annoncés par le gouvernement.'], ['imparfait', 'Tout le monde respectait ce professeur.', 'Ce professeur était respecté de tous.']] },
        { t: 'warn', title: 'The passive of the passé composé', html: 'Three parts: [[a été]] + participle. [[La loi a été votée.]] (The law was passed.) Don’t confuse with [[La loi est votée]] (present passive) or [[La loi a voté]] (nonsense).' },
        { t: 'h', text: 'French often avoids the passive' },
        { t: 'table', cols: ['Passive', 'More natural'], kg: [0, 1], rows: [['L’anglais est parlé ici.', 'On parle anglais ici. / L’anglais se parle ici.'], ['J’ai été volé.', 'On m’a volé. / Je me suis fait voler.'], ['Ce vin est bu frais.', 'Ce vin se boit frais.']], caption: 'Only direct-object verbs can become passive. “I was given a book” must be: On m’a donné un livre.' },
        { t: 'h', text: 'Nominalisation: the style of headlines' },
        { t: 'p', html: 'News headlines and formal texts turn verbs into nouns. Recognising these is essential for TCF reading.' },
        { t: 'table', cols: ['Verb', 'Noun', 'Headline'], kg: [0, 1, 2], rows: [['augmenter', 'l’augmentation (f)', 'Augmentation des loyers à Montréal'], ['fermer', 'la fermeture', 'Fermeture d’une usine en Ontario'], ['arriver', 'l’arrivée (f)', 'Arrivée massive de touristes'], ['annoncer', 'l’annonce (f)', 'Annonce de nouvelles mesures'], ['réduire', 'la réduction', 'Réduction des délais d’immigration'], ['développer', 'le développement', 'Développement du transport en commun'], ['élire', 'l’élection (f)', 'Élection d’une nouvelle mairesse'], ['manifester', 'la manifestation', 'Manifestation devant le Parlement']], caption: 'Common suffixes: -tion, -ment, -ure, -ée, -age, -ance / -ence.' },
        { t: 'h', text: 'News vocabulary' },
        { t: 'vocab', items: [['un gros titre', 'a headline'], ['un article', 'an article'], ['selon', 'according to'], ['un sondage', 'a poll'], ['les élections (f)', 'elections'], ['le gouvernement fédéral / provincial', 'the federal / provincial government'], ['une mesure', 'a measure'], ['une manifestation', 'a demonstration'], ['une hausse / une baisse', 'a rise / a fall'], ['un taux', 'a rate'], ['le chômage', 'unemployment'], ['se dérouler', 'to take place']] },
        { t: 'ex', items: [['Selon un sondage, 60 % des Canadiens sont favorables à la mesure.', 'According to a poll, 60% of Canadians support the measure.'], ['La manifestation s’est déroulée dans le calme.', 'The demonstration took place peacefully.'], ['Une hausse du taux de chômage a été observée en mars.', 'A rise in the unemployment rate was observed in March.']] }
      ],
      quiz: [
        { t: 'mc', q: 'Passive: [[Le comité choisit le projet.]]', o: ['[[Le projet est choisi par le comité.]]', '[[Le projet a choisi le comité.]]', '[[Le projet est choisit par le comité.]]', '[[Le comité est choisi par le projet.]]'], why: 'être + participle; par + doer.' },
        { t: 'mc', q: 'Passive (passé composé): [[On a fermé les écoles.]]', o: ['[[Les écoles ont été fermées.]]', '[[Les écoles sont été fermées.]]', '[[Les écoles ont fermé.]] (different)', '[[Les écoles ont été fermés.]]'], why: 'ont été + fermées (agreement).' },
        { t: 'mc', q: '[[Les résultats ___ demain.]] (annoncer, future passive)', o: ['[[seront annoncés]]', '[[auront annoncé]]', '[[sont annoncé]]', '[[seront annoncé]]'], why: 'seront + participle agreeing with résultats.' },
        { t: 'mc', q: 'More natural French for “French is spoken here”:', o: ['[[On parle français ici.]]', '[[Le français est parlé par ici.]]', '[[Ici est parlé français.]]', '[[Il parle français ici.]]'], why: 'on is the everyday way to avoid the passive.' },
        { t: 'mc', q: '“I was robbed.” — most natural:', o: ['[[On m’a volé.]]', '[[J’ai été volé par quelqu’un.]]', '[[Je suis volé.]]', '[[J’ai volé.]]'], why: 'on, or je me suis fait voler.' },
        { t: 'mc', q: 'Noun from [[augmenter]]:', o: ['[[l’augmentation]]', '[[l’augmentement]]', '[[l’augmentage]]', '[[l’augmentée]]'], why: '-tion.' },
        { t: 'mc', q: 'Noun from [[fermer]]:', o: ['[[la fermeture]]', '[[la fermation]]', '[[le fermement]]', '[[la fermée]]'], why: '-ure.' },
        { t: 'mc', q: 'Headline “Arrivée massive de touristes” means…', o: ['Many tourists arrive', 'Tourists are leaving', 'Massive tourist complaints', 'Tourists arrived massive'], why: 'arrivée = arrival.' },
        { t: 'type', q: 'Passive: “Le directeur a signé le contrat.” → Le contrat …', a: ['a été signé par le directeur', 'a été signé par le directeur.', 'Le contrat a été signé par le directeur.'], why: 'a été + signé.' },
        { t: 'order', q: 'Put in order: “Two suspects were arrested by the police.”', a: 'Deux suspects ont été arrêtés par la police.' }
      ]
    },
    {
      id: 'hypothesis', title: 'Hypotheses: si + imparfait → conditionnel', fr: 'L’hypothèse', minutes: 40, book: 'L’atelier B1 · Unit 7',
      goals: ['Imagine situations with si + imparfait', 'Use the conditional for wishes, advice and unconfirmed news', 'Talk about innovation'],
      blocks: [
        { t: 'h', text: 'Three kinds of si sentence' },
        { t: 'table', cols: ['Type', 'si + …', 'main clause', 'Example'], kg: [3], rows: [['real / likely', 'présent', 'présent / futur / impératif', 'Si j’ai le temps, je viendrai.'], ['imagined (present / future)', 'imparfait', 'conditionnel présent', 'Si j’avais le temps, je viendrais.'], ['unreal past (regret)', 'plus-que-parfait', 'conditionnel passé', 'Si j’avais eu le temps, je serais venu. (Stage 6)']] },
        { t: 'eli5', html: '[[Si j’ai de l’argent]] = maybe I do, it’s possible. [[Si j’avais de l’argent]] = I don’t, I’m just dreaming. The imparfait after si is a “dream switch”; the conditional is the dream itself.' },
        { t: 'warn', title: 'Never the conditional after si', html: 'Say [[Si j’étais riche]], never “si je serais riche”. The conditional goes in the <b>other</b> half of the sentence. (This is the most common mistake French people make too, so it’s marked down in exams.)' },
        { t: 'ex', items: [['Si j’étais ministre, je réduirais les délais.', 'If I were a minister, I would reduce wait times.'], ['Si tu parlais plus, tu ferais des progrès.', 'If you spoke more, you would make progress.'], ['Qu’est-ce que tu ferais si tu gagnais à la loterie ?', 'What would you do if you won the lottery?'], ['On pourrait se voir demain, si tu étais libre.', 'We could meet tomorrow, if you were free.']] },
        { t: 'h', text: 'Other uses of the conditional' },
        { t: 'table', cols: ['Use', 'Example'], kg: [1], rows: [['politeness', 'Je voudrais… / Pourriez-vous… ?'], ['wish', 'J’aimerais vivre au bord de la mer.'], ['advice', 'Tu devrais en parler à ton médecin. / À ta place, je partirais.'], ['suggestion', 'On pourrait aller au cinéma.'], ['unconfirmed information (news)', 'Selon nos sources, le ministre démissionnerait.'], ['future in the past', 'Il m’a dit qu’il viendrait.']] },
        { t: 'tip', title: 'For the TCF', html: 'Speaking task 3 and writing task 3 often ask what <i>should</i> be done. Hypotheses show B1–B2 level: [[Si les villes investissaient dans le transport en commun, il y aurait moins de pollution.]]' },
        { t: 'h', text: 'Innovation' },
        { t: 'vocab', items: [['une innovation', 'an innovation'], ['inventer / une invention', 'to invent / an invention'], ['l’intelligence artificielle (f)', 'artificial intelligence'], ['un appareil', 'a device'], ['une voiture électrique', 'an electric car'], ['une entreprise en démarrage', 'a start-up', 'France: une start-up'], ['améliorer', 'to improve'], ['remplacer', 'to replace'], ['un avantage / un inconvénient', 'an advantage / a drawback'], ['à l’avenir', 'in the future']] },
        { t: 'dialog', title: 'Robots at work?', lines: [['Emma', 'Si l’intelligence artificielle faisait notre travail, qu’est-ce qu’on ferait ?', 'If AI did our work, what would we do?'], ['Raphaël', 'On aurait plus de temps libre, non ?', 'We’d have more free time, wouldn’t we?'], ['Emma', 'Seulement si les salaires restaient les mêmes !', 'Only if salaries stayed the same!'], ['Raphaël', 'C’est vrai. À ta place, je suivrais une formation en programmation.', 'True. If I were you, I’d take a programming course.'], ['Emma', 'J’aimerais bien, mais je n’ai pas le temps.', 'I’d love to, but I don’t have time.']] }
      ],
      quiz: [
        { t: 'mc', q: 'Si j’___ plus d’argent, j’achèterais une maison.', o: ['[[avais]]', '[[aurais]]', '[[ai]]', '[[aurai]]'], why: 'si + imparfait.' },
        { t: 'mc', q: 'Si tu venais, nous ___ contents.', o: ['[[serions]]', '[[serons]]', '[[étions]]', '[[sommes]]'], why: 'Main clause: conditionnel.' },
        { t: 'mc', q: 'Which sentence is correct?', o: ['[[Si j’étais toi, je partirais.]]', '[[Si je serais toi, je partirais.]]', '[[Si j’étais toi, je partirai.]]', '[[Si je suis toi, je partirais.]]'], why: 'si + imparfait → conditionnel.' },
        { t: 'mc', q: 'S’il fait beau demain, nous ___ au lac.', o: ['[[irons]]', '[[irions]]', '[[allions]]', '[[serions allés]]'], why: 'Real condition: si + present → future.' },
        { t: 'mc', q: 'Advice: “You should rest.” =', o: ['[[Tu devrais te reposer.]]', '[[Tu devras te reposer.]]', '[[Si tu te reposes.]]', '[[Tu dois que tu te reposes.]]'], why: 'devoir in the conditional.' },
        { t: 'mc', q: '[[Selon la radio, le ministre démissionnerait.]] means…', o: ['According to the radio, the minister is reportedly resigning (not confirmed).', 'The minister would resign if…', 'The minister resigned.', 'The minister will certainly resign.'], why: 'Journalistic conditional = unconfirmed.' },
        { t: 'mc', q: '[[Il m’a dit qu’il ___ (venir).]] (future in the past)', o: ['[[viendrait]]', '[[viendra]]', '[[venait]]', '[[vienne]]'], why: 'Future seen from the past: conditionnel.' },
        { t: 'mc', q: '“If I were you…” =', o: ['[[À ta place…]] or [[Si j’étais toi…]]', '[[Si je serais toi…]]', '[[Comme toi…]]', '[[Pour toi…]]'], why: 'Both are correct.' },
        { t: 'type', q: 'Conditional: “nous (pouvoir)” → nous …', a: ['pourrions'], why: 'pourr- + ions.' },
        { t: 'order', q: 'Put in order: “If I had more time, I would learn the piano.”', a: 'Si j’avais plus de temps, j’apprendrais le piano.' }
      ]
    },
    {
      id: 'lequel', title: 'Compound relatives: auquel, duquel, à laquelle', fr: 'Les pronoms relatifs composés', minutes: 35, book: 'L’atelier B1 · Unit 7',
      goals: ['Combine à and de with lequel', 'Choose between dont and duquel', 'Write long, precise sentences for formal writing'],
      blocks: [
        { t: 'h', text: 'à + lequel, de + lequel' },
        { t: 'p', html: 'Like à + le = au, the prepositions merge with lequel:' },
        { t: 'table', cols: ['', 'masc. sing.', 'fem. sing.', 'masc. pl.', 'fem. pl.'], kg: [1, 2, 3, 4], rows: [['à +', 'auquel', 'à laquelle', 'auxquels', 'auxquelles'], ['de +', 'duquel', 'de laquelle', 'desquels', 'desquelles']] },
        { t: 'ex', items: [['Le projet auquel je participe est financé par la ville.', 'The project I’m taking part in is funded by the city.', 'participer à'], ['La conférence à laquelle j’ai assisté était passionnante.', 'The lecture I attended was fascinating.', 'assister à'], ['Les problèmes auxquels nous pensons sont sérieux.', 'The problems we’re thinking about are serious.', 'penser à'], ['Le parc près duquel j’habite est magnifique.', 'The park near which I live is magnificent.', 'près de'], ['La rivière au bord de laquelle nous avons mangé.', 'The river on the bank of which we ate.', 'au bord de']] },
        { t: 'h', text: 'dont or duquel?' },
        { t: 'eli5', html: 'If the verb or adjective takes <b>de</b> directly (parler de, avoir besoin de), use [[dont]]. If de is part of a longer preposition (près de, à côté de, au milieu de, à cause de), dont is impossible: use [[duquel / de laquelle]] (or [[de qui]] for people).' },
        { t: 'table', cols: ['dont', 'duquel / de laquelle'], kg: [0, 1], rows: [['le film dont je parle', 'le cinéma à côté duquel je travaille'], ['l’outil dont j’ai besoin', 'l’arbre au pied duquel nous nous sommes assis'], ['la ville dont je rêve', 'la ville au centre de laquelle il y a un lac']] },
        { t: 'h', text: 'People: à qui, de qui' },
        { t: 'p', html: 'For people, [[à qui]] and [[de qui]] (or [[dont]]) are more common: [[La personne à qui j’ai écrit.]] [[L’ami à côté de qui je suis assis.]]' },
        { t: 'tip', title: 'For the TCF', html: 'One or two well-placed compound relatives in writing task 2 or 3 show B2 control: [[Le problème auquel les nouveaux arrivants sont confrontés est le logement.]] Don’t overuse them: clarity first.' },
        { t: 'vocab', items: [['participer à', 'to take part in'], ['assister à', 'to attend'], ['s’intéresser à', 'to be interested in'], ['être confronté à', 'to face, be confronted with'], ['faire face à', 'to face, cope with'], ['tenir à', 'to care about, insist on'], ['près de / loin de', 'near / far from'], ['grâce auquel / à laquelle', 'thanks to which']] }
      ],
      quiz: [
        { t: 'mc', q: 'Le cours ___ je me suis inscrit commence lundi.', o: ['[[auquel]]', '[[duquel]]', '[[dont]]', '[[lequel]]'], why: 's’inscrire à + le cours → auquel.' },
        { t: 'mc', q: 'La réunion ___ j’ai assisté était longue.', o: ['[[à laquelle]]', '[[auquelle]]', '[[de laquelle]]', '[[dont]]'], why: 'assister à + la réunion.' },
        { t: 'mc', q: 'Les défis ___ nous faisons face sont nombreux.', o: ['[[auxquels]]', '[[auxquelles]]', '[[desquels]]', '[[dont]]'], why: 'faire face à + les défis (m pl).' },
        { t: 'mc', q: 'Le magasin près ___ j’habite ferme tard.', o: ['[[duquel]]', '[[dont]]', '[[auquel]]', '[[de lequel]]'], why: 'près de: compound preposition → duquel.' },
        { t: 'mc', q: 'Le livre ___ j’ai besoin est à la bibliothèque.', o: ['[[dont]]', '[[duquel]]', '[[auquel]]', '[[lequel]]'], why: 'avoir besoin de directly → dont.' },
        { t: 'mc', q: 'La personne ___ j’ai parlé hier.', o: ['[[à qui]]', '[[à laquelle]] only', '[[auquel]]', '[[que]]'], why: 'parler à + person: à qui is preferred (à laquelle is also correct).' },
        { t: 'mc', q: 'L’école à côté ___ nous habitons.', o: ['[[de laquelle]]', '[[dont]]', '[[à laquelle]]', '[[duquel]]'], why: 'à côté de + l’école (f) → de laquelle.' },
        { t: 'type', q: 'Merge: à + lesquelles =', a: ['auxquelles'], why: 'aux + quelles.' },
        { t: 'order', q: 'Put in order: “The project I take part in is funded by the city.”', a: 'Le projet auquel je participe est financé par la ville.' }
      ]
    },
    {
      id: 'participe-but', title: 'Present participle and expressing purpose', fr: 'Le participe présent et le but', minutes: 35, book: 'L’atelier B1 · Unit 8',
      goals: ['Use the present participle in writing', 'Distinguish it from the gérondif', 'Express purpose with pour, afin de, pour que, de peur que'],
      blocks: [
        { t: 'h', text: 'The present participle on its own' },
        { t: 'p', html: 'Without [[en]], the present participle (-ant) is used in writing, often instead of a relative clause with qui, or to give a cause. It does not change (no agreement).' },
        { t: 'ex', items: [['Les candidats parlant français sont prioritaires.', 'Candidates who speak French have priority.', '= qui parlent'], ['Ne sachant pas quoi faire, j’ai appelé le service client.', 'Not knowing what to do, I called customer service.', 'cause'], ['Ayant terminé ses études, elle a cherché un emploi.', 'Having finished her studies, she looked for a job.', 'compound form: ayant / étant + participle'], ['Étant arrivés en retard, nous avons manqué le début.', 'Having arrived late, we missed the beginning.']] },
        { t: 'table', cols: ['', 'Form', 'Role', 'Example'], kg: [3], rows: [['gérondif', 'en + -ant', 'how / when, same subject as the verb', 'Il chante en cuisinant.'], ['participe présent', '-ant', 'describes a noun or gives a cause (written)', 'une femme portant un chapeau'], ['adjectif verbal', '-ant / -ent, agrees', 'an adjective', 'une histoire passionnante']] },
        { t: 'h', text: 'Purpose: so that, in order to' },
        { t: 'table', cols: ['Same subject → infinitive', 'Different subject → que + subjunctive'], kg: [0, 1], rows: [['pour + inf.: J’économise pour acheter une maison.', 'pour que: J’économise pour que mes enfants puissent étudier.'], ['afin de + inf. (formal): afin d’obtenir un visa', 'afin que (formal): afin que tout le monde comprenne'], ['de peur de / de crainte de + inf.: Je pars tôt de peur d’être en retard.', 'de peur que / de crainte que: Je prends mon parapluie de peur qu’il (ne) pleuve.']], caption: 'After de peur que, formal French often adds a “ne” that is NOT negative (ne explétif): de peur qu’il ne pleuve = for fear that it will rain. It’s optional; you don’t have to use it.' },
        { t: 'ex', items: [['Je prends des cours afin d’améliorer mon français.', 'I take classes in order to improve my French.'], ['Le professeur parle lentement pour que nous comprenions.', 'The teacher speaks slowly so that we understand.'], ['Je note tout de peur d’oublier.', 'I write everything down for fear of forgetting.'], ['Dans le but de réduire les déchets, la ville installe des bacs de compost.', 'With the aim of reducing waste, the city is installing compost bins.']] },
        { t: 'h', text: 'Adventure and travel' },
        { t: 'vocab', items: [['une aventure', 'an adventure'], ['partir à l’aventure', 'to set off with no fixed plan'], ['un sac à dos', 'a backpack'], ['une randonnée', 'a hike'], ['camper / le camping', 'to camp / camping'], ['un défi', 'a challenge'], ['relever un défi', 'to take up a challenge'], ['prendre des risques', 'to take risks'], ['se perdre', 'to get lost'], ['un séjour', 'a stay']] }
      ],
      quiz: [
        { t: 'mc', q: 'Les étudiants ___ (vouloir) participer doivent s’inscrire.', o: ['[[voulant]]', '[[en voulant]]', '[[voulants]]', '[[veulant]]'], why: 'Present participle = qui veulent; no agreement.' },
        { t: 'mc', q: '___ fatigué, il est rentré tôt. (être)', o: ['[[Étant]]', '[[En étant]]', '[[Être]]', '[[Ayant]]'], why: 'Cause, written style: étant.' },
        { t: 'mc', q: 'Which form agrees like an adjective?', o: ['The adjectif verbal: [[une histoire passionnante]]', 'The gérondif', 'The participe présent', 'None of them'], why: 'Verbal adjectives agree.' },
        { t: 'mc', q: 'Je travaille dur ___ réussir.', o: ['[[pour]]', '[[pour que]]', '[[afin que]]', '[[de peur que]]'], why: 'Same subject: pour + infinitive.' },
        { t: 'mc', q: 'Je t’explique ___ tu comprennes.', o: ['[[pour que]]', '[[pour]]', '[[afin de]]', '[[parce que]]'], why: 'Different subject: pour que + subjunctive.' },
        { t: 'mc', q: '[[Il parle lentement afin que tout le monde le ___ (comprendre).]]', o: ['[[comprenne]]', '[[comprend]]', '[[comprendra]]', '[[comprendre]]'], why: 'afin que + subjunctive.' },
        { t: 'mc', q: '“I leave early for fear of being late.” =', o: ['[[Je pars tôt de peur d’être en retard.]]', '[[Je pars tôt de peur que je sois en retard.]]', '[[Je pars tôt pour être en retard.]]', '[[Je pars tôt afin d’être en retard.]]'], why: 'Same subject: de peur de + infinitive.' },
        { t: 'mc', q: '[[Ayant terminé]] means…', o: ['having finished', 'while finishing', 'to finish', 'finished (adjective)'], why: 'Compound present participle.' },
        { t: 'type', q: 'Formal “in order to” + obtenir: ____ obtenir', a: ['afin d’obtenir'], why: 'afin de → afin d’ before a vowel.' },
        { t: 'order', q: 'Put in order: “The teacher speaks slowly so that we understand.”', a: 'Le professeur parle lentement pour que nous comprenions.' }
      ]
    },
    {
      id: 'opposition', title: 'Opposition and concession · reporting in the past', fr: 'Opposition, concession, concordance', minutes: 45, book: 'L’atelier B1 · Unit 9',
      goals: ['Contrast ideas with mais, pourtant, cependant, alors que, tandis que', 'Concede with bien que, même si, malgré', 'Report speech in the past with the tense shift'],
      blocks: [
        { t: 'h', text: 'Opposition: two contrasting facts' },
        { t: 'table', cols: ['Word', 'Register', 'Example'], kg: [2], rows: [['mais', 'all', 'C’est cher, mais c’est bien situé.'], ['alors que / tandis que', 'neutral', 'Mon frère adore l’hiver, alors que moi, je le déteste.'], ['par contre / en revanche', 'neutral / formal', 'Le salaire est bas ; en revanche, les horaires sont flexibles.'], ['au lieu de + inf.', 'neutral', 'Au lieu de te plaindre, agis !']] },
        { t: 'h', text: 'Concession: in spite of' },
        { t: 'table', cols: ['Word', 'Followed by', 'Example'], kg: [2], rows: [['bien que / quoique', 'subjunctive', 'Bien qu’il soit fatigué, il continue.'], ['même si', 'indicative', 'Même s’il est fatigué, il continue.'], ['malgré', 'noun', 'Malgré la fatigue, il continue.'], ['pourtant / cependant / toutefois', 'new clause', 'Il est fatigué ; pourtant, il continue.'], ['avoir beau + inf.', 'infinitive', 'J’ai beau chercher, je ne trouve pas mes clés.']] },
        { t: 'warn', title: 'bien que vs même si', html: 'They mean nearly the same (although / even if), but [[bien que]] takes the <b>subjunctive</b> and [[même si]] the <b>indicative</b>. [[Bien qu’il pleuve]] / [[Même s’il pleut]]. Mixing them up is a classic B1 error.' },
        { t: 'h', text: 'Reporting in the past: the tense shift' },
        { t: 'p', html: 'When the reporting verb is in the past ([[il a dit que]], [[elle m’a demandé si]]), the tenses move one step back, like in English.' },
        { t: 'table', cols: ['Direct speech', 'Reported (in the past)'], kg: [0, 1], rows: [['présent: « Je suis malade. »', 'imparfait: Il a dit qu’il était malade.'], ['passé composé: « J’ai fini. »', 'plus-que-parfait: Elle a dit qu’elle avait fini.'], ['futur: « Je viendrai. »', 'conditionnel: Il a dit qu’il viendrait.'], ['futur proche: « Je vais partir. »', 'aller (imparfait) + inf.: Il a dit qu’il allait partir.'], ['imparfait / conditionnel', 'no change']] },
        { t: 'table', cols: ['Time word (direct)', 'Reported'], kg: [0, 1], rows: [['aujourd’hui', 'ce jour-là'], ['hier', 'la veille'], ['demain', 'le lendemain'], ['la semaine prochaine', 'la semaine suivante'], ['maintenant', 'à ce moment-là']] },
        { t: 'ex', items: [['« Je partirai demain », m’a dit Lucie. → Lucie m’a dit qu’elle partirait le lendemain.', '“I’ll leave tomorrow,” Lucie told me. → Lucie told me she would leave the next day.'], ['Il m’a demandé si j’avais reçu son courriel.', 'He asked me if I had received his email.']] },
        { t: 'h', text: 'Space and science' },
        { t: 'vocab', items: [['l’espace (m)', 'space'], ['un astronaute', 'an astronaut'], ['une fusée', 'a rocket'], ['une planète', 'a planet'], ['la Terre', 'the Earth'], ['explorer', 'to explore'], ['une mission spatiale', 'a space mission'], ['l’Agence spatiale canadienne', 'the Canadian Space Agency']] }
      ],
      quiz: [
        { t: 'mc', q: '___ il pleuve, nous sortirons.', o: ['[[Bien qu’]]', '[[Même s’]]', '[[Malgré]]', '[[Pourtant]]'], why: 'pleuve is subjunctive → bien que.' },
        { t: 'mc', q: '___ il pleut, nous sortirons.', o: ['[[Même s’]]', '[[Bien qu’]]', '[[Malgré qu’]]', '[[Quoique]]'], why: 'pleut is indicative → même si.' },
        { t: 'mc', q: '___ la pluie, nous sommes sortis.', o: ['[[Malgré]]', '[[Bien que]]', '[[Même si]]', '[[Alors que]]'], why: 'malgré + noun.' },
        { t: 'mc', q: 'J’ai ___ étudier, je ne comprends pas.', o: ['[[beau]]', '[[bien]]', '[[malgré]]', '[[pourtant]]'], why: 'avoir beau + infinitive = no matter how much.' },
        { t: 'mc', q: '« Je suis prêt. » → Il a dit qu’il ___ prêt.', o: ['[[était]]', '[[est]]', '[[serait]]', '[[soit]]'], why: 'présent → imparfait.' },
        { t: 'mc', q: '« J’ai compris. » → Elle a dit qu’elle ___.', o: ['[[avait compris]]', '[[a compris]]', '[[comprenait]]', '[[comprendrait]]'], why: 'passé composé → plus-que-parfait.' },
        { t: 'mc', q: '« Je t’appellerai. » → Il m’a dit qu’il m’___.', o: ['[[appellerait]]', '[[appellera]]', '[[appelait]]', '[[avait appelé]]'], why: 'futur → conditionnel.' },
        { t: 'mc', q: '« demain » in past reported speech becomes…', o: ['[[le lendemain]]', '[[la veille]]', '[[demain]] (always)', '[[ce jour-là]]'], why: 'demain → le lendemain; hier → la veille.' },
        { t: 'mc', q: 'Le salaire est bas ; ___, l’ambiance est excellente.', o: ['[[en revanche]]', '[[bien que]]', '[[malgré]]', '[[même si]]'], why: 'en revanche = on the other hand.' },
        { t: 'type', q: 'Report in the past: « Je viendrai. » → Il a dit qu’il …', a: ['viendrait'], why: 'futur → conditionnel.' },
        { t: 'order', q: 'Put in order: “Although he is tired, he keeps going.”', a: 'Bien qu’il soit fatigué, il continue.' }
      ]
    },
    {
      id: 'b1-review', title: 'Equality and telling a life story: tense review', fr: 'Raconter un parcours', minutes: 45, book: 'L’atelier B1 · Unit 10',
      goals: ['Combine all past tenses in one narrative', 'Use cause, consequence and concession in a story', 'Talk about equality and rights'],
      blocks: [
        { t: 'h', text: 'All the past tenses together' },
        { t: 'table', cols: ['Tense', 'Job in a story', 'Example'], kg: [2], rows: [['imparfait', 'setting, habits, states', 'À l’époque, les femmes ne pouvaient pas voter.'], ['passé composé', 'events, the main plot', 'En 1940, les Québécoises ont obtenu le droit de vote.'], ['plus-que-parfait', 'what had happened before', 'Elles s’étaient battues pendant des années.'], ['passé récent', 'what has just happened', 'Une nouvelle loi vient d’être adoptée.'], ['conditionnel', 'future in the past', 'Elles ne savaient pas que la lutte durerait si longtemps.']] },
        { t: 'h', text: 'A life story' },
        { t: 'p', html: 'Read this short biography and notice why each tense is used.' },
        { t: 'ex', items: [['Quand Leila était petite, elle vivait à Alger avec ses grands-parents.', 'When Leila was little, she lived in Algiers with her grandparents.', 'imparfait: setting'], ['Ses parents avaient émigré en France avant sa naissance.', 'Her parents had emigrated to France before she was born.', 'PQP: before'], ['En 2010, elle a obtenu une bourse et elle est partie étudier à Montréal.', 'In 2010 she got a scholarship and went to study in Montréal.', 'PC: events'], ['Elle ne savait pas encore qu’elle y resterait.', 'She didn’t know yet that she would stay there.', 'conditionnel: future in the past'], ['Bien qu’elle ait eu des difficultés au début, elle a réussi.', 'Although she had difficulties at first, she succeeded.', 'bien que + subjonctif passé'], ['Aujourd’hui, elle dirige un organisme qui aide les nouvelles arrivantes.', 'Today she runs an organisation that helps newly arrived women.', 'présent']] },
        { t: 'h', text: 'Equality and rights' },
        { t: 'vocab', items: [['l’égalité (f)', 'equality'], ['l’égalité des chances', 'equal opportunity'], ['les droits (m)', 'rights'], ['la Charte canadienne des droits et libertés', 'the Canadian Charter of Rights and Freedoms'], ['la discrimination', 'discrimination'], ['l’inclusion (f)', 'inclusion'], ['l’équité salariale (f)', 'pay equity'], ['lutter contre', 'to fight against'], ['un préjugé', 'a prejudice'], ['la diversité', 'diversity'], ['défendre', 'to defend'], ['un combat / une lutte', 'a struggle']] },
        { t: 'tip', title: 'For the TCF', html: 'Speaking task 1 often asks about your background: [[Parlez-moi de votre parcours.]] Prepare a 90-second story using at least imparfait, passé composé and one plus-que-parfait or conditionnel. It’s the easiest way to show B1+ in the first two minutes.' },
        { t: 'dialog', title: 'Talking about your path', lines: [['Examinatrice', 'Parlez-moi un peu de votre parcours.', 'Tell me a little about your background.'], ['Candidat', 'Je suis né au Vietnam. Quand j’étais jeune, je rêvais de voyager. J’ai fait des études d’ingénieur à Hanoï et j’ai travaillé cinq ans dans une entreprise japonaise.', 'I was born in Vietnam. When I was young, I dreamed of travelling. I studied engineering in Hanoi and worked for five years at a Japanese company.'], ['Examinatrice', 'Et pourquoi le Canada ?', 'And why Canada?'], ['Candidat', 'Un collègue qui avait immigré à Québec m’avait dit que la qualité de vie était excellente. Je ne pensais pas que j’apprendrais le français un jour, mais me voilà !', 'A colleague who had immigrated to Québec City had told me the quality of life was excellent. I didn’t think I would learn French one day, but here I am!']] }
      ],
      quiz: [
        { t: 'mc', q: '[[À l’époque, il n’y ___ (avoir) pas d’internet.]]', o: ['[[avait]]', '[[a eu]]', '[[aurait]]', '[[avait eu]]'], why: 'Setting: imparfait.' },
        { t: 'mc', q: '[[En 2015, elle ___ (arriver) au Canada.]]', o: ['[[est arrivée]]', '[[arrivait]]', '[[était arrivée]]', '[[arriverait]]'], why: 'A dated event: passé composé.' },
        { t: 'mc', q: '[[Quand elle est arrivée, son mari ___ déjà ___ un appartement.]] (trouver)', o: ['[[avait … trouvé]]', '[[a … trouvé]]', '[[était … trouvé]]', '[[aurait … trouvé]]'], why: 'Before another past event: plus-que-parfait.' },
        { t: 'mc', q: '[[Il ne savait pas qu’il ___ (devenir) médecin.]]', o: ['[[deviendrait]]', '[[deviendra]]', '[[devenait]]', '[[est devenu]]'], why: 'Future in the past: conditionnel.' },
        { t: 'mc', q: '[[Bien qu’elle ___ (avoir) peu d’argent, elle a ouvert un restaurant.]]', o: ['[[ait]]', '[[avait]]', '[[a]]', '[[aurait]]'], why: 'bien que + subjunctive.' },
        { t: 'mc', q: '[[l’équité salariale]] means…', o: ['pay equity', 'salary increase', 'equal holidays', 'pension'], why: 'Equal pay for work of equal value.' },
        { t: 'mc', q: 'Which sentence uses the tenses correctly?', o: ['[[Il pleuvait quand nous sommes sortis.]]', '[[Il a plu quand nous sortions toujours.]]', '[[Il pleuvait quand nous sortirions.]]', '[[Il pleut quand nous sommes sortis.]]'], why: 'Background (imparfait) + event (PC).' },
        { t: 'type', q: 'Plus-que-parfait: “ils (partir)” → ils …', a: ['étaient partis'], why: 'être (imparfait) + partis.' },
        { t: 'order', q: 'Put in order: “When I was young, I dreamed of travelling.”', a: 'Quand j’étais jeune, je rêvais de voyager.' }
      ]
    }
  ]
});
