/* Graded stories (original texts). paras: [[French sentence, English], …] per paragraph. */
window.READERS = [
  {
    id: 'nouvelle-voisine', level: 'A1', fr: 'La nouvelle voisine', title: 'The new neighbour', about: 'Introducing yourself, être and avoir, numbers.',
    paras: [
      [['Je m’appelle Sofia.', 'My name is Sofia.'], ['J’ai vingt-neuf ans et je suis colombienne.', 'I’m twenty-nine and I’m Colombian.'], ['J’habite à Montréal depuis une semaine.', 'I’ve been living in Montréal for a week.']],
      [['Mon appartement est petit, mais il est très joli.', 'My apartment is small, but it’s very pretty.'], ['Il y a une chambre, une cuisine et un salon.', 'There’s a bedroom, a kitchen and a living room.'], ['Ma voisine s’appelle Madame Gagnon.', 'My neighbour is called Madame Gagnon.'], ['Elle a soixante-dix ans et elle est très gentille.', 'She’s seventy and she’s very kind.']],
      [['Le matin, elle dit : « Bonjour, Sofia ! Ça va ? »', 'In the morning she says: “Good morning, Sofia! How are you?”'], ['Je réponds : « Très bien, merci, et vous ? »', 'I answer: “Very well, thank you, and you?”'], ['Madame Gagnon parle lentement, alors je comprends.', 'Madame Gagnon speaks slowly, so I understand.'], ['Je suis contente : j’ai une amie au Canada !', 'I’m happy: I have a friend in Canada!']]
    ],
    glossary: [['la voisine', 'the neighbour (f)'], ['depuis', 'for, since'], ['gentil / gentille', 'kind'], ['lentement', 'slowly'], ['content / contente', 'happy']],
    quiz: [
      { t: 'mc', q: 'Where is Sofia from?', o: ['Colombia', 'Canada', 'Spain', 'Mexico'] },
      { t: 'mc', q: 'How old is Madame Gagnon?', o: ['70', '29', '60', '17'] },
      { t: 'mc', q: 'Why does Sofia understand Madame Gagnon?', o: ['She speaks slowly', 'She speaks Spanish', 'She writes notes', 'She speaks English'] }
    ]
  },
  {
    id: 'samedi-marche', level: 'A1', fr: 'Samedi au marché', title: 'Saturday at the market', about: 'Food, quantities, prices, du / de la / des.',
    paras: [
      [['Le samedi, Karim va au marché Jean-Talon.', 'On Saturdays, Karim goes to the Jean-Talon market.'], ['Il aime les fruits et les légumes frais.', 'He likes fresh fruit and vegetables.'], ['Aujourd’hui, il fait beau et il y a beaucoup de monde.', 'Today the weather is nice and there are lots of people.']],
      [['Karim achète un kilo de pommes, des tomates et du fromage.', 'Karim buys a kilo of apples, some tomatoes and some cheese.'], ['Le marchand dit : « Ça fait douze dollars cinquante. »', 'The vendor says: “That’s twelve dollars fifty.”'], ['Karim paie avec sa carte.', 'Karim pays with his card.']],
      [['Ensuite, il prend un café et un croissant.', 'Then he has a coffee and a croissant.'], ['Il ne prend pas de sucre.', 'He doesn’t take sugar.'], ['Le soir, il prépare une salade pour ses amis.', 'In the evening, he makes a salad for his friends.']]
    ],
    glossary: [['le marché', 'the market'], ['frais / fraîche', 'fresh'], ['acheter', 'to buy'], ['le marchand', 'the vendor'], ['payer', 'to pay'], ['ensuite', 'then, next']],
    quiz: [
      { t: 'mc', q: 'What does Karim NOT take in his coffee?', o: ['Sugar', 'Milk', 'Cream', 'Honey'] },
      { t: 'mc', q: 'How much does he pay at the stall?', o: ['$12.50', '$2.50', '$20', '$15.20'] },
      { t: 'mc', q: 'What does he make in the evening?', o: ['A salad', 'A cake', 'A soup', 'Pizza'] }
    ]
  },
  {
    id: 'premier-hiver', level: 'A1', fr: 'Le premier hiver', title: 'The first winter', about: 'Weather, clothes, il fait / il neige.',
    paras: [
      [['C’est le mois de janvier à Québec.', 'It’s January in Québec City.'], ['Il fait moins vingt-cinq degrés !', 'It’s minus twenty-five degrees!'], ['Wei vient de Shanghai et c’est son premier hiver au Canada.', 'Wei comes from Shanghai and it’s his first winter in Canada.']],
      [['Le matin, il met un gros manteau, une tuque, des mitaines et des bottes.', 'In the morning he puts on a big coat, a winter hat, mittens and boots.'], ['Dehors, il neige beaucoup.', 'Outside, it’s snowing a lot.'], ['Les enfants jouent dans la neige et ils rient.', 'The children play in the snow and laugh.']],
      [['Wei a froid, mais il trouve la ville magnifique.', 'Wei is cold, but he finds the city magnificent.'], ['Le week-end, il va patiner avec ses collègues.', 'At the weekend, he goes skating with his colleagues.'], ['Il tombe souvent, mais il adore ça !', 'He falls often, but he loves it!']]
    ],
    glossary: [['l’hiver (m)', 'winter'], ['une tuque', 'a winter hat (Canada)'], ['des mitaines (f)', 'mittens (Canada)'], ['dehors', 'outside'], ['patiner', 'to skate'], ['tomber', 'to fall']],
    quiz: [
      { t: 'mc', q: 'What temperature is it?', o: ['−25 °C', '−5 °C', '25 °C', '−52 °C'] },
      { t: 'mc', q: 'What does Wei do at the weekend?', o: ['He goes skating', 'He stays home', 'He goes skiing alone', 'He travels to Shanghai'] },
      { t: 'mc', q: 'How does Wei feel about winter?', o: ['He’s cold but he finds the city magnificent', 'He hates it', 'He doesn’t notice the cold', 'He wants to leave'] }
    ]
  },
  {
    id: 'demenagement', level: 'A2', fr: 'Le jour du déménagement', title: 'Moving day', about: 'Passé composé, être verbs, object pronouns.',
    paras: [
      [['Le premier juillet, au Québec, des milliers de personnes déménagent le même jour.', 'On the first of July in Québec, thousands of people move on the same day.'], ['L’année dernière, Amina et son mari ont déménagé aussi.', 'Last year Amina and her husband moved too.']],
      [['Ils se sont levés à six heures du matin.', 'They got up at six in the morning.'], ['Ils avaient réservé un camion, mais il n’est pas arrivé !', 'They had booked a truck, but it didn’t arrive!'], ['Amina a téléphoné à l’entreprise trois fois.', 'Amina phoned the company three times.'], ['Finalement, un ami les a aidés avec sa camionnette.', 'In the end a friend helped them with his van.']],
      [['Ils ont fait six voyages entre l’ancien et le nouvel appartement.', 'They made six trips between the old and the new apartment.'], ['Il faisait trente degrés et tout le monde avait chaud.', 'It was thirty degrees and everyone was hot.'], ['Le soir, ils étaient épuisés, mais heureux.', 'In the evening they were exhausted, but happy.'], ['Ils ont commandé une pizza et ils l’ont mangée assis par terre, au milieu des boîtes.', 'They ordered a pizza and ate it sitting on the floor, surrounded by boxes.']]
    ],
    glossary: [['déménager', 'to move (house)'], ['un camion / une camionnette', 'a truck / a van'], ['un voyage', 'a trip'], ['épuisé(e)', 'exhausted'], ['par terre', 'on the floor'], ['une boîte', 'a box']],
    quiz: [
      { t: 'mc', q: 'What went wrong?', o: ['The truck didn’t arrive', 'It rained', 'They lost the keys', 'The new apartment wasn’t ready'] },
      { t: 'mc', q: 'Who helped them?', o: ['A friend with a van', 'The landlord', 'Their neighbours', 'Nobody'] },
      { t: 'mc', q: 'How was the weather?', o: ['Hot, about 30 degrees', 'Cold and snowy', 'Rainy', 'Windy'] }
    ]
  },
  {
    id: 'souvenir-ecole', level: 'A2', fr: 'Un souvenir d’école', title: 'A school memory', about: 'Imparfait vs passé composé.',
    paras: [
      [['Quand j’étais petite, j’habitais dans un village au Sénégal.', 'When I was little, I lived in a village in Senegal.'], ['L’école était à trois kilomètres de notre maison.', 'The school was three kilometres from our house.'], ['Tous les matins, je marchais avec mes cousins.', 'Every morning I walked with my cousins.']],
      [['Notre maîtresse s’appelait Madame Ndiaye.', 'Our teacher was called Madame Ndiaye.'], ['Elle était sévère, mais elle racontait des histoires extraordinaires.', 'She was strict, but she told extraordinary stories.']],
      [['Un jour, elle a apporté un vieux livre de géographie.', 'One day she brought an old geography book.'], ['Elle nous a montré une photo du Canada sous la neige.', 'She showed us a photo of Canada under snow.'], ['Je n’avais jamais vu de neige !', 'I had never seen snow!'], ['Ce jour-là, j’ai décidé que je visiterais ce pays un jour.', 'That day I decided I would visit that country one day.'], ['Aujourd’hui, j’habite à Sherbrooke, et la neige ne me surprend plus.', 'Today I live in Sherbrooke, and snow no longer surprises me.']]
    ],
    glossary: [['la maîtresse', 'the (primary school) teacher (f)'], ['sévère', 'strict'], ['raconter', 'to tell (a story)'], ['apporter', 'to bring'], ['montrer', 'to show'], ['surprendre', 'to surprise']],
    quiz: [
      { t: 'mc', q: 'How did the narrator go to school?', o: ['On foot', 'By bus', 'By car', 'By bike'] },
      { t: 'mc', q: 'What did the teacher show them one day?', o: ['A photo of Canada in the snow', 'A map of Senegal', 'A film', 'A letter from Canada'] },
      { t: 'mc', q: 'Why is “j’ai décidé” in the passé composé?', o: ['It’s a single event in the story', 'It’s a habit', 'It’s a description', 'It’s the future'] }
    ]
  },
  {
    id: 'entrevue', level: 'A2', fr: 'L’entrevue d’embauche', title: 'The job interview', about: 'Work vocabulary, questions, lui / leur.',
    paras: [
      [['Lundi dernier, Diego a passé une entrevue pour un poste de technicien.', 'Last Monday, Diego had an interview for a technician job.'], ['Il était nerveux, alors il avait préparé ses réponses la veille.', 'He was nervous, so he had prepared his answers the day before.']],
      [['La directrice lui a demandé de parler de son expérience.', 'The director asked him to talk about his experience.'], ['Il lui a expliqué qu’il avait travaillé huit ans au Chili.', 'He explained to her that he had worked for eight years in Chile.'], ['Ensuite, elle lui a posé une question difficile : « Quel est votre plus grand défaut ? »', 'Then she asked him a difficult question: “What is your biggest weakness?”'], ['Diego a souri et a répondu : « Je suis trop perfectionniste. »', 'Diego smiled and answered: “I’m too much of a perfectionist.”']],
      [['À la fin, il a remercié la directrice et il lui a donné son portfolio.', 'At the end, he thanked the director and gave her his portfolio.'], ['Deux jours plus tard, elle l’a appelé : il avait le poste !', 'Two days later she called him: he had the job!']]
    ],
    glossary: [['une entrevue (d’embauche)', 'a (job) interview (Canada)'], ['nerveux / nerveuse', 'nervous'], ['la veille', 'the day before'], ['un défaut', 'a weakness, a flaw'], ['remercier', 'to thank'], ['un poste', 'a job, a position']],
    quiz: [
      { t: 'mc', q: 'Where did Diego work before?', o: ['In Chile', 'In Spain', 'In Montréal', 'In Mexico'] },
      { t: 'mc', q: 'In “elle lui a demandé”, lui refers to…', o: ['Diego', 'the director', 'the portfolio', 'the job'] },
      { t: 'mc', q: 'What happened two days later?', o: ['He got the job', 'He had a second interview', 'He sent an email', 'He was refused'] }
    ]
  },
  {
    id: 'benevolat', level: 'B1', fr: 'Pourquoi je fais du bénévolat', title: 'Why I volunteer', about: 'Opinions, subjunctive, cause and consequence.',
    paras: [
      [['Depuis deux ans, je fais du bénévolat dans une banque alimentaire à Gatineau.', 'For two years I’ve been volunteering at a food bank in Gatineau.'], ['Au début, j’y allais surtout pour pratiquer mon français, car je ne connaissais personne.', 'At first I went mainly to practise my French, because I didn’t know anyone.']],
      [['Aujourd’hui, mes raisons ont changé.', 'Today my reasons have changed.'], ['Ce qui me motive, c’est le contact avec les familles que nous aidons.', 'What motivates me is the contact with the families we help.'], ['Beaucoup d’entre elles ont un emploi, mais leur salaire ne suffit pas à cause de l’augmentation des loyers.', 'Many of them have a job, but their salary isn’t enough because of rising rents.'], ['Je trouve inacceptable qu’on doive choisir entre payer son loyer et manger.', 'I find it unacceptable that people should have to choose between paying their rent and eating.']],
      [['Grâce au bénévolat, j’ai aussi trouvé du travail.', 'Thanks to volunteering, I also found work.'], ['La coordinatrice m’a présenté à un employeur qui cherchait quelqu’un de bilingue.', 'The coordinator introduced me to an employer who was looking for someone bilingual.'], ['C’est pourquoi je conseille à tous les nouveaux arrivants de s’engager dans leur communauté.', 'That’s why I advise all newcomers to get involved in their community.'], ['On donne un peu de son temps, et on reçoit beaucoup.', 'You give a little of your time, and you receive a lot.']]
    ],
    glossary: [['le bénévolat', 'volunteering'], ['une banque alimentaire', 'a food bank'], ['suffire', 'to be enough'], ['inacceptable', 'unacceptable'], ['s’engager', 'to get involved'], ['un nouvel arrivant / une nouvelle arrivante', 'a newcomer']],
    quiz: [
      { t: 'mc', q: 'Why did the narrator start volunteering?', o: ['To practise French and meet people', 'To find a job immediately', 'Because a friend asked', 'For school credits'] },
      { t: 'mc', q: 'Why is “doive” in the subjunctive?', o: ['It follows a judgement: “je trouve inacceptable que”', 'It’s in the future', 'It follows “car”', 'It’s a question'] },
      { t: 'mc', q: 'What other benefit did volunteering bring?', o: ['A job', 'A free apartment', 'A scholarship', 'A car'] }
    ]
  },
  {
    id: 'teletravail', level: 'B1', fr: 'Le télétravail, une fausse bonne idée ?', title: 'Remote work: a good idea?', about: 'Argument, concession, hypothesis.',
    paras: [
      [['Depuis la pandémie, de nombreux Canadiens travaillent de la maison au moins deux jours par semaine.', 'Since the pandemic, many Canadians have been working from home at least two days a week.'], ['Pour certains, c’est une révolution ; pour d’autres, c’est un piège.', 'For some it’s a revolution; for others it’s a trap.']],
      [['Les partisans du télétravail soulignent qu’il permet de gagner du temps.', 'Supporters of remote work point out that it saves time.'], ['En effet, à Toronto, un employé peut passer plus d’une heure par jour dans les transports.', 'Indeed, in Toronto an employee can spend more than an hour a day commuting.'], ['De plus, les parents organisent plus facilement leur journée.', 'Moreover, parents organise their day more easily.']],
      [['Toutefois, le télétravail a aussi des inconvénients.', 'However, remote work also has drawbacks.'], ['Bien qu’il offre plus de liberté, il peut isoler les employés et brouiller la frontière entre vie privée et vie professionnelle.', 'Although it offers more freedom, it can isolate employees and blur the line between private and professional life.'], ['Si les entreprises ne fixaient pas de règles claires, certains travailleraient le soir et le week-end sans s’en rendre compte.', 'If companies didn’t set clear rules, some people would work evenings and weekends without realising it.']],
      [['La solution est peut-être un modèle hybride, à condition que chacun puisse choisir ce qui lui convient.', 'The solution may be a hybrid model, provided that everyone can choose what suits them.']]
    ],
    glossary: [['un piège', 'a trap'], ['souligner', 'to point out, stress'], ['un inconvénient', 'a drawback'], ['brouiller', 'to blur'], ['se rendre compte', 'to realise'], ['convenir à', 'to suit']],
    quiz: [
      { t: 'mc', q: 'Which argument is FOR remote work?', o: ['It saves commuting time', 'It isolates employees', 'It blurs work and private life', 'It has no rules'] },
      { t: 'mc', q: '“Bien qu’il offre plus de liberté” expresses…', o: ['a concession', 'a cause', 'a purpose', 'a time'] },
      { t: 'mc', q: 'What solution does the text suggest?', o: ['A hybrid model, if people can choose', 'Banning remote work', 'Full remote work for all', 'Working only at weekends'] }
    ]
  },
  {
    id: 'lettre-proprietaire', level: 'B1', fr: 'Lettre au propriétaire', title: 'A letter to the landlord', about: 'Formal letter, complaint, conditional and subjunctive.',
    paras: [
      [['Monsieur Lavoie,', 'Mr Lavoie,'], ['Je vous écris au sujet du chauffage de mon appartement, situé au 4520, rue Saint-Denis.', 'I am writing to you about the heating in my apartment, located at 4520 Saint-Denis Street.']],
      [['Depuis le 3 décembre, la température dans le logement ne dépasse pas seize degrés.', 'Since 3 December, the temperature in the apartment has not gone above sixteen degrees.'], ['Je vous ai déjà téléphoné deux fois, et vous m’aviez promis qu’un technicien passerait la semaine dernière.', 'I have already phoned you twice, and you had promised me that a technician would come last week.'], ['Malheureusement, personne n’est venu.', 'Unfortunately, nobody came.']],
      [['Mes enfants sont jeunes et il est essentiel que le problème soit réglé rapidement.', 'My children are young and it is essential that the problem be solved quickly.'], ['Je vous serais reconnaissante de faire intervenir un technicien d’ici vendredi.', 'I would be grateful if you could send a technician by Friday.'], ['Sans réponse de votre part, je me verrais obligée de contacter le Tribunal administratif du logement.', 'Without a reply from you, I would be obliged to contact the Administrative Housing Tribunal.']],
      [['Je vous prie d’agréer, Monsieur, mes salutations distinguées.', 'Yours sincerely,'], ['Nadia Benali', 'Nadia Benali']]
    ],
    glossary: [['au sujet de', 'about, regarding'], ['dépasser', 'to exceed'], ['régler un problème', 'to solve a problem'], ['reconnaissant(e)', 'grateful'], ['d’ici vendredi', 'by Friday'], ['le Tribunal administratif du logement', 'Québec’s housing tribunal']],
    quiz: [
      { t: 'mc', q: 'What is the problem?', o: ['The heating doesn’t work well', 'The rent is too high', 'There’s a water leak', 'The neighbours are noisy'] },
      { t: 'mc', q: '“Je vous serais reconnaissante” is…', o: ['a polite conditional request', 'a threat', 'a past event', 'a question'] },
      { t: 'mc', q: 'Why is “soit réglé” in the subjunctive?', o: ['It follows “il est essentiel que”', 'It’s a past event', 'It follows “depuis”', 'It’s a passive in the future'] }
    ]
  },
  {
    id: 'francais-amerique', level: 'B2', fr: 'Le français en Amérique du Nord', title: 'French in North America', about: 'History, passive, relative pronouns, nominalisation.',
    paras: [
      [['Le français est parlé en Amérique du Nord depuis le début du XVIIe siècle, lorsque Samuel de Champlain fonda Québec en 1608.', 'French has been spoken in North America since the early 17th century, when Samuel de Champlain founded Québec in 1608.'], ['Après la Conquête britannique de 1760, la langue aurait pu disparaître ; elle s’est pourtant maintenue grâce à l’Église, aux familles nombreuses et à la vie rurale.', 'After the British Conquest of 1760, the language could have disappeared; yet it survived thanks to the Church, large families and rural life.']],
      [['Au XXe siècle, l’industrialisation et l’attrait de l’anglais ont menacé la vitalité du français, surtout à Montréal.', 'In the 20th century, industrialisation and the pull of English threatened the vitality of French, especially in Montréal.'], ['C’est dans ce contexte que fut adoptée, en 1977, la Charte de la langue française, qui fait du français la langue officielle du Québec.', 'It was in this context that the Charter of the French Language, which makes French the official language of Québec, was adopted in 1977.']],
      [['Aujourd’hui, le français est également présent en Acadie, en Ontario et au Manitoba, où vivent des communautés dont l’histoire est souvent méconnue.', 'Today French is also present in Acadia, in Ontario and in Manitoba, where communities live whose history is often little known.'], ['Le Nouveau-Brunswick est d’ailleurs la seule province officiellement bilingue.', 'New Brunswick is, moreover, the only officially bilingual province.'], ['Pour les nouveaux arrivants, apprendre le français, c’est donc aussi entrer dans une histoire de résistance et d’attachement à une langue.', 'For newcomers, learning French is therefore also entering a history of resistance and attachment to a language.']]
    ],
    glossary: [['fonder', 'to found'], ['la Conquête', 'the (British) Conquest, 1760'], ['se maintenir', 'to survive, endure'], ['l’attrait (m)', 'the appeal, pull'], ['méconnu(e)', 'little known'], ['l’attachement (m)', 'attachment']],
    quiz: [
      { t: 'mc', q: 'Which tense is “fonda” (Champlain fonda Québec)?', o: ['Passé simple', 'Passé composé', 'Imparfait', 'Futur'] },
      { t: 'mc', q: 'What happened in 1977?', o: ['The Charter of the French Language was adopted', 'Québec was founded', 'The British Conquest', 'New Brunswick became bilingual'] },
      { t: 'mc', q: 'Which province is officially bilingual?', o: ['New Brunswick', 'Québec', 'Ontario', 'Manitoba'] },
      { t: 'mc', q: '“aurait pu disparaître” means…', o: ['could have disappeared', 'will disappear', 'disappeared', 'is disappearing'] }
    ]
  },
  {
    id: 'ia-emploi', level: 'B2', fr: 'L’intelligence artificielle va-t-elle voler nos emplois ?', title: 'Will AI steal our jobs?', about: 'Opinion article: hypothesis, concession, connectors.',
    paras: [
      [['La question revient sans cesse dans les médias : l’intelligence artificielle va-t-elle remplacer les travailleurs ?', 'The question keeps coming up in the media: will artificial intelligence replace workers?'], ['Certes, certaines tâches répétitives sont déjà automatisées, qu’il s’agisse de la traduction de documents simples ou du traitement de factures.', 'Admittedly, some repetitive tasks are already automated, whether it be translating simple documents or processing invoices.']],
      [['Toutefois, l’histoire montre que chaque révolution technologique a détruit des emplois tout en en créant de nouveaux.', 'However, history shows that each technological revolution has destroyed jobs while creating new ones.'], ['Personne n’aurait imaginé, il y a vingt ans, qu’on embaucherait des gestionnaires de communautés en ligne.', 'Nobody would have imagined, twenty years ago, that companies would hire online community managers.']],
      [['Le véritable enjeu n’est donc pas la disparition du travail, mais sa transformation.', 'The real issue is therefore not the disappearance of work, but its transformation.'], ['Si les gouvernements investissaient davantage dans la formation continue, les travailleurs pourraient s’adapter plus facilement.', 'If governments invested more in continuing education, workers could adapt more easily.'], ['Encore faut-il que les entreprises jouent le jeu et libèrent du temps pour apprendre.', 'Still, companies need to play along and free up time for learning.']]
    ],
    glossary: [['sans cesse', 'constantly'], ['qu’il s’agisse de', 'whether it be'], ['tout en + participe', 'while (doing)'], ['un enjeu', 'an issue, a stake'], ['la formation continue', 'continuing education'], ['encore faut-il que', 'it is still necessary that, still…']],
    quiz: [
      { t: 'mc', q: 'What is the author’s main idea?', o: ['Work will be transformed rather than disappear', 'AI will destroy all jobs', 'AI is useless', 'Governments should ban AI'] },
      { t: 'mc', q: '“Certes… Toutefois…” shows…', o: ['a concession followed by an objection', 'two causes', 'a chronology', 'two examples'] },
      { t: 'mc', q: 'Which sentence contains a hypothesis (si + imparfait)?', o: ['“Si les gouvernements investissaient…”', '“La question revient sans cesse…”', '“Personne n’aurait imaginé…”', '“Le véritable enjeu…”'] }
    ]
  },
  {
    id: 'ville-ou-campagne', level: 'B2', fr: 'S’installer en région', title: 'Settling outside the big cities', about: 'Comparison, nuanced opinion, linking words.',
    paras: [
      [['La plupart des immigrants qui arrivent au Québec s’installent à Montréal.', 'Most immigrants arriving in Québec settle in Montréal.'], ['Pourtant, de plus en plus de régions cherchent à attirer de nouveaux habitants, notamment pour faire face à la pénurie de main-d’œuvre.', 'Yet more and more regions are trying to attract new residents, notably to cope with the labour shortage.']],
      [['Vivre en région présente des avantages indéniables : les logements y sont nettement moins chers, la nature est à deux pas et l’accueil est souvent chaleureux.', 'Living in the regions has undeniable advantages: housing there is clearly cheaper, nature is nearby and the welcome is often warm.'], ['Plus la ville est petite, plus il est facile de nouer des liens avec ses voisins.', 'The smaller the town, the easier it is to make connections with your neighbours.']],
      [['En revanche, l’offre de services y est plus limitée : les transports en commun sont rares et il faut souvent une voiture.', 'On the other hand, services there are more limited: public transport is rare and you often need a car.'], ['Par ailleurs, ceux qui parlent peu français peuvent s’y sentir isolés, puisque l’anglais y est beaucoup moins répandu qu’à Montréal.', 'Moreover, those who speak little French can feel isolated there, since English is much less widespread than in Montréal.']],
      [['Tout bien considéré, s’installer en région peut être un excellent choix, à condition de bien se renseigner avant de partir et d’avoir un niveau de français solide.', 'All things considered, settling in the regions can be an excellent choice, provided you get well informed before leaving and have a solid level of French.']]
    ],
    glossary: [['en région', 'outside the big cities (Québec)'], ['la pénurie de main-d’œuvre', 'the labour shortage'], ['indéniable', 'undeniable'], ['à deux pas', 'very close'], ['nouer des liens', 'to make connections'], ['répandu(e)', 'widespread']],
    quiz: [
      { t: 'mc', q: 'Why do regions want new residents?', o: ['To cope with the labour shortage', 'To build new cities', 'To replace French with English', 'To raise rents'] },
      { t: 'mc', q: '“Plus la ville est petite, plus il est facile…” means…', o: ['The smaller the town, the easier…', 'The town is smaller and easier…', 'More towns are small…', 'The town is as small as it is easy…'] },
      { t: 'mc', q: 'What condition does the author set?', o: ['Get informed and have solid French', 'Buy a house first', 'Speak English', 'Live in Montréal first'] }
    ]
  }
];
