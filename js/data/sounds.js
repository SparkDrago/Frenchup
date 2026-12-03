/* Sounds & spelling data.
   ALPHABET: letter names (s = how to say it, for English speakers).
   SOUNDS: French sounds with IPA, a hint, and example words [word, meaning].
   READ_DRILL: [word, meaning, reading hint] for the reading drill. */
window.ALPHABET = [
  { l: 'A', s: 'ah' }, { l: 'B', s: 'bay' }, { l: 'C', s: 'say' }, { l: 'D', s: 'day' }, { l: 'E', s: 'uh', h: 'like “the”' }, { l: 'F', s: 'eff' },
  { l: 'G', s: 'zhay', h: 'not “gee”' }, { l: 'H', s: 'ash' }, { l: 'I', s: 'ee' }, { l: 'J', s: 'zhee', h: 'not “jay”' }, { l: 'K', s: 'kah' }, { l: 'L', s: 'ell' },
  { l: 'M', s: 'em' }, { l: 'N', s: 'en' }, { l: 'O', s: 'oh' }, { l: 'P', s: 'pay' }, { l: 'Q', s: 'kew', h: 'French u' }, { l: 'R', s: 'air', h: 'throat R' },
  { l: 'S', s: 'ess' }, { l: 'T', s: 'tay' }, { l: 'U', s: 'ew', h: 'lips round, tongue “ee”' }, { l: 'V', s: 'vay' }, { l: 'W', s: 'doo-bluh-vay', h: '“double v”' }, { l: 'X', s: 'eeks' },
  { l: 'Y', s: 'ee-grek', h: '“Greek i”' }, { l: 'Z', s: 'zed' }
];

window.SOUNDS = [
  { id: 'a', g: 'vowel', sp: 'a, à, â', ipa: '[a]', h: 'open “ah”, short', ex: [['la table', 'the table'], ['le chat', 'the cat']] },
  { id: 'i', g: 'vowel', sp: 'i, î, y', ipa: '[i]', h: '“ee”, tense, no glide', ex: [['le lit', 'the bed'], ['le stylo', 'the pen']] },
  { id: 'u', g: 'new', sp: 'u, û', ipa: '[y]', h: 'tongue for “ee”, lips for “oo”', ex: [['tu', 'you'], ['la rue', 'the street']] },
  { id: 'ou', g: 'vowel', sp: 'ou, où', ipa: '[u]', h: '“oo” in “food”, very round lips', ex: [['vous', 'you'], ['rouge', 'red']] },
  { id: 'e-ferme', g: 'vowel', sp: 'é, -er, -ez, et', ipa: '[e]', h: '“ay” with no glide, smile', ex: [['le café', 'coffee'], ['parler', 'to speak']] },
  { id: 'e-ouvert', g: 'vowel', sp: 'è, ê, ai, ei', ipa: '[ɛ]', h: '“e” in “bed”', ex: [['la mère', 'the mother'], ['le lait', 'milk']] },
  { id: 'e-muet', g: 'vowel', sp: 'e (end of syllable)', ipa: '[ə]', h: '“a” in “about”; often dropped', ex: [['le', 'the'], ['demain', 'tomorrow']] },
  { id: 'eu', g: 'new', sp: 'eu, œu', ipa: '[ø] / [œ]', h: 'say “ay” with round lips', ex: [['deux', 'two'], ['la sœur', 'the sister']] },
  { id: 'o', g: 'vowel', sp: 'o, ô, au, eau', ipa: '[o] / [ɔ]', h: 'pure “oh”, no “w” at the end', ex: [['l’eau', 'water'], ['la porte', 'the door']] },
  { id: 'oi', g: 'vowel', sp: 'oi', ipa: '[wa]', h: '“wa”', ex: [['moi', 'me'], ['le soir', 'the evening']] },
  { id: 'an', g: 'nasal', sp: 'an, am, en, em', ipa: '[ɑ̃]', h: '“ah” through the nose', ex: [['le vent', 'the wind'], ['la chambre', 'the bedroom']] },
  { id: 'on', g: 'nasal', sp: 'on, om', ipa: '[ɔ̃]', h: '“oh” through the nose', ex: [['bon', 'good'], ['le nom', 'the name']] },
  { id: 'in', g: 'nasal', sp: 'in, im, ain, ein, un', ipa: '[ɛ̃]', h: '“a” in “bag” through the nose', ex: [['le vin', 'wine'], ['le pain', 'bread']] },
  { id: 'ill', g: 'semi', sp: 'ill, y, i + vowel', ipa: '[j]', h: '“y” in “yes”', ex: [['la fille', 'the girl'], ['le travail', 'work']] },
  { id: 'ui', g: 'semi', sp: 'ui', ipa: '[ɥi]', h: 'quick French u gliding into “ee”', ex: [['la nuit', 'the night'], ['huit', 'eight']] },
  { id: 'oui', g: 'semi', sp: 'ou + vowel, oi, w', ipa: '[w]', h: '“w”', ex: [['oui', 'yes'], ['le week-end', 'the weekend']] },
  { id: 'r', g: 'trap', sp: 'r, rr', ipa: '[ʁ]', h: 'soft gargle at the back of the throat', ex: [['rouge', 'red'], ['merci', 'thank you']] },
  { id: 'j', g: 'cons', sp: 'j, g + e/i', ipa: '[ʒ]', h: '“s” in “measure”', ex: [['je', 'I'], ['manger', 'to eat']] },
  { id: 'ch', g: 'cons', sp: 'ch', ipa: '[ʃ]', h: '“sh”', ex: [['le chat', 'the cat'], ['chaud', 'hot']] },
  { id: 'gn', g: 'cons', sp: 'gn', ipa: '[ɲ]', h: '“ny” in “canyon”', ex: [['la montagne', 'the mountain'], ['gagner', 'to win, earn']] },
  { id: 'c', g: 'cons', sp: 'c / ç / ss / s', ipa: '[s] / [k]', h: 'c = s before e, i, y; k elsewhere; ç = s', ex: [['le cinéma', 'the cinema'], ['le garçon', 'the boy']] },
  { id: 's-z', g: 'trap', sp: 's between vowels', ipa: '[z]', h: 'one s between vowels = z; ss = s', ex: [['la maison', 'the house'], ['le poisson', 'the fish']] },
  { id: 'th', g: 'trap', sp: 'th, h', ipa: '[t] / —', h: 'th = t; h is always silent', ex: [['le thé', 'tea'], ['l’hôtel', 'the hotel']] },
  { id: 'final', g: 'silent', sp: 'final d, t, s, x, p, z', ipa: '—', h: 'usually silent; CaReFuL (c, r, f, l) usually heard', ex: [['grand', 'big'], ['avec', 'with']] },
  { id: 'ent', g: 'silent', sp: '-e, -es, -ent (verbs)', ipa: '—', h: 'silent verb endings', ex: [['ils parlent', 'they speak'], ['tu chantes', 'you sing']] },
  { id: 'er', g: 'silent', sp: '-er, -ez (end)', ipa: '[e]', h: 'R and Z silent: sounds like é', ex: [['manger', 'to eat'], ['le nez', 'the nose']] }
];

window.READ_DRILL = [
  ['beaucoup', 'a lot', 'bo-koo'], ['aujourd’hui', 'today', 'o-zhoor-dwee'], ['l’oiseau', 'the bird', 'lwa-zo'], ['grenouille', 'frog', 'gruh-nooy'], ['les enfants', 'the children', 'lay-zon-fon (nasal)'],
  ['la boulangerie', 'the bakery', 'boo-lonzh-ree'], ['le chocolat', 'chocolate', 'sho-ko-la'], ['parfait', 'perfect', 'par-fè'], ['la voiture', 'the car', 'vwa-tewr'], ['l’hiver', 'winter', 'lee-vair'],
  ['le soleil', 'the sun', 'so-lèy'], ['la fenêtre', 'the window', 'fuh-nètr'], ['le pays', 'the country', 'pay-ee'], ['vingt', 'twenty', 'vin (nasal)'], ['les yeux', 'the eyes', 'lay-zyeu'],
  ['la gare', 'the station', 'gar'], ['le travail', 'work', 'tra-vay'], ['la ville', 'the town', 'veel (ll = l here)'], ['la fille', 'the girl', 'feey'], ['quatre-vingts', 'eighty', 'katr-vin'],
  ['le sud', 'the south', 'sewd (d heard)'], ['le chemin', 'the path', 'shuh-min'], ['ensemble', 'together', 'on-sombl'], ['gentil', 'kind', 'zhon-tee'], ['la semaine', 'the week', 'suh-mèn'],
  ['le genou', 'the knee', 'zhuh-noo'], ['l’hôpital', 'the hospital', 'lo-pee-tal'], ['le monsieur', 'the gentleman', 'muh-syeu'], ['la campagne', 'the countryside', 'kon-pany'], ['le pied', 'the foot', 'pyé'],
  ['le citron', 'the lemon', 'see-tron'], ['juillet', 'July', 'zhwee-yè'], ['la cuisine', 'the kitchen', 'kwee-zeen'], ['le poisson', 'the fish', 'pwa-son'], ['le poison', 'poison', 'pwa-zon'],
  ['vous êtes', 'you are', 'voo-zèt'], ['le temps', 'time / weather', 'ton'], ['le fils', 'the son', 'feess'], ['l’œuf', 'the egg', 'leuf'], ['les œufs', 'the eggs', 'lay-zeu']
];
