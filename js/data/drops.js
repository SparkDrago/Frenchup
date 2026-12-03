/* Word drops (picture vocabulary). Nouns always come with their article, so you learn the gender.
   extra: [French, English, picture] — picture: emoji, "c:#hex" colour swatch, or "n:7" numeral.
   topics: themed decks; words are keys of extra. */
(function () {
  const W = [
    // food & drink
    ['le pain', 'bread', '🍞'], ['l’eau', 'water', '💧'], ['le café', 'coffee', '☕'], ['le thé', 'tea', '🍵'], ['le lait', 'milk', '🥛'], ['le fromage', 'cheese', '🧀'],
    ['l’œuf', 'egg', '🥚'], ['le riz', 'rice', '🍚'], ['le sel', 'salt', '🧂'], ['le beurre', 'butter', '🧈'], ['la viande', 'meat', '🥩'], ['le poulet', 'chicken', '🍗'],
    ['le poisson', 'fish', '🐟'], ['la soupe', 'soup', '🍲'], ['le gâteau', 'cake', '🎂'], ['le sucre', 'sugar', '🍬'], ['le miel', 'honey', '🍯'], ['le vin', 'wine', '🍷'],
    ['la bière', 'beer', '🍺'], ['le jus', 'juice', '🧃'], ['les pâtes', 'pasta', '🍝'], ['la pizza', 'pizza', '🍕'], ['le sirop d’érable', 'maple syrup', '🍁'], ['la poutine', 'poutine', '🍟'],
    // fruit & vegetables
    ['la pomme', 'apple', '🍎'], ['la poire', 'pear', '🍐'], ['la banane', 'banana', '🍌'], ['l’orange', 'orange', '🍊'], ['le citron', 'lemon', '🍋'], ['la fraise', 'strawberry', '🍓'],
    ['le raisin', 'grapes', '🍇'], ['la cerise', 'cherry', '🍒'], ['la pêche', 'peach', '🍑'], ['le melon', 'melon', '🍈'], ['la tomate', 'tomato', '🍅'], ['la carotte', 'carrot', '🥕'],
    ['la pomme de terre', 'potato', '🥔'], ['l’oignon', 'onion', '🧅'], ['l’ail', 'garlic', '🧄'], ['le concombre', 'cucumber', '🥒'], ['le maïs', 'corn', '🌽'], ['le champignon', 'mushroom', '🍄'],
    // animals
    ['le chien', 'dog', 'anim:6789'], ['le chat', 'cat', 'anim:6790'], ['l’oiseau', 'bird', 'anim:6795'], ['le cheval', 'horse', 'anim:6801'], ['la vache', 'cow', 'anim:6791'], ['le cochon', 'pig', 'anim:6803'],
    ['le mouton', 'sheep', 'anim:6805'], ['la poule', 'hen', 'anim:6792'], ['le lapin', 'rabbit', '🐇'], ['la souris', 'mouse', 'anim:6813'], ['l’ours', 'bear', 'anim:6797'], ['le loup', 'wolf', 'anim:6808'],
    ['le renard', 'fox', '🦊'], ['l’orignal', 'moose', '🫎'], ['le castor', 'beaver', '🦫'], ['le canard', 'duck', 'anim:6798'], ['le papillon', 'butterfly', '🦋'], ['l’abeille', 'bee', 'anim:6799'],
    // family & people
    ['la mère', 'mother', '👩'], ['le père', 'father', '👨'], ['le frère', 'brother', '👦'], ['la sœur', 'sister', '👧'], ['le bébé', 'baby', '👶'], ['la grand-mère', 'grandmother', '👵'],
    ['le grand-père', 'grandfather', '👴'], ['la famille', 'family', '👪'], ['l’ami', 'friend (m)', '🧑‍🤝‍🧑'], ['l’homme', 'man', '🧔'], ['la femme', 'woman', '👩‍🦰'], ['l’enfant', 'child', '🧒'],
    // body
    ['la tête', 'head', '🗣️'], ['l’œil', 'eye', '👁️'], ['l’oreille', 'ear', '👂'], ['le nez', 'nose', '👃'], ['la bouche', 'mouth', '👄'], ['la dent', 'tooth', '🦷'],
    ['la main', 'hand', '✋'], ['le bras', 'arm', '💪'], ['la jambe', 'leg', '🦵'], ['le pied', 'foot', '🦶'], ['le cœur', 'heart', '❤️'], ['les cheveux', 'hair', '💇'],
    // jobs
    ['le médecin', 'doctor', '🧑‍⚕️'], ['l’infirmière', 'nurse (f)', '👩‍⚕️'], ['le cuisinier', 'cook (m)', '🧑‍🍳'], ['le policier', 'police officer (m)', '👮'], ['le pompier', 'firefighter', '🧑‍🚒'], ['l’enseignante', 'teacher (f)', '👩‍🏫'],
    ['l’ingénieur', 'engineer (m)', '👷'], ['le fermier', 'farmer (m)', '🧑‍🌾'], ['le chauffeur', 'driver', '🚕'], ['le mécanicien', 'mechanic (m)', '🧑‍🔧'], ['l’étudiant', 'student (m)', '🧑‍🎓'], ['l’avocate', 'lawyer (f)', '👩‍⚖️'],
    // home
    ['la maison', 'house', '🏠'], ['l’appartement', 'apartment', '🏢'], ['la porte', 'door', '🚪'], ['la fenêtre', 'window', '🪟'], ['le lit', 'bed', '🛏️'], ['la chaise', 'chair', '🪑'],
    ['la table', 'table', '🍽️'], ['le canapé', 'sofa', '🛋️'], ['la cuisine', 'kitchen', '🍳'], ['la salle de bains', 'bathroom', '🛁'], ['la clé', 'key', '🔑'], ['la lampe', 'lamp', '💡'],
    ['le miroir', 'mirror', '🪞'], ['la douche', 'shower', '🚿'], ['le réfrigérateur', 'fridge', '🧊'], ['les toilettes', 'toilet', '🚽'],
    // town
    ['la ville', 'town, city', '🏙️'], ['la rue', 'street', '🛣️'], ['la banque', 'bank', '🏦'], ['l’hôpital', 'hospital', '🏥'], ['l’école', 'school', '🏫'], ['la poste', 'post office', '🏤'],
    ['l’église', 'church', '⛪'], ['le magasin', 'shop', '🏬'], ['la pharmacie', 'pharmacy', '💊'], ['le restaurant', 'restaurant', '🍴'], ['le parc', 'park', '🌳'], ['le pont', 'bridge', '🌉'],
    ['le musée', 'museum', '🏛️'], ['le cinéma', 'cinema', '🎬'], ['l’usine', 'factory', '🏭'], ['le stade', 'stadium', '🏟️'],
    // transport & travel
    ['la voiture', 'car', '🚗'], ['l’autobus', 'bus', '🚌'], ['le train', 'train', '🚆'], ['le métro', 'subway', '🚇'], ['l’avion', 'plane', '✈️'], ['le vélo', 'bike', 'anim:196'],
    ['le bateau', 'boat', '⛵'], ['le taxi', 'taxi', '🚕'], ['le camion', 'truck', '🚚'], ['la valise', 'suitcase', 'anim:96'], ['le billet', 'ticket', '🎫'], ['le passeport', 'passport', '🛂'],
    ['la carte', 'map; card', '🗺️'], ['l’hôtel', 'hotel', '🏨'], ['la gare', 'train station', '🚉'], ['l’aéroport', 'airport', '🛫'],
    // nature & weather
    ['le soleil', 'sun', '☀️'], ['la lune', 'moon', '🌙'], ['l’étoile', 'star', '⭐'], ['la pluie', 'rain', '🌧️'], ['la neige', 'snow', '❄️'], ['le vent', 'wind', '💨'],
    ['le nuage', 'cloud', '☁️'], ['l’orage', 'storm', '⛈️'], ['l’arbre', 'tree', '🌲'], ['la fleur', 'flower', '🌸'], ['la montagne', 'mountain', '⛰️'], ['la mer', 'sea', '🌊'],
    ['le lac', 'lake', '🏞️'], ['la rivière', 'river', '🏞️'], ['la forêt', 'forest', '🌲'], ['la plage', 'beach', '🏖️'], ['l’île', 'island', '🏝️'], ['la feuille', 'leaf; sheet', '🍁'],
    // clothes
    ['la chemise', 'shirt', '👔'], ['le t-shirt', 'T-shirt', '👕'], ['le pantalon', 'trousers', '👖'], ['la robe', 'dress', '👗'], ['la jupe', 'skirt', '👗'], ['le manteau', 'coat', '🧥'],
    ['la tuque', 'winter hat (Canada)', '🧶'], ['les mitaines', 'mittens (Canada)', '🧤'], ['le foulard', 'scarf', '🧣'], ['les bottes', 'boots', '🥾'], ['les chaussettes', 'socks', '🧦'], ['le chapeau', 'hat', '👒'],
    ['les lunettes', 'glasses', '👓'], ['le sac', 'bag', '👜'], ['la montre', 'watch', '⌚'], ['la casquette', 'cap', '🧢'],
    // things & tech
    ['le téléphone', 'phone', '📱'], ['l’ordinateur', 'computer', '💻'], ['le livre', 'book', '📕'], ['le stylo', 'pen', '🖊️'], ['le crayon', 'pencil', '✏️'], ['le cahier', 'notebook', '📓'],
    ['la lettre', 'letter', '✉️'], ['l’argent', 'money', '💵'], ['l’appareil photo', 'camera', '📷'], ['la télévision', 'television', '📺'], ['le parapluie', 'umbrella', '☂️'], ['les ciseaux', 'scissors', '✂️'],
    ['le journal', 'newspaper', '📰'], ['le calendrier', 'calendar', '📅'], ['la batterie', 'battery', '🔋'], ['le cadeau', 'present', '🎁'],
    // sport & leisure
    ['le hockey', 'hockey', '🏒'], ['le soccer', 'soccer', '⚽'], ['le basket-ball', 'basketball', '🏀'], ['le tennis', 'tennis', '🎾'], ['le ski', 'skiing', '⛷️'], ['la natation', 'swimming', '🏊'],
    ['la musique', 'music', '🎵'], ['la guitare', 'guitar', '🎸'], ['le piano', 'piano', '🎹'], ['la danse', 'dancing', '💃'], ['le jeu', 'game', '🎲'], ['le patin', 'skate', '⛸️'],
    // colours
    ['rouge', 'red', 'c:#d52b1e'], ['bleu', 'blue', 'c:#1d4ed8'], ['vert', 'green', 'c:#16a34a'], ['jaune', 'yellow', 'c:#facc15'], ['noir', 'black', 'c:#111111'], ['blanc', 'white', 'c:#ffffff'],
    ['gris', 'grey', 'c:#8b8f98'], ['orange', 'orange', 'c:#f97316'], ['rose', 'pink', 'c:#f472b6'], ['violet', 'purple', 'c:#7c3aed'], ['marron', 'brown', 'c:#7c4a1e'], ['beige', 'beige', 'c:#e8d8b5'],
    // numbers
    ['un', 'one', 'n:1'], ['deux', 'two', 'n:2'], ['trois', 'three', 'n:3'], ['quatre', 'four', 'n:4'], ['cinq', 'five', 'n:5'], ['six', 'six', 'n:6'], ['sept', 'seven', 'n:7'], ['huit', 'eight', 'n:8'],
    ['neuf', 'nine', 'n:9'], ['dix', 'ten', 'n:10'], ['onze', 'eleven', 'n:11'], ['douze', 'twelve', 'n:12'], ['quinze', 'fifteen', 'n:15'], ['vingt', 'twenty', 'n:20'], ['trente', 'thirty', 'n:30'], ['cinquante', 'fifty', 'n:50'],
    ['soixante-dix', 'seventy', 'n:70'], ['quatre-vingts', 'eighty', 'n:80'], ['quatre-vingt-dix', 'ninety', 'n:90'], ['cent', 'one hundred', 'n:100'], ['mille', 'one thousand', 'n:1000'],
    // time
    ['lundi', 'Monday', '📅'], ['mardi', 'Tuesday', '📅'], ['mercredi', 'Wednesday', '📅'], ['jeudi', 'Thursday', '📅'], ['vendredi', 'Friday', '📅'], ['samedi', 'Saturday', '🎉'], ['dimanche', 'Sunday', '😴'],
    ['le matin', 'morning', '🌅'], ['l’après-midi', 'afternoon', '🌤️'], ['le soir', 'evening', '🌆'], ['la nuit', 'night', '🌃'], ['l’heure', 'hour; time', '🕐'], ['la semaine', 'week', '🗓️'], ['le mois', 'month', '🗓️'],
    ['l’hiver', 'winter', '☃️'], ['le printemps', 'spring', '🌷'], ['l’été', 'summer', '🌞'], ['l’automne', 'autumn', '🍂'],
    // actions
    ['manger', 'to eat', 'anim:136'], ['boire', 'to drink', 'anim:36'], ['dormir', 'to sleep', '😴'], ['courir', 'to run', 'anim:438'], ['marcher', 'to walk', '🚶'], ['nager', 'to swim', '🏊'],
    ['lire', 'to read', '📖'], ['écrire', 'to write', '✍️'], ['parler', 'to speak', 'anim:616'], ['écouter', 'to listen', 'anim:378'], ['regarder', 'to watch', 'anim:653'], ['chanter', 'to sing', '🎤'],
    ['cuisiner', 'to cook', 'anim:138'], ['travailler', 'to work', '💼'], ['acheter', 'to buy', 'anim:218'], ['payer', 'to pay', '💳'], ['ouvrir', 'to open', '📂'], ['fermer', 'to close', '🔒'],
    ['donner', 'to give', '🎁'], ['prendre', 'to take', '🤲'], ['penser', 'to think', 'anim:56'], ['rire', 'to laugh', '😂'], ['pleurer', 'to cry', '😢'], ['aimer', 'to love, to like', 'anim:11'],
    // describing
    ['grand', 'big, tall', '🦒'], ['petit', 'small', '🐜'], ['chaud', 'hot', '🔥'], ['froid', 'cold', '🥶'], ['nouveau', 'new', '✨'], ['vieux', 'old', '🏚️'],
    ['heureux', 'happy', '😄'], ['triste', 'sad', '😞'], ['fatigué', 'tired', '🥱'], ['malade', 'sick', '🤒'], ['rapide', 'fast', '⚡'], ['lent', 'slow', '🐢'],
    ['facile', 'easy', '👌'], ['difficile', 'difficult', '🧗'], ['cher', 'expensive', '💰'], ['beau', 'beautiful (m)', '🌄'],
    // phrases
    ['Bonjour !', 'Hello!', '👋'], ['Merci !', 'Thank you!', '🙏'], ['S’il vous plaît.', 'Please.', '🙂'], ['Au revoir !', 'Goodbye!', '👋'], ['Pardon !', 'Sorry! / Excuse me!', '🙇'], ['Bonne nuit !', 'Good night!', '🌙'],
    ['Bon appétit !', 'Enjoy your meal!', '🍽️'], ['Félicitations !', 'Congratulations!', '🎉'], ['Bonne chance !', 'Good luck!', '🍀'], ['À bientôt !', 'See you soon!', '⏳'], ['Je ne comprends pas.', 'I don’t understand.', '🤷'], ['Ça va ?', 'How are you?', '🙂'],
    ['Oui', 'Yes', '✅'], ['Non', 'No', '❌'], ['D’accord.', 'OK.', '👍'], ['Attention !', 'Watch out!', '⚠️']
  ];
  const T = (id, name, fr, icon, group, words) => ({ id, name, fr, icon, group, words });
  const keys = (from, n) => { const i = W.findIndex((x) => x[0] === from); return W.slice(i, i + n).map((x) => x[0]); };
  window.DROPS = {
    extra: W,
    pics: {},
    topics: [
      T('food', 'Food & drink', 'Manger et boire', '🍞', 'everyday', keys('le pain', 12)),
      T('food2', 'More food', 'À table', '🍝', 'everyday', keys('le poisson', 12)),
      T('fruit', 'Fruit', 'Les fruits', '🍎', 'everyday', keys('la pomme', 10)),
      T('veg', 'Vegetables', 'Les légumes', '🥕', 'everyday', keys('la tomate', 8)),
      T('clothes', 'Clothes', 'Les vêtements', '👕', 'everyday', keys('la chemise', 10)),
      T('accessories', 'Accessories & winter gear', 'Les accessoires', '🧣', 'everyday', ['la tuque', 'les mitaines', 'le foulard', 'les bottes', 'les lunettes', 'le sac', 'la montre', 'la casquette', 'le chapeau', 'le parapluie']),
      T('things', 'Things', 'Les objets', '📱', 'everyday', keys('le téléphone', 16)),
      T('home', 'At home', 'À la maison', '🏠', 'places', keys('la maison', 16)),
      T('town', 'Around town', 'En ville', '🏙️', 'places', keys('la ville', 16)),
      T('travel', 'Transport & travel', 'Voyager', '✈️', 'places', keys('la voiture', 16)),
      T('family', 'Family & people', 'La famille', '👪', 'people', keys('la mère', 12)),
      T('body', 'The body', 'Le corps', '✋', 'people', keys('la tête', 12)),
      T('jobs', 'Jobs', 'Les métiers', '🧑‍⚕️', 'people', keys('le médecin', 12)),
      T('animals', 'Animals', 'Les animaux', '🐕', 'nature', keys('le chien', 12)),
      T('wild', 'Canadian wildlife', 'La faune', '🦫', 'nature', ['l’ours', 'le loup', 'le renard', 'l’orignal', 'le castor', 'le canard', 'le papillon', 'l’abeille', 'l’oiseau', 'le lapin']),
      T('nature', 'Nature', 'La nature', '🌲', 'nature', ['l’arbre', 'la fleur', 'la montagne', 'la mer', 'le lac', 'la rivière', 'la forêt', 'la plage', 'l’île', 'la feuille']),
      T('weather', 'Weather & sky', 'La météo', '🌦️', 'nature', keys('le soleil', 8)),
      T('sport', 'Sport & leisure', 'Sports et loisirs', '🏒', 'everyday', keys('le hockey', 12)),
      T('colours', 'Colours', 'Les couleurs', '🎨', 'core', keys('rouge', 12)),
      T('numbers', 'Numbers 1–12', 'Les nombres', '🔢', 'time', keys('un', 12)),
      T('numbers2', 'Big numbers', 'Les grands nombres', '💯', 'time', keys('quinze', 9)),
      T('days', 'Days of the week', 'Les jours', '📅', 'time', keys('lundi', 7)),
      T('time', 'Times of day & seasons', 'Le temps', '🕐', 'time', keys('le matin', 11)),
      T('actions', 'Everyday actions', 'Les actions', '🏃', 'core', keys('manger', 12)),
      T('actions2', 'More actions', 'D’autres actions', '🛒', 'core', keys('cuisiner', 12)),
      T('describing', 'Describing things', 'Décrire', '🦒', 'core', keys('grand', 16)),
      T('phrases', 'Useful phrases', 'Expressions utiles', '👋', 'phrases', keys('Bonjour !', 16))
    ]
  };
})();
