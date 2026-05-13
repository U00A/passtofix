// ═══════════════════════════════════════════════
// AVATARS - Using UI Avatars (always works)
// ═══════════════════════════════════════════════
export const AVATARS: Record<string, string> = {
  male1: 'https://ui-avatars.com/api/?name=Karim+B&background=0D8ABC&color=fff&size=200',
  male2: 'https://ui-avatars.com/api/?name=Yassine+M&background=FF6B35&color=fff&size=200',
  male3: 'https://ui-avatars.com/api/?name=Mehdi+L&background=39FF8E&color=000&size=200',
  male4: 'https://ui-avatars.com/api/?name=Amine+K&background=00E5FF&color=000&size=200',
  female1: 'https://ui-avatars.com/api/?name=Amina+D&background=9B59B6&color=fff&size=200',
  female2: 'https://ui-avatars.com/api/?name=Sara+H&background=E74C3C&color=fff&size=200',
  male5: 'https://ui-avatars.com/api/?name=Hichem+A&background=27AE60&color=fff&size=200',
  female3: 'https://ui-avatars.com/api/?name=Nour+B&background=F39C12&color=000&size=200',
};

// ═══════════════════════════════════════════════
// USERS - 8 users (4 experts across categories)
// ═══════════════════════════════════════════════
export const USERS = [
  // Regular users
  {
    firstName: 'Karim',
    lastName: 'Bencheikh',
    avatar: 'male1',
    bio: 'Étudiant en informatique à Alger. Passionné par la réparation électronique et DIY.',
    isExpert: false,
    repPoints: 120,
    wilayaId: 16, // Alger
  },
  {
    firstName: 'Amina',
    lastName: 'Djelloul',
    avatar: 'female1',
    bio: 'Professeur de physique à Constantine. J\'aime réparer mes appareils moi-même.',
    isExpert: false,
    repPoints: 85,
    wilayaId: 25, // Constantine
  },
  {
    firstName: 'Hichem',
    lastName: 'Amrani',
    avatar: 'male5',
    bio: 'Technicien informatique freelance basé à Oran.',
    isExpert: false,
    repPoints: 200,
    wilayaId: 31, // Oran
  },
  {
    firstName: 'Nour',
    lastName: 'Benali',
    avatar: 'female3',
    bio: 'Ingénieur électronique. Toujours à la recherche de pièces rares.',
    isExpert: false,
    repPoints: 150,
    wilayaId: 9, // Blida
  },

  // Expert users (one per major category)
  {
    firstName: 'Yassine',
    lastName: 'Merabet',
    avatar: 'male2',
    bio: 'Expert en réparation de smartphones et tablettes avec 8 ans d\'expérience. Spécialisé en micro-soudure et remplacement d\'écran.',
    isExpert: true,
    category: 'mobile-devices',
    yearsExp: 8,
    rate: 250000, // 2500 DA
    repPoints: 850,
    wilayaId: 25, // Constantine
    hasBusiness: true,
  },
  {
    firstName: 'Mehdi',
    lastName: 'Larbi',
    avatar: 'male3',
    bio: 'Technicien certifié en réparation PC et laptops. Formation Apple et Dell. Diagnostic matériel et logiciel.',
    isExpert: true,
    category: 'computers',
    yearsExp: 6,
    rate: 300000, // 3000 DA
    repPoints: 720,
    wilayaId: 16, // Alger
  },
  {
    firstName: 'Sara',
    lastName: 'Hamidi',
    avatar: 'female2',
    bio: 'Spécialiste en électroménager (machines à laver, réfrigérateurs, climatiseurs). Diagnostics précis et réparations garanties.',
    isExpert: true,
    category: 'home-appliances',
    yearsExp: 5,
    rate: 200000, // 2000 DA
    repPoints: 650,
    wilayaId: 31, // Oran
  },
  {
    firstName: 'Amine',
    lastName: 'Khelifi',
    avatar: 'male4',
    bio: 'Expert en consoles de jeux et TV. Réparation PS4/PS5, Xbox, Nintendo Switch. Problèmes HDMI, alimentation, et logiciels.',
    isExpert: true,
    category: 'entertainment',
    yearsExp: 7,
    rate: 220000, // 2200 DA
    repPoints: 780,
    wilayaId: 9, // Blida
  },
];

// ═══════════════════════════════════════════════
// TAGS
// ═══════════════════════════════════════════════
export const TAGS = [
  { name: 'iPhone', slug: 'iphone' },
  { name: 'Samsung', slug: 'samsung' },
  { name: 'Xiaomi', slug: 'xiaomi' },
  { name: 'Laptop', slug: 'laptop' },
  { name: 'Dell', slug: 'dell' },
  { name: 'HP', slug: 'hp' },
  { name: 'Lenovo', slug: 'lenovo' },
  { name: 'MacBook', slug: 'macbook' },
  { name: 'Machine à laver', slug: 'machine-a-laver' },
  { name: 'Réfrigérateur', slug: 'refrigerateur' },
  { name: 'Climatiseur', slug: 'climatiseur' },
  { name: 'PS4', slug: 'ps4' },
  { name: 'PS5', slug: 'ps5' },
  { name: 'Xbox', slug: 'xbox' },
  { name: 'TV', slug: 'tv' },
  { name: 'Écran', slug: 'ecran' },
  { name: 'Batterie', slug: 'batterie' },
  { name: 'Chargeur', slug: 'chargeur' },
  { name: 'Alimentation', slug: 'alimentation' },
  { name: 'WiFi', slug: 'wifi' },
];

// ═══════════════════════════════════════════════
// PROBLEMS - 2 per category (16 total)
// ═══════════════════════════════════════════════
export const PROBLEMS = [
  // Mobile Devices
  {
    userIdx: 0, // Karim
    category: 'mobile-devices',
    title: 'Mon iPhone 12 ne charge plus après une chute',
    content: 'Bonjour, mon iPhone 12 est tombé il y a 2 jours et depuis il ne charge plus du tout. J\'ai essayé plusieurs câbles et chargeurs différents, rien ne fonctionne. Le téléphone s\'allume normalement mais la batterie se vide. Quelqu\'un a une idée du problème ? Est-ce que c\'est le port Lightning ou la carte mère ?',
    tags: ['iPhone', 'Chargeur', 'Batterie'],
    status: 'OPEN',
    urgency: 'HIGH',
    views: 234,
    image: 'https://images.unsplash.com/photo-1592286927505-67d0e5e0d9ab?w=800&h=600&fit=crop', // iPhone charging port
  },
  {
    userIdx: 1, // Amina
    category: 'mobile-devices',
    title: 'Samsung Galaxy S21 écran noir après mise à jour',
    content: 'Après la dernière mise à jour Android, mon Samsung S21 affiche un écran noir. Le téléphone vibre quand je le rallume mais l\'écran reste noir. J\'ai essayé le mode recovery mais même là l\'écran est noir. Le tactile semble fonctionner (je sens les vibrations). Aide urgente svp !',
    tags: ['Samsung', 'Écran'],
    status: 'OPEN',
    urgency: 'HIGH',
    views: 189,
    image: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=800&h=600&fit=crop', // Samsung phone
  },

  // Computers
  {
    userIdx: 2, // Hichem
    category: 'computers',
    title: 'Dell Latitude surchauffe et s\'éteint tout seul',
    content: 'Mon Dell Latitude E7450 surchauffe énormément (95°C) et s\'éteint après 15-20 minutes d\'utilisation. J\'ai changé la pâte thermique mais ça n\'a rien changé. Le ventilateur tourne à fond mais la chaleur ne part pas. Carte graphique Intel HD 5500. Quelqu\'un a déjà eu ce problème ?',
    tags: ['Dell', 'Laptop'],
    status: 'SOLVED',
    urgency: 'MEDIUM',
    views: 312,
    image: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=800&h=600&fit=crop', // Laptop overheating
  },
  {
    userIdx: 3, // Nour
    category: 'computers',
    title: 'HP Pavilion ne démarre plus - voyant alimentation clignote',
    content: 'Mon HP Pavilion g6 ne démarre plus. Quand je branche le chargeur, le voyant d\'alimentation clignote blanc/orange. Aucune réaction quand j\'appuie sur le bouton power. J\'ai enlevé la batterie et essayé avec juste l\'alimentation, pareil. RAM testée sur un autre PC, elle fonctionne. Des idées ?',
    tags: ['HP', 'Laptop', 'Alimentation'],
    status: 'OPEN',
    urgency: 'HIGH',
    views: 267,
    image: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=800&h=600&fit=crop', // Laptop power button
  },

  // Home Appliances
  {
    userIdx: 0, // Karim
    category: 'home-appliances',
    title: 'Machine à laver LG ne vidange plus l\'eau',
    content: 'Ma machine à laver LG 7kg ne vidange plus l\'eau après le lavage. Le tambour tourne bien, l\'eau entre normalement, mais à la fin du cycle elle reste pleine d\'eau. J\'ai vérifié le filtre de vidange (propre) et le tuyau (pas bouché). Le programme se bloque sur "vidange" et affiche E03. Que faire ?',
    tags: ['Machine à laver'],
    status: 'OPEN',
    urgency: 'MEDIUM',
    views: 198,
    image: 'https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?w=800&h=600&fit=crop', // Washing machine
  },
  {
    userIdx: 1, // Amina
    category: 'home-appliances',
    title: 'Réfrigérateur Samsung ne refroidit plus en bas',
    content: 'Mon réfrigérateur Samsung double porte refroidit bien en haut (congélateur OK) mais le compartiment du bas ne refroidit plus. La lumière s\'allume, le ventilateur tourne, mais la température monte à 15-18°C. Le compresseur démarre puis s\'arrête après quelques minutes. Aidez-moi svp avant que tout se gâte !',
    tags: ['Réfrigérateur'],
    status: 'OPEN',
    urgency: 'HIGH',
    views: 425,
    image: 'https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?w=800&h=600&fit=crop', // Refrigerator
  },

  // Entertainment
  {
    userIdx: 2, // Hichem
    category: 'entertainment',
    title: 'PS4 Slim voyant bleu puis s\'éteint (BLOD)',
    content: 'Ma PS4 Slim a le problème du voyant bleu de la mort (BLOD). Elle s\'allume, voyant bleu, j\'entends le bip, puis elle s\'éteint après 10 secondes. Pas d\'image sur la TV. J\'ai essayé le mode sans échec, câble HDMI changé, TV testée avec autre console (fonctionne). Problème connu ? Réparable ?',
    tags: ['PS4'],
    status: 'SOLVED',
    urgency: 'MEDIUM',
    views: 512,
    image: 'https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=800&h=600&fit=crop', // PS4 console
  },
  {
    userIdx: 3, // Nour
    category: 'entertainment',
    title: 'TV Samsung plus de WiFi après coupure électrique',
    content: 'Suite à une coupure de courant, ma TV Samsung Smart TV 43" ne détecte plus le WiFi. Le Bluetooth fonctionne, le câble Ethernet aussi, mais la liste des réseaux WiFi reste vide. Reset d\'usine fait, rien ne change. La carte WiFi est-elle grillée ? Quelqu\'un a déjà résolu ce problème ?',
    tags: ['TV', 'WiFi'],
    status: 'OPEN',
    urgency: 'LOW',
    views: 178,
    image: 'https://images.unsplash.com/photo-1593784991095-a205069470b6?w=800&h=600&fit=crop', // Smart TV
  },

  // Power & Charging
  {
    userIdx: 0, // Karim
    category: 'power-charging',
    title: 'Onduleur APC batterie morte après 2 ans',
    content: 'Mon onduleur APC 650VA affiche "replace battery" et ne tient plus la charge. Acheté il y a 2 ans seulement. C\'est normal une durée de vie aussi courte ? Où trouver des batteries de remplacement à Alger ? Les batteries chinoises sont-elles fiables ? Budget max 8000 DA.',
    tags: ['Batterie', 'Alimentation'],
    status: 'OPEN',
    urgency: 'LOW',
    views: 145,
    image: 'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=800&h=600&fit=crop', // UPS battery
  },
  {
    userIdx: 1, // Amina
    category: 'power-charging',
    title: 'Chargeur laptop fait des étincelles en branchant',
    content: 'URGENT - Mon chargeur de laptop (Lenovo 65W) fait des étincelles quand je le branche dans la prise murale. Ça fait un petit flash et une odeur de brûlé. Le chargeur fonctionne encore après mais j\'ai peur de l\'utiliser. C\'est dangereux ? Je continue ou je jette ?',
    tags: ['Chargeur', 'Lenovo'],
    status: 'OPEN',
    urgency: 'HIGH',
    views: 289,
    image: 'https://images.unsplash.com/photo-1591290619762-d905347e65ff?w=800&h=600&fit=crop', // Laptop charger
  },

  // Tools & Equipment
  {
    userIdx: 2, // Hichem
    category: 'tools',
    title: 'Station de soudage T12 - quelle température pour SMD ?',
    content: 'Je viens d\'acheter une station de soudage T12 et je veux commencer la micro-soudure (composants SMD sur cartes mères). Quelle température vous conseillez pour ne pas endommager les composants ? Flux liquide ou en pâte ? Pointe recommandée pour débuter ? Merci aux pros !',
    tags: [],
    status: 'SOLVED',
    urgency: 'LOW',
    views: 167,
    image: 'https://images.unsplash.com/photo-1581092160607-ee67e27defc5?w=800&h=600&fit=crop', // Soldering station
  },
  {
    userIdx: 3, // Nour
    category: 'tools',
    title: 'Multimètre affiche valeurs instables',
    content: 'Mon multimètre digital (UNI-T UT61E) affiche des valeurs qui changent tout le temps, même sans rien brancher. En mode DCV sur calibre 200mV, ça saute de -5 à +5mV en continu. Sonde de température donne n\'importe quoi. Les piles sont neuves. C\'est cassé ou c\'est normal ?',
    tags: [],
    status: 'OPEN',
    urgency: 'LOW',
    views: 98,
    image: 'https://images.unsplash.com/photo-1580982324458-decbb5b85d25?w=800&h=600&fit=crop', // Multimeter
  },

  // Audio & Video
  {
    userIdx: 0, // Karim
    category: 'audio',
    title: 'Enceinte JBL Flip 5 Bluetooth se déconnecte',
    content: 'Mon enceinte JBL Flip 5 se déconnecte du Bluetooth toutes les 2-3 minutes. Elle se reconnecte automatiquement mais la musique s\'arrête. Testée avec 3 téléphones différents, même problème. En filaire (AUX) ça fonctionne bien. Reset d\'usine fait. Une idée de la panne ?',
    tags: [],
    status: 'OPEN',
    urgency: 'LOW',
    views: 134,
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=800&h=600&fit=crop', // Bluetooth speaker
  },
  {
    userIdx: 1, // Amina
    category: 'audio',
    title: 'Micro-casque gamer fait un bruit de fond (buzz)',
    content: 'Micro-casque USB gaming (Trust) fait un bruit de fond constant (bzzzz) pendant que je parle. Mes amis sur Discord l\'entendent clairement. Testé sur 3 ports USB différents, toujours pareil. Testé sur un autre PC = pas de bruit. Donc c\'est mon PC le problème. Comment éliminer ce buzz ?',
    tags: [],
    status: 'OPEN',
    urgency: 'MEDIUM',
    views: 156,
    image: 'https://images.unsplash.com/photo-1599669454699-248893623440?w=800&h=600&fit=crop', // Gaming headset
  },

  // Other Electronics
  {
    userIdx: 2, // Hichem
    category: 'other',
    title: 'Comment recycler/se débarrasser de vieilles batteries ?',
    content: 'J\'ai accumulé pleins de vieilles batteries (téléphones, laptops, UPS) qui ne fonctionnent plus. Je ne veux pas les jeter à la poubelle (mauvais pour l\'environnement). Y a-t-il des centres de recyclage de batteries en Algérie ? À Oran de préférence. Des suggestions ?',
    tags: ['Batterie'],
    status: 'OPEN',
    urgency: 'LOW',
    views: 87,
    image: 'https://images.unsplash.com/photo-1611078489935-0cb964de46d6?w=800&h=600&fit=crop', // Old batteries
  },
  {
    userIdx: 3, // Nour
    category: 'other',
    title: 'Quel transporteur pour envoyer carte mère fragile ?',
    content: 'Je veux vendre une carte mère de laptop sur le marketplace mais j\'ai peur qu\'elle arrive cassée chez l\'acheteur. Quel transporteur vous recommandez en Algérie pour des pièces électroniques fragiles ? Yalidine ? DHL ? Emballage spécial nécessaire ? Merci pour vos retours.',
    tags: [],
    status: 'SOLVED',
    urgency: 'LOW',
    views: 112,
    image: 'https://images.unsplash.com/photo-1555617981-dac3880eac6e?w=800&h=600&fit=crop', // Circuit board packaging
  },
];

// ═══════════════════════════════════════════════
// EXPERT COMMENTS - Matched to problems by category
// ═══════════════════════════════════════════════
export const EXPERT_COMMENTS: Record<string, string[]> = {
  'mobile-devices': [
    'Salut ! C\'est probablement le connecteur de charge Lightning qui est endommagé. C\'est une panne classique après une chute. La réparation coûte environ 1500-2000 DA (pièce + main d\'oeuvre). Si tu veux vérifier toi-même : ouvre le téléphone et regarde si le connecteur est bien soudé à la carte mère. Parfois il se décolle juste. Sinon ramène-le, je peux le diagnostiquer gratuitement.',
    'Le problème d\'écran noir après mise à jour Samsung est souvent lié au driver d\'affichage. Essaie ceci : 1) Éteins complètement le téléphone. 2) Branche-le à un PC avec Smart Switch installé. 3) Lance Smart Switch et fais "Emergency software recovery". Ça va réinstaller le firmware proprement. Si ça marche pas, c\'est peut-être un problème matériel (nappe d\'écran ou IC d\'affichage). Dans ce cas il faut diagnostic en atelier.',
  ],
  'computers': [
    'Pour le problème de surchauffe Dell : la pâte thermique seule ne suffit pas. Le E7450 a un problème de design : le heatpipe est sous-dimensionné. Solution : 1) Sous-volte le CPU avec ThrottleStop (-0.100V stable). 2) Nettoie les ailettes du radiateur (souvent plein de poussière). 3) Élève l\'arrière du laptop (refroidissement +5°C). 4) Limite le turbo boost à 80% dans les options d\'alimentation. Avec ça tu passes de 95°C à 75-80°C max.',
    'HP Pavilion qui clignote blanc/orange = problème d\'alimentation carte mère. Causes possibles : 1) Condensateurs gonflés sur la carte (regarde visuellement). 2) Circuit de charge défaillant (puce MAX8724). 3) Court-circuit quelque part. Diagnostic : enlève TOUT (RAM, disque, WiFi) et teste avec juste la carte mère + alim. Si ça clignote toujours = carte mère HS. Réparation possible mais coûteuse (re-balling ou remplacement composants). Sinon carte mère d\'occasion ~8000 DA.',
  ],
  'home-appliances': [
    'Erreur E03 sur LG = pompe de vidange bloquée ou HS. Même si le filtre est propre, la pompe elle-même peut être bloquée. Voici comment tester : 1) Débranche la machine. 2) Accède à la pompe (derrière le filtre). 3) Vérifie s\'il y a des objets bloqués (pièces, épingles, bouts de tissus). 4) Fais tourner l\'hélice avec un tournevis, elle doit tourner librement. Si elle est dure ou bloquée = pompe à changer (~2500 DA pièce). Si elle tourne bien = problème électrique (carte de puissance).',
    'Samsung double porte qui refroidit pas en bas : c\'est un problème de ventilation air froid. Le système No Frost répartit l\'air du congélo vers le frigo. Causes : 1) Ventilateur du compartiment évaporateur HS. 2) Capteur de dégivrage défaillant (glace bloque le passage d\'air). 3) Fuite de gaz (moins probable car congélo fonctionne). Diagnostic : ouvre le panneau du fond du congélo (vis cachées). Si tu vois du givre épais = problème dégivrage. Si ventilateur ne tourne pas = moteur à changer.',
  ],
  'entertainment': [
    'BLOD sur PS4 Slim = 90% du temps c\'est l\'alimentation (APU qui reçoit pas assez de courant) ou puce HDMI grillée. Test simple : branche en HDMI, allume la console dans le NOIR complet. Si tu vois une TRÈS légère lueur bleue sur la TV = signal HDMI arrive mais trop faible. Solution : re-balling de la puce HDMI (MN86471A). Si aucune image = teste l\'alimentation (12V stable ?). Réparation possible mais technique. Mon atelier fait ça à 4000 DA.',
    'Perte WiFi après coupure = carte WiFi probablement grillée par surtension. Les Smart TV Samsung ont une mauvaise protection contre les pics de tension. Avant de changer la carte WiFi : 1) Va dans Service Menu (Info > Mute > 1 > 8 > 2 > Power). 2) Option > Factory Reset (pas Settings reset). 3) Redémarre. Si toujours rien = module WiFi HS. Remplacement ~3500 DA pièce + main d\'oeuvre. Alternative : clé WiFi USB (certaines TV Samsung acceptent).',
  ],
  'power-charging': [
    'Batterie onduleur qui dure que 2 ans = normal en Algérie malheureusement. Les coupures fréquentes et la chaleur tuent les batteries. Pour le remplacement : 1) Note les specs (12V 7Ah généralement sur 650VA). 2) Marques fiables : CSB, Panasonic, Vision. Évite les sans marque chinoises (durent 6 mois). 3) Prix : CSB ~5500 DA, chinoises ~3000 DA. Où acheter à Alger : marché El-Hamiz, Bab Ezzouar (magasins électronique). Installation simple (2 vis + 2 cosses).',
    'STOP d\'utiliser ce chargeur immédiatement ! Étincelles = court-circuit interne ou condensateur HS. Risques : 1) Incendie. 2) Surtension qui grille ton laptop. 3) Électrocution. La panne est dans le circuit primaire (haute tension 220V). Réparation pas rentable et dangereuse. Achète un nouveau chargeur (original Lenovo ~4500 DA, compatible qualité ~2500 DA). Ne prends JAMAIS de chargeur à 800 DA, ils sont dangereux.',
  ],
  'tools': [
    'Pour micro-soudure SMD avec T12 : 1) Température : 320-350°C (pas plus, tu vas décoller les pads). 2) Flux : liquide type Amtech NC-559-V2 (meilleur mouillage). 3) Pointe : BC2 ou I (biseautée fine). 4) Technique : pré-étame la pointe, flux généreux, chauffe 2-3s max. Pour composants sensibles (BGA, CPU) : 280-300°C avec air chaud en support. N\'oublie pas tapis anti-statique !',
    'Multimètre qui dérive = problème classique sur UNI-T entrée de gamme. Causes : 1) Condensateurs d\'entrée vieillis (C1, C2 sur PCB). 2) Auto-zéro défaillant. 3) Ampli d\'instrumentation instable. Solutions : 1) Calibration manuelle (voir manuel). 2) Laisse-le chauffer 5 min avant mesures précises. 3) Si c\'est critique pour toi = passe sur un Fluke (plus cher mais stable). Pour usage hobby, ignore la dérive ±5mV, c\'est acceptable.',
  ],
  'audio': [
    'JBL Flip 5 qui se déconnecte = problème connu ! Le module Bluetooth (CSR8670) a un bug avec certains codecs. Solutions : 1) Sur ton téléphone, force le codec SBC (désactive LDAC/aptX dans options développeur Android). 2) Reset complet : Play + Vol+ pendant 20s. 3) Update firmware via JBL Connect app. Si rien ne marche = module Bluetooth HS (soudure froide fréquente). Réparation : re-flow du module BT ou remplacement (~2000 DA pièce).',
    'Buzz USB = boucle de masse (ground loop). Ton PC et le casque ont des masses à potentiels différents. Solutions : 1) USB isolator (coupe la connexion de masse, ~1500 DA sur AliExpress). 2) Branche PC et tous périphériques sur MÊME multiprise (égalise masses). 3) Désactive "Améliorations audio" dans gestionnaire son Windows. 4) Alimentation PC mal filtrée ? Teste sur laptop sur batterie. Solution rapide : jack 3.5mm au lieu d\'USB.',
  ],
  'other': [
    'Pour le recyclage de batteries en Algérie : malheureusement pas de centres officiels. Alternatives : 1) Certaines boutiques électronique (Bab Ezzouar Alger) reprennent batteries contre réduction sur achat. 2) Ateliers de réparation téléphone récupèrent batteries lithium. 3) EPIC (Entreprise Portuaire) à Oran parfois collecte déchets électroniques. 4) En dernier recours : emballe dans sac étanche, scotch bornes, jette dans poubelle spéciale déchets dangereux mairie. NE JAMAIS brûler ou percer !',
    'Pour envoi carte mère : Yalidine Express fonctionne bien SI bien emballé. Méthode : 1) Sac antistatique (obligatoire !). 2) Papier bulle 3 couches minimum. 3) Carton rigide double cannelure. 4) Cale avec papier froissé (aucun mouvement dans colis). 5) Marque FRAGILE sur 4 faces + flèche HAUT. 6) Assurance Yalidine (2% valeur). Coût ~600 DA Oran-Alger. Alternative : remise main propre ou Yassir Express (plus cher mais plus sûr).',
  ],
};

// ═══════════════════════════════════════════════
// MARKETPLACE - 16 items (2 per category)
// ═══════════════════════════════════════════════
export const MARKETPLACE = [
  // Mobile Devices
  {
    sellerIdx: 4, // Yassine (expert)
    category: 'mobile-devices',
    title: 'Écran iPhone 12 / 12 Pro OLED Original - Noir',
    desc: 'Écran OLED original reconditionné pour iPhone 12 et 12 Pro. Qualité A+. Testé sur plusieurs appareils, tactile et Face ID 100% fonctionnels. Inclus : écran + nappe + outils installation. Garantie 3 mois contre défauts. Installation possible sur place (+1000 DA).',
    price: 18500,
    condition: 'REFURBISHED',
    wilayaId: 25,
    image: 'https://images.unsplash.com/photo-1621768216002-5ac171876625?w=800&h=600&fit=crop',
  },
  {
    sellerIdx: 0, // Karim
    category: 'mobile-devices',
    title: 'Batterie Samsung Galaxy S20 Haute Capacité 4500mAh',
    desc: 'Batterie de remplacement pour Samsung Galaxy S20 (SM-G980F). Capacité 4500mAh (vs 4000mAh d\'origine). Neuve, jamais utilisée. Cellules Lithium de qualité. Connecteur plug-and-play. Parfait pour donner une nouvelle vie à votre téléphone. Testée avant envoi.',
    price: 3200,
    condition: 'NEW',
    wilayaId: 16,
    image: 'https://images.unsplash.com/photo-1585060544812-6b45742d762f?w=800&h=600&fit=crop',
  },

  // Computers
  {
    sellerIdx: 5, // Mehdi (expert)
    category: 'computers',
    title: 'RTX 3060 12GB ASUS Dual OC - Excellent État',
    desc: 'Carte graphique NVIDIA RTX 3060 12GB modèle ASUS Dual OC. Utilisée 8 mois pour gaming uniquement (jamais minage). Températures max 68°C. Boîte d\'origine + facture. Raison de vente : upgrade RTX 4070. Performances excellentes 1080p/1440p tous jeux récents. Garantie constructeur jusqu\'à 2026.',
    price: 125000,
    condition: 'USED_EXCELLENT',
    wilayaId: 16,
    image: 'https://images.unsplash.com/photo-1591488320449-011701bb6704?w=800&h=600&fit=crop',
  },
  {
    sellerIdx: 2, // Hichem
    category: 'computers',
    title: 'RAM DDR4 16GB (2x8GB) 3200MHz Corsair Vengeance',
    desc: 'Kit 2 barrettes RAM Corsair Vengeance LPX 16GB (2x8GB) DDR4 3200MHz CL16. Parfait état, fonctionne à 100%. Compatible Intel et AMD (testées sur Ryzen 5 et i5). Profil XMP stable. Dissipateurs thermiques aluminium noir. Vente car passage en 32GB.',
    price: 15000,
    condition: 'USED_GOOD',
    wilayaId: 31,
    image: 'https://images.unsplash.com/photo-1541090424656-7a34c0bc9f9f?w=800&h=600&fit=crop',
  },

  // Home Appliances
  {
    sellerIdx: 6, // Sara (expert)
    category: 'home-appliances',
    title: 'Pompe de Vidange Universelle Machine à Laver - Compatible LG/Samsung',
    desc: 'Pompe de vidange universelle 30W pour machines à laver. Compatible : LG, Samsung, Bosch, Whirlpool (vérifiez diamètre sortie 22mm). Neuve en boîte. Débit 18L/min, silencieuse. Filtre intégré. Installation simple (2 colliers + raccords fournis). Notice en français. Garantie 6 mois.',
    price: 2800,
    condition: 'NEW',
    wilayaId: 31,
    image: 'https://images.unsplash.com/photo-1582735689369-4fe89db7114c?w=800&h=600&fit=crop',
  },
  {
    sellerIdx: 1, // Amina
    category: 'home-appliances',
    title: 'Carte Électronique Réfrigérateur Samsung DA41-00614F',
    desc: 'Carte de contrôle principale pour réfrigérateur Samsung (modèles RS, RH, RB). Référence : DA41-00614F. Occasion testée et fonctionnelle à 100%. Récupérée sur frigo dont le compresseur a lâché. Contrôle température, dégivrage, éclairage. Plug and play. Diagramme de câblage fourni.',
    price: 6500,
    condition: 'USED_GOOD',
    wilayaId: 25,
    image: 'https://images.unsplash.com/photo-1597484661973-ee6cd0b6482c?w=800&h=600&fit=crop',
  },

  // Entertainment
  {
    sellerIdx: 7, // Amine (expert)
    category: 'entertainment',
    title: 'Manette DualShock 4 PS4 V2 - Noire - État Neuf',
    desc: 'Manette Sony DualShock 4 V2 pour PlayStation 4 / PC. Couleur noire. État proche du neuf, utilisée 3 mois seulement. Aucun drift des joysticks. Batterie tient 8-10h. Câble USB inclus. Fonctionne aussi sur PC (Steam reconnait nativement). Boîte d\'origine avec notice.',
    price: 8500,
    condition: 'USED_EXCELLENT',
    wilayaId: 9,
    image: 'https://images.unsplash.com/photo-1592840062661-1089d49c2873?w=800&h=600&fit=crop',
  },
  {
    sellerIdx: 3, // Nour
    category: 'entertainment',
    title: 'Carte Mère PS4 Slim CUH-2116A - Pour Pièces ou Réparation',
    desc: 'Carte mère PS4 Slim modèle CUH-2116A (500GB). Vendue pour pièces détachées. Problème : BLOD (Blue Light of Death). Composants principaux OK : APU, RAM, WiFi/BT module. Probablement puce HDMI à refaire. Pour techniciens ou bricoleurs confirmés. Aucune garantie, vendue en l\'état.',
    price: 12000,
    condition: 'FOR_PARTS',
    wilayaId: 9,
    image: 'https://images.unsplash.com/photo-1622297845775-5ff3fef71d13?w=800&h=600&fit=crop',
  },

  // Power & Charging
  {
    sellerIdx: 4, // Yassine
    category: 'power-charging',
    title: 'Batterie Onduleur 12V 9Ah CSB GP1272 - Neuve Scellée',
    desc: 'Batterie au plomb scellée CSB GP1272 12V 9Ah. Compatible onduleurs APC, Eaton, MGE (650VA à 1000VA). Neuve jamais utilisée. Date de fabrication : 12/2024 (très récente). Durée de vie : 3-5 ans selon utilisation. Technologie AGM (sans maintenance). Dimensions : 151x65x94mm. Terminaux F2.',
    price: 5800,
    condition: 'NEW',
    wilayaId: 25,
    image: 'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=800&h=600&fit=crop',
  },
  {
    sellerIdx: 5, // Mehdi
    category: 'power-charging',
    title: 'Chargeur Laptop Universel 65W USB-C Power Delivery',
    desc: 'Chargeur universel 65W avec port USB-C Power Delivery. Compatible : Dell XPS, HP Spectre, Lenovo Yoga, MacBook Air/Pro 13", Asus ZenBook, etc. Sortie : 5V/9V/12V/15V/20V auto-détection. Câble USB-C 2m inclus. Compact et léger (120g). Protections : surtension, court-circuit, surchauffe. Certifié CE.',
    price: 4200,
    condition: 'NEW',
    wilayaId: 16,
    image: 'https://images.unsplash.com/photo-1591290619762-d905347e65ff?w=800&h=600&fit=crop',
  },

  // Tools & Equipment
  {
    sellerIdx: 6, // Sara
    category: 'tools',
    title: 'Station de Soudage T12 KSGER 2.1S OLED - 72W',
    desc: 'Station de soudage T12 modèle KSGER 2.1S. Écran OLED, contrôle PID précis. Puissance 72W, chauffe en 3 secondes. Température réglable 100-400°C. Pointe T12-BC2 incluse. Parfaite pour micro-soudure SMD. Interface intuitive. Alimentée 24V/3A (bloc fourni). Excellente stabilité thermique. Compacte et portable.',
    price: 12500,
    condition: 'NEW',
    wilayaId: 31,
    image: 'https://images.unsplash.com/photo-1581092160607-ee67e27defc5?w=800&h=600&fit=crop',
  },
  {
    sellerIdx: 2, // Hichem
    category: 'tools',
    title: 'Kit Tournevis Précision 115 en 1 Xiaomi Mijia Wiha',
    desc: 'Kit de tournevis de précision Xiaomi x Wiha 115 pièces. Embouts magnétiques S2 haute dureté. Inclut : Torx, Philips, Flathead, Hex, Pentalobe, Tri-wing, Spanner, etc. Poignée aluminium ergonomique. Étui rigide de rangement. Parfait réparation : smartphones, laptops, consoles, lunettes, montres. Jamais servi.',
    price: 6800,
    condition: 'NEW',
    wilayaId: 31,
    image: 'https://images.unsplash.com/photo-1530124566582-a618bc2615dc?w=800&h=600&fit=crop',
  },

  // Audio & Video
  {
    sellerIdx: 7, // Amine
    category: 'audio',
    title: 'Coussinets Oreille Bose QC35 / QC35 II - Mousse Mémoire',
    desc: 'Coussinets de remplacement pour casques Bose QuietComfort 35 et QC35 II. Mousse à mémoire de forme ultra-confortable. Simili-cuir haute qualité (ne s\'écaille pas). Noir mat. Faciles à installer (clips). Restaure isolation phonique et confort d\'origine. Compatibles aussi avec QC25. Neufs en emballage.',
    price: 2400,
    condition: 'NEW',
    wilayaId: 9,
    image: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=800&h=600&fit=crop',
  },
  {
    sellerIdx: 0, // Karim
    category: 'audio',
    title: 'Batterie JBL Charge 4 / Flip 5 - 3.6V 6000mAh GSP1029102A',
    desc: 'Batterie de remplacement pour enceintes JBL Charge 4 et Flip 5. Référence : GSP1029102A. Capacité : 6000mAh 3.6V (21.6Wh). Cellules Li-Polymer de qualité. Autonomie identique à l\'originale (12h). Connecteur JST 2 broches. Installation simple (tutoriel YouTube disponible). Garantie 30 jours.',
    price: 4500,
    condition: 'NEW',
    wilayaId: 16,
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=800&h=600&fit=crop',
  },

  // Other Electronics
  {
    sellerIdx: 1, // Amina
    category: 'other',
    title: 'Tapis Anti-Statique ESD 60x40cm + Bracelet Mise à Terre',
    desc: 'Tapis de travail anti-statique professionnel 60x40cm. Matériau conducteur bi-couche (surface + base). Résistance : 10^6 Ohm. Inclus : bracelet ESD réglable + câble 1.8m avec pince crocodile. Protège vos composants sensibles lors réparations. Utilisation : cartes mères, RAM, SSD, etc. Neuf en boîte.',
    price: 3200,
    condition: 'NEW',
    wilayaId: 25,
    image: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=800&h=600&fit=crop',
  },
  {
    sellerIdx: 3, // Nour
    category: 'other',
    title: 'Boîte Rangement Composants Électroniques 36 Compartiments',
    desc: 'Organisateur / boîte de rangement transparent pour composants électroniques. 36 compartiments ajustables (séparateurs amovibles). Dimensions : 27.5 x 17.8 x 4.7cm. Fermeture sécurisée par clips. Parfait pour : résistances, condensateurs, LED, vis, circuits intégrés, etc. Plastique robuste. Empilable.',
    price: 1800,
    condition: 'NEW',
    wilayaId: 9,
    image: 'https://images.unsplash.com/photo-1561242887-5fcc2e2e7d82?w=800&h=600&fit=crop',
  },
];