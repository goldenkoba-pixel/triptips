// Données multi-pays pour TripTips.
// Fichier nommé "thai-data.ts" pour des raisons historiques — il contient
// désormais TOUS les pays. Ajoute un pays = un objet dans COUNTRIES + des
// City/Tip/UsefulApp/SafetyTip/ChecklistItem avec le bon `country`.

export type Country = {
  slug: string;
  name: string;
  flag: string;
  tagline: string;
  currency: string;
  language: string;
  visa: string;
  gradient: string;
  // Centrage carte
  lat: number;
  lng: number;
  zoom: number;
  // Pays "preview" = données encore légères
  preview?: boolean;
};

export const COUNTRIES: Country[] = [
  {
    slug: "thailand",
    name: "Thaïlande",
    flag: "🇹🇭",
    tagline: "Sourires, street food, plages",
    currency: "Baht (฿)",
    language: "Thaï",
    visa: "Exempté 60j (UE)",
    gradient: "from-coral to-sunset",
    lat: 13.5, lng: 101, zoom: 6,
  },
  {
    slug: "algeria",
    name: "Algérie",
    flag: "🇩🇿",
    tagline: "Méditerranée, Casbah, Sahara",
    currency: "Dinar (DZD)",
    language: "Arabe / Français",
    visa: "Visa requis (UE)",
    gradient: "from-jungle to-teal",
    lat: 28.0, lng: 2.5, zoom: 5,
  },
  {
    slug: "morocco",
    name: "Maroc",
    flag: "🇲🇦",
    tagline: "Médinas, désert, océan",
    currency: "Dirham (MAD)",
    language: "Arabe / Français",
    visa: "Exempté 90j (UE)",
    gradient: "from-coral to-gold",
    lat: 31.5, lng: -7, zoom: 6,
    preview: true,
  },
  {
    slug: "turkey",
    name: "Turquie",
    flag: "🇹🇷",
    tagline: "Istanbul, Cappadoce, côte égée",
    currency: "Lire (TRY)",
    language: "Turc",
    visa: "Exempté 90j (UE)",
    gradient: "from-sunset to-coral",
    lat: 39, lng: 35, zoom: 5,
    preview: true,
  },
  {
    slug: "indonesia",
    name: "Indonésie",
    flag: "🇮🇩",
    tagline: "Bali, volcans, surf",
    currency: "Roupie (IDR)",
    language: "Indonésien",
    visa: "VOA 30j (UE)",
    gradient: "from-palm to-jungle",
    lat: -2, lng: 118, zoom: 4,
    preview: true,
  },
  {
    slug: "vietnam",
    name: "Vietnam",
    flag: "🇻🇳",
    tagline: "Pho, baies, rizières",
    currency: "Dong (VND)",
    language: "Vietnamien",
    visa: "e-visa 90j",
    gradient: "from-jungle to-palm",
    lat: 16, lng: 107, zoom: 5,
    preview: true,
  },
  {
    slug: "egypt",
    name: "Égypte",
    flag: "🇪🇬",
    tagline: "Pyramides, Nil, plongée",
    currency: "Livre (EGP)",
    language: "Arabe",
    visa: "Visa à l'arrivée",
    gradient: "from-gold to-sunset",
    lat: 26.5, lng: 30, zoom: 5,
    preview: true,
  },
  {
    slug: "tunisia",
    name: "Tunisie",
    flag: "🇹🇳",
    tagline: "Méditerranée, médinas, Sahara",
    currency: "Dinar (TND)",
    language: "Arabe / Français",
    visa: "Exempté 90j (UE)",
    gradient: "from-lagoon to-teal",
    lat: 34, lng: 9, zoom: 6,
    preview: true,
  },
  {
    slug: "india",
    name: "Inde",
    flag: "🇮🇳",
    tagline: "Épices, palais, Himalaya",
    currency: "Roupie (INR)",
    language: "Hindi / Anglais",
    visa: "e-visa requis",
    gradient: "from-sunset to-coral",
    lat: 22, lng: 79, zoom: 4,
    preview: true,
  },
  {
    slug: "senegal",
    name: "Sénégal",
    flag: "🇸🇳",
    tagline: "Téranga, Atlantique, savane",
    currency: "Franc CFA (XOF)",
    language: "Français / Wolof",
    visa: "Exempté 90j (UE)",
    gradient: "from-jungle to-palm",
    lat: 14.5, lng: -14.5, zoom: 6,
    preview: true,
  },
  {
    slug: "spain",
    name: "Espagne",
    flag: "🇪🇸",
    tagline: "Tapas, fiesta, plages",
    currency: "Euro (€)",
    language: "Espagnol",
    visa: "Schengen (UE libre)",
    gradient: "from-gold to-coral",
    lat: 40, lng: -3.7, zoom: 5,
    preview: true,
  },
];

export type City = {
  slug: string;
  country: string;
  name: string;
  emoji: string;
  tagline: string;
  vibe: string;
  gradient: string;
  lat: number;
  lng: number;
  budgetPerDay: { backpacker: string; mid: string; comfort: string };
  neighborhoods: { name: string; desc: string; emoji: string }[];
  practical: { transport: string; payment: string; internet: string; apps: string[] };
};

export const CITIES: City[] = [
  // ============ THAÏLANDE ============
  {
    slug: "bangkok", country: "thailand",
    name: "Bangkok", emoji: "🛺", tagline: "Capitale frénétique",
    vibe: "Street food, marchés de nuit, temples dorés",
    gradient: "from-coral to-sunset",
    lat: 13.7563, lng: 100.5018,
    budgetPerDay: { backpacker: "700฿", mid: "1800฿", comfort: "4000฿+" },
    neighborhoods: [
      { name: "Banglamphu / Khao San", desc: "Backpacker, bars, street food", emoji: "🎒" },
      { name: "Sukhumvit", desc: "Hôtels, BTS, vie nocturne", emoji: "🌆" },
      { name: "Phra Nakhon", desc: "Vieille ville, temples, palais", emoji: "🛕" },
      { name: "Ari", desc: "Hipster, cafés, locaux", emoji: "☕" },
    ],
    practical: {
      transport: "BTS + MRT > taxi. Rabbit Card indispensable. Évite le trafic 16h–19h.",
      payment: "Cash roi en street food. PromptPay & QR partout. Cartes ok en mall.",
      internet: "eSIM Airalo 5GB / 7j ≈ 10€. AIS = meilleur réseau à BKK.",
      apps: ["Grab", "Bolt", "LINE MAN", "Google Translate"],
    },
  },
  {
    slug: "chiang-mai", country: "thailand",
    name: "Chiang Mai", emoji: "🏯", tagline: "Cœur du Nord",
    vibe: "Montagnes, temples, cafés cool",
    gradient: "from-palm to-teal",
    lat: 18.7883, lng: 98.9853,
    budgetPerDay: { backpacker: "550฿", mid: "1400฿", comfort: "3000฿+" },
    neighborhoods: [
      { name: "Old City", desc: "Temples, guesthouses, marché du dimanche", emoji: "🏯" },
      { name: "Nimmanhaemin", desc: "Cafés, boutiques, digital nomads", emoji: "💻" },
      { name: "Santitham", desc: "Local, abordable, foodie", emoji: "🍜" },
    ],
    practical: {
      transport: "Songthaew rouge 30฿. Scooter 200฿/j (permis obligatoire).",
      payment: "Cash partout. ATM TTB sans frais. QR PromptPay en café.",
      internet: "Très bonne fibre. Coworking 200฿/j.",
      apps: ["Grab", "Bolt", "LINE MAN", "Maps.me"],
    },
  },
  {
    slug: "phuket", country: "thailand",
    name: "Phuket", emoji: "🌴", tagline: "Île reine",
    vibe: "Plages, beach clubs, snorkeling",
    gradient: "from-teal to-accent",
    lat: 7.8804, lng: 98.3923,
    budgetPerDay: { backpacker: "900฿", mid: "2500฿", comfort: "6000฿+" },
    neighborhoods: [
      { name: "Phuket Town", desc: "Vieille ville, street art, authentique", emoji: "🎨" },
      { name: "Kata / Karon", desc: "Plages familiales, plus chill que Patong", emoji: "🏖️" },
      { name: "Patong", desc: "Vie nocturne, beach clubs", emoji: "🍹" },
      { name: "Rawai", desc: "Local, fruits de mer, expats", emoji: "🐟" },
    ],
    practical: {
      transport: "Bolt > Grab à Phuket. Mafia taxi très chère, évite.",
      payment: "Cartes ok dans hôtels & restos. Cash pour street food.",
      internet: "True Move excellent sur l'île.",
      apps: ["Bolt", "Grab", "12Go Asia", "Airalo"],
    },
  },
  {
    slug: "krabi", country: "thailand",
    name: "Krabi", emoji: "🪨", tagline: "Karsts & lagons",
    vibe: "Bateaux longue-queue, falaises, Railay",
    gradient: "from-accent to-palm",
    lat: 8.0863, lng: 98.9063,
    budgetPerDay: { backpacker: "700฿", mid: "1900฿", comfort: "4500฿+" },
    neighborhoods: [
      { name: "Ao Nang", desc: "Base touristique, restos, plage", emoji: "🏝️" },
      { name: "Railay", desc: "Accessible bateau, escalade, paradisiaque", emoji: "🧗" },
      { name: "Krabi Town", desc: "Local, marché de nuit, abordable", emoji: "🌃" },
    ],
    practical: {
      transport: "Longtail boat partout. Songthaew Krabi Town ↔ Ao Nang 60฿.",
      payment: "Cash essentiellement. ATM à Ao Nang.",
      internet: "Faible à Railay. Charge tout avant.",
      apps: ["12Go Asia", "Grab", "Maps.me"],
    },
  },
  {
    slug: "koh-samui", country: "thailand",
    name: "Koh Samui", emoji: "🥥", tagline: "Île chill",
    vibe: "Plages dorées, cocos, full moon",
    gradient: "from-gold to-coral",
    lat: 9.512, lng: 100.0136,
    budgetPerDay: { backpacker: "900฿", mid: "2200฿", comfort: "5500฿+" },
    neighborhoods: [
      { name: "Bophut / Fisherman's Village", desc: "Charmant, restos, marché vendredi", emoji: "🐟" },
      { name: "Chaweng", desc: "Plage principale, vie nocturne", emoji: "🌴" },
      { name: "Lamai", desc: "Plus calme, familles, spa", emoji: "🧘" },
      { name: "Maenam", desc: "Local, abordable, plage calme", emoji: "🌊" },
    ],
    practical: {
      transport: "Scooter quasi-obligatoire. Songthaew tour de l'île.",
      payment: "Cartes courantes. Cash pour marchés.",
      internet: "AIS bon. Coworking à Bophut.",
      apps: ["Bolt", "12Go Asia", "Airalo"],
    },
  },
  {
    slug: "pattaya", country: "thailand",
    name: "Pattaya", emoji: "🌅", tagline: "Côte est festive",
    vibe: "Plages, nightlife, parcs d'attractions",
    gradient: "from-sunset to-lagoon",
    lat: 12.9236, lng: 100.8825,
    budgetPerDay: { backpacker: "800฿", mid: "2000฿", comfort: "5000฿+" },
    neighborhoods: [
      { name: "Jomtien", desc: "Plage longue, plus calme, familles", emoji: "🏖️" },
      { name: "Pattaya Beach Road", desc: "Animation centrale, restos, vie nocturne", emoji: "🌃" },
      { name: "Naklua", desc: "Authentique, marchés de poisson, locaux", emoji: "🐟" },
      { name: "Pratumnak Hill", desc: "Calme, vues, Big Buddha", emoji: "🛕" },
    ],
    practical: {
      transport: "Songthaew bleu 10฿ sur Beach Rd ↔ 2nd Rd (boucle). Bolt ok.",
      payment: "Cash dans la rue, cartes en mall (Central Festival, Terminal 21).",
      internet: "AIS / True Move très bons. 4G partout.",
      apps: ["Bolt", "Grab", "Foodpanda", "Agoda"],
    },
  },

  // ============ ALGÉRIE ============
  {
    slug: "alger", country: "algeria",
    name: "Alger", emoji: "⚓", tagline: "Alger la blanche",
    vibe: "Casbah UNESCO, baie magnifique, façades coloniales",
    gradient: "from-teal to-lagoon",
    lat: 36.7538, lng: 3.0588,
    budgetPerDay: { backpacker: "3000 DZD", mid: "8000 DZD", comfort: "20000 DZD+" },
    neighborhoods: [
      { name: "Casbah", desc: "Vieille ville UNESCO, ruelles labyrinthe", emoji: "🕌" },
      { name: "Bab El Oued", desc: "Populaire, vue mer, authentique", emoji: "🌊" },
      { name: "Hydra / El Biar", desc: "Hauteurs chic, cafés, vue baie", emoji: "☕" },
      { name: "Bab Ezzouar", desc: "Moderne, aéroport, malls", emoji: "🏙️" },
    ],
    practical: {
      transport: "Métro propre et fiable. Yassir > taxi de rue. Tramway côtier.",
      payment: "Cash roi (DZD). Carte Edahabia/CIB acceptée en hôtel. Pas de Visa/MC partout — prends du cash.",
      internet: "SIM Mobilis/Djezzy/Ooredoo à l'aéroport (~1000 DZD avec data). 4G correcte.",
      apps: ["Yassir", "Heetch", "TemTem", "Google Translate"],
    },
  },
  {
    slug: "oran", country: "algeria",
    name: "Oran", emoji: "🎶", tagline: "Capitale du raï",
    vibe: "Front de mer, Santa Cruz, ambiance ouest méditerranéen",
    gradient: "from-coral to-gold",
    lat: 35.6971, lng: -0.6308,
    budgetPerDay: { backpacker: "2800 DZD", mid: "7000 DZD", comfort: "18000 DZD+" },
    neighborhoods: [
      { name: "Sidi El Houari", desc: "Vieille ville, charme andalou", emoji: "🏛️" },
      { name: "Front de mer", desc: "Promenade Ibn Badis, cafés vue port", emoji: "⚓" },
      { name: "Murdjadjo / Santa Cruz", desc: "Fort espagnol, vue panoramique", emoji: "🏰" },
      { name: "Aïn El Türck", desc: "Plages à 15 km, ambiance balnéaire", emoji: "🏖️" },
    ],
    practical: {
      transport: "Tramway moderne. Yassir abordable. Bus 30 DZD intra-ville.",
      payment: "Cash partout. Quelques restos prennent CIB. Distrib BNA fiables.",
      internet: "Bonne couverture 4G. Wifi correct dans cafés du centre.",
      apps: ["Yassir", "TemTem", "Booking", "Maps.me"],
    },
  },
  {
    slug: "constantine", country: "algeria",
    name: "Constantine", emoji: "🌉", tagline: "Ville des ponts",
    vibe: "Gorges du Rhumel, ponts vertigineux, médersa",
    gradient: "from-jungle to-teal",
    lat: 36.365, lng: 6.6147,
    budgetPerDay: { backpacker: "2500 DZD", mid: "6500 DZD", comfort: "15000 DZD+" },
    neighborhoods: [
      { name: "Vieille ville (Souika)", desc: "Ruelles ottomanes, marchés", emoji: "🕌" },
      { name: "Sidi M'Cid", desc: "Quartier du célèbre pont suspendu", emoji: "🌉" },
      { name: "Coudiat", desc: "Centre moderne, cafés, hôtels", emoji: "🏨" },
    ],
    practical: {
      transport: "Téléphérique au-dessus des gorges (50 DZD, vue folle). Bus + petits taxis.",
      payment: "Cash essentiellement. Distrib Société Générale Algérie fiables.",
      internet: "4G ok au centre, faible dans les gorges.",
      apps: ["Yassir", "Maps.me", "Google Translate"],
    },
  },
  {
    slug: "annaba", country: "algeria",
    name: "Annaba", emoji: "🏖️", tagline: "Perle de l'Est",
    vibe: "Plages, basilique Saint-Augustin, ruines d'Hippone",
    gradient: "from-lagoon to-jungle",
    lat: 36.9, lng: 7.7667,
    budgetPerDay: { backpacker: "2500 DZD", mid: "6000 DZD", comfort: "15000 DZD+" },
    neighborhoods: [
      { name: "Cours de la Révolution", desc: "Cœur animé, ficus géants, terrasses", emoji: "🌳" },
      { name: "Hippone", desc: "Site romain, basilique Saint-Augustin", emoji: "⛪" },
      { name: "Seraïdi", desc: "Massif Edough, forêt et vue mer", emoji: "🌲" },
      { name: "Plage de Chetaïbi", desc: "Crique sauvage à 1h", emoji: "🏖️" },
    ],
    practical: {
      transport: "Yassir + petits taxis. Bus vers plages 50 DZD.",
      payment: "Cash uniquement hors hôtels.",
      internet: "4G correcte en ville.",
      apps: ["Yassir", "Heetch", "Booking"],
    },
  },
  {
    slug: "tlemcen", country: "algeria",
    name: "Tlemcen", emoji: "🕌", tagline: "Perle du Maghreb",
    vibe: "Patrimoine andalou, mosquées, cascades d'El Ourit",
    gradient: "from-gold to-coral",
    lat: 34.8783, lng: -1.315,
    budgetPerDay: { backpacker: "2300 DZD", mid: "5500 DZD", comfort: "13000 DZD+" },
    neighborhoods: [
      { name: "Centre / Grande Mosquée", desc: "Joyau almoravide du 11e", emoji: "🕌" },
      { name: "Mansourah", desc: "Ruines mérinides, minaret seul", emoji: "🏛️" },
      { name: "El Ourit", desc: "Cascades + téléphérique au plateau", emoji: "💧" },
    ],
    practical: {
      transport: "Téléphérique Tlemcen ↔ plateau Lalla Setti (100 DZD).",
      payment: "Cash exclusivement.",
      internet: "4G ok mais coupures fréquentes en zone touristique.",
      apps: ["Yassir", "Maps.me"],
    },
  },
  {
    slug: "ghardaia", country: "algeria",
    name: "Ghardaïa", emoji: "🏜️", tagline: "Vallée du M'Zab",
    vibe: "Architecture mozabite UNESCO, palmeraies, souk",
    gradient: "from-sunset to-gold",
    lat: 32.4906, lng: 3.6736,
    budgetPerDay: { backpacker: "2500 DZD", mid: "6000 DZD", comfort: "14000 DZD+" },
    neighborhoods: [
      { name: "Vieille ville pentagonale", desc: "Maisons blanches/ocres en spirale", emoji: "🏘️" },
      { name: "Souk de Ghardaïa", desc: "Tapis berbères, dattes Deglet Nour", emoji: "🛍️" },
      { name: "Beni Isguen", desc: "Cité sainte, accès guidé requis", emoji: "🕌" },
    ],
    practical: {
      transport: "Petits taxis 200 DZD intra-ville. Guide local recommandé.",
      payment: "Cash uniquement. Pas d'ATM fiable, fais le plein à Alger.",
      internet: "3G/4G ok, plus lent qu'au nord.",
      apps: ["Maps.me", "Google Translate"],
    },
  },

  // ============ MAROC (preview) ============
  {
    slug: "marrakech", country: "morocco",
    name: "Marrakech", emoji: "🐪", tagline: "Ville rouge",
    vibe: "Médina, souks, riads, Jemaa el-Fna",
    gradient: "from-coral to-gold",
    lat: 31.6295, lng: -7.9811,
    budgetPerDay: { backpacker: "300 MAD", mid: "800 MAD", comfort: "2000 MAD+" },
    neighborhoods: [
      { name: "Médina", desc: "Souks, riads, Jemaa el-Fna", emoji: "🕌" },
      { name: "Guéliz", desc: "Ville nouvelle, restos, cafés", emoji: "☕" },
      { name: "Hivernage", desc: "Hôtels, calme, palmeraie", emoji: "🌴" },
    ],
    practical: {
      transport: "Petit taxi avec compteur. Bus 4 DH.",
      payment: "Cash roi. Cartes ok en hôtels riads chics.",
      internet: "eSIM Inwi/Orange ok. 4G partout en ville.",
      apps: ["inDrive", "Careem", "Glovo", "Booking"],
    },
  },
  {
    slug: "casablanca", country: "morocco",
    name: "Casablanca", emoji: "🌊", tagline: "Capitale économique",
    vibe: "Mosquée Hassan II, Corniche, Art déco",
    gradient: "from-lagoon to-teal",
    lat: 33.5731, lng: -7.5898,
    budgetPerDay: { backpacker: "350 MAD", mid: "900 MAD", comfort: "2200 MAD+" },
    neighborhoods: [
      { name: "Maârif", desc: "Shopping, restos, vie nocturne", emoji: "🛍️" },
      { name: "Corniche / Aïn Diab", desc: "Bord de mer, beach clubs", emoji: "🏖️" },
      { name: "Centre-ville Art déco", desc: "Architecture années 30", emoji: "🏛️" },
    ],
    practical: {
      transport: "Tramway efficace, petits taxis rouges.",
      payment: "Cash + cartes en chaînes. ATM partout.",
      internet: "Excellent 4G/5G.",
      apps: ["inDrive", "Careem", "Glovo"],
    },
  },
  {
    slug: "fes", country: "morocco",
    name: "Fès", emoji: "🕌", tagline: "Capitale spirituelle",
    vibe: "Plus grande médina piétonne au monde, tanneries",
    gradient: "from-gold to-coral",
    lat: 34.0181, lng: -5.0078,
    budgetPerDay: { backpacker: "280 MAD", mid: "750 MAD", comfort: "1800 MAD+" },
    neighborhoods: [
      { name: "Fès el-Bali", desc: "Médina UNESCO, dédale 9000 ruelles", emoji: "🌀" },
      { name: "Ville nouvelle", desc: "Cafés, restos modernes", emoji: "☕" },
    ],
    practical: {
      transport: "Petit taxi rouge avec compteur. Médina = à pied.",
      payment: "Cash. Cartes en riads haut de gamme.",
      internet: "4G correcte. eSIM Inwi recommandée.",
      apps: ["Careem", "inDrive", "Maps.me"],
    },
  },
  {
    slug: "chefchaouen", country: "morocco",
    name: "Chefchaouen", emoji: "💙", tagline: "Perle bleue du Rif",
    vibe: "Ruelles bleues, montagne, ambiance hippie",
    gradient: "from-lagoon to-teal",
    lat: 35.1715, lng: -5.2696,
    budgetPerDay: { backpacker: "250 MAD", mid: "650 MAD", comfort: "1500 MAD+" },
    neighborhoods: [
      { name: "Médina bleue", desc: "Place Outa el Hammam, photos", emoji: "📸" },
      { name: "Ras El Maa", desc: "Cascade et lavoir traditionnel", emoji: "💧" },
    ],
    practical: {
      transport: "Tout à pied. Grand taxi pour rejoindre Tanger.",
      payment: "Cash uniquement dans la médina.",
      internet: "4G ok mais réseau parfois faible.",
      apps: ["Maps.me", "Booking"],
    },
  },
  {
    slug: "essaouira", country: "morocco",
    name: "Essaouira", emoji: "🌬️", tagline: "Cité des alizés",
    vibe: "Port de pêche, remparts, surf, gnaoua",
    gradient: "from-lagoon to-coral",
    lat: 31.5085, lng: -9.7595,
    budgetPerDay: { backpacker: "280 MAD", mid: "700 MAD", comfort: "1700 MAD+" },
    neighborhoods: [
      { name: "Médina fortifiée", desc: "Souks, galeries d'art, riads", emoji: "🏰" },
      { name: "Plage / Port", desc: "Kitesurf, poissons grillés", emoji: "🐟" },
    ],
    practical: {
      transport: "Tout à pied. CTM/Supratours depuis Marrakech (3h).",
      payment: "Cash + cartes en restos touristiques.",
      internet: "4G correcte.",
      apps: ["CTM", "Booking", "Maps.me"],
    },
  },

  // ============ TURQUIE (preview) ============
  {
    slug: "istanbul", country: "turkey",
    name: "Istanbul", emoji: "🕌", tagline: "Pont entre les continents",
    vibe: "Sainte-Sophie, Bosphore, bazars, ferries",
    gradient: "from-sunset to-coral",
    lat: 41.0082, lng: 28.9784,
    budgetPerDay: { backpacker: "700 TL", mid: "1800 TL", comfort: "4500 TL+" },
    neighborhoods: [
      { name: "Sultanahmet", desc: "Hippodrome, monuments majeurs", emoji: "🕌" },
      { name: "Beyoğlu / Karaköy", desc: "Galata, bars, restos branchés", emoji: "🎨" },
      { name: "Kadıköy", desc: "Côté asiatique, marché, hipster", emoji: "🍜" },
    ],
    practical: {
      transport: "Istanbulkart obligatoire (métro, bus, ferry). Bolt ok.",
      payment: "Carte partout. Cash utile en marchés.",
      internet: "eSIM Airalo dispo. 4G excellente.",
      apps: ["BiTaksi", "Bolt", "Yemeksepeti", "Maps.me"],
    },
  },
  {
    slug: "cappadocia", country: "turkey",
    name: "Cappadoce", emoji: "🎈", tagline: "Vallées de tuf",
    vibe: "Montgolfières, cités souterraines, paysages lunaires",
    gradient: "from-gold to-coral",
    lat: 38.6431, lng: 34.8289,
    budgetPerDay: { backpacker: "800 TL", mid: "2000 TL", comfort: "5000 TL+" },
    neighborhoods: [
      { name: "Göreme", desc: "Base touristique, hôtels troglos", emoji: "🏠" },
      { name: "Üçhisar", desc: "Plus calme, vue château", emoji: "🏰" },
    ],
    practical: {
      transport: "Voiture/scooter conseillé. Bus dolmuş entre villages.",
      payment: "Cash + cartes acceptées dans hôtels.",
      internet: "4G correcte dans Göreme.",
      apps: ["Booking", "Maps.me"],
    },
  },
  {
    slug: "antalya", country: "turkey",
    name: "Antalya", emoji: "🏖️", tagline: "Riviera turque",
    vibe: "Plages, vieille ville Kaleiçi, ruines lyciennes",
    gradient: "from-lagoon to-teal",
    lat: 36.8969, lng: 30.7133,
    budgetPerDay: { backpacker: "650 TL", mid: "1700 TL", comfort: "4000 TL+" },
    neighborhoods: [
      { name: "Kaleiçi", desc: "Vieille ville ottomane, port", emoji: "⛵" },
      { name: "Konyaaltı", desc: "Grande plage, palmiers", emoji: "🌴" },
      { name: "Lara", desc: "Hôtels resorts, plage de sable", emoji: "🏨" },
    ],
    practical: {
      transport: "Tramway centre + bus. BiTaksi pour la nuit.",
      payment: "Cartes partout. Cash en bazars.",
      internet: "4G excellente.",
      apps: ["BiTaksi", "Bolt", "Yemeksepeti"],
    },
  },
  {
    slug: "izmir", country: "turkey",
    name: "Izmir", emoji: "🌊", tagline: "Perle égéenne",
    vibe: "Côte égéenne, Éphèse, ambiance détendue",
    gradient: "from-lagoon to-coral",
    lat: 38.4237, lng: 27.1428,
    budgetPerDay: { backpacker: "600 TL", mid: "1600 TL", comfort: "3800 TL+" },
    neighborhoods: [
      { name: "Alsancak", desc: "Bars, restos, front de mer", emoji: "🍷" },
      { name: "Konak", desc: "Tour horloge, bazar Kemeraltı", emoji: "🕰️" },
    ],
    practical: {
      transport: "Métro + ferry baie. Bolt facile.",
      payment: "Cartes partout.",
      internet: "4G top.",
      apps: ["Bolt", "BiTaksi", "Yemeksepeti"],
    },
  },
  {
    slug: "bodrum", country: "turkey",
    name: "Bodrum", emoji: "⛵", tagline: "Saint-Tropez turc",
    vibe: "Marinas, beach clubs, villages blancs",
    gradient: "from-sunset to-coral",
    lat: 37.0344, lng: 27.4305,
    budgetPerDay: { backpacker: "700 TL", mid: "2000 TL", comfort: "5500 TL+" },
    neighborhoods: [
      { name: "Bodrum centre", desc: "Château, port, vie nocturne", emoji: "🏰" },
      { name: "Yalıkavak", desc: "Marina chic, beach clubs", emoji: "🛥️" },
    ],
    practical: {
      transport: "Dolmuş entre villages. Voiture conseillée.",
      payment: "Cartes partout.",
      internet: "4G correcte.",
      apps: ["Bolt", "Booking"],
    },
  },



  // ============ INDONÉSIE (preview) ============
  {
    slug: "bali", country: "indonesia",
    name: "Bali", emoji: "🌺", tagline: "Île des dieux",
    vibe: "Rizières, temples, surf, beach clubs",
    gradient: "from-palm to-jungle",
    lat: -8.4095, lng: 115.1889,
    budgetPerDay: { backpacker: "400k IDR", mid: "1M IDR", comfort: "2.5M IDR+" },
    neighborhoods: [
      { name: "Canggu", desc: "Surf, brunch, digital nomads", emoji: "🏄" },
      { name: "Ubud", desc: "Yoga, jungle, rizières", emoji: "🌾" },
      { name: "Uluwatu", desc: "Falaises, sunset, beach clubs", emoji: "🌅" },
    ],
    practical: {
      transport: "Scooter (50k IDR/j). Grab/Gojek ok. Évite taxis blueBird truqués.",
      payment: "Cash + cartes en zones touristiques.",
      internet: "eSIM Airalo. 4G correcte.",
      apps: ["Gojek", "Grab", "Bolt", "Booking"],
    },
  },
  {
    slug: "jakarta", country: "indonesia",
    name: "Jakarta", emoji: "🌃", tagline: "Mégalopole",
    vibe: "Capitale tentaculaire, malls, vie nocturne",
    gradient: "from-jungle to-teal",
    lat: -6.2088, lng: 106.8456,
    budgetPerDay: { backpacker: "350k IDR", mid: "900k IDR", comfort: "2M IDR+" },
    neighborhoods: [
      { name: "Menteng", desc: "Hôtels, ambassades, calme", emoji: "🏨" },
      { name: "Kemang", desc: "Restos, bars, expats", emoji: "🍹" },
    ],
    practical: {
      transport: "MRT moderne, Gojek/Grab obligatoires (trafic).",
      payment: "Cartes + e-wallet Gopay/OVO.",
      internet: "4G très bonne.",
      apps: ["Gojek", "Grab", "Traveloka"],
    },
  },
  {
    slug: "yogyakarta", country: "indonesia",
    name: "Yogyakarta", emoji: "🛕", tagline: "Cœur culturel de Java",
    vibe: "Borobudur, Prambanan, batik, palais du Sultan",
    gradient: "from-gold to-coral",
    lat: -7.7956, lng: 110.3695,
    budgetPerDay: { backpacker: "300k IDR", mid: "750k IDR", comfort: "1.8M IDR+" },
    neighborhoods: [
      { name: "Malioboro", desc: "Rue mythique, batik, food", emoji: "🛍️" },
      { name: "Prawirotaman", desc: "Hôtels, cafés expats", emoji: "☕" },
    ],
    practical: {
      transport: "Gojek/Grab moto. Scooter loué pour temples.",
      payment: "Cash. Cartes en chaînes.",
      internet: "4G très bonne.",
      apps: ["Gojek", "Grab", "Traveloka"],
    },
  },
  {
    slug: "lombok", country: "indonesia",
    name: "Lombok", emoji: "🏝️", tagline: "Voisine sauvage de Bali",
    vibe: "Plages désertes, surf, Mont Rinjani, Gilis",
    gradient: "from-lagoon to-palm",
    lat: -8.6500, lng: 116.3242,
    budgetPerDay: { backpacker: "350k IDR", mid: "900k IDR", comfort: "2.2M IDR+" },
    neighborhoods: [
      { name: "Kuta Lombok", desc: "Surf, plages turquoise", emoji: "🏄" },
      { name: "Gili Trawangan", desc: "Île festive, snorkel", emoji: "🐠" },
      { name: "Senggigi", desc: "Côte ouest, calme", emoji: "🌅" },
    ],
    practical: {
      transport: "Scooter indispensable. Ferry pour Gilis.",
      payment: "Cash sur les Gilis (pas d'ATM fiables).",
      internet: "4G ok côte ouest, faible Rinjani.",
      apps: ["Gojek", "Grab", "Booking"],
    },
  },



  // ============ VIETNAM (preview) ============
  {
    slug: "hanoi", country: "vietnam",
    name: "Hanoï", emoji: "🍜", tagline: "Vieille capitale",
    vibe: "Vieux quartier, pho, lac Hoan Kiem",
    gradient: "from-jungle to-palm",
    lat: 21.0285, lng: 105.8542,
    budgetPerDay: { backpacker: "400k VND", mid: "1M VND", comfort: "2.5M VND+" },
    neighborhoods: [
      { name: "Vieux quartier", desc: "36 rues des corporations", emoji: "🏮" },
      { name: "Tay Ho", desc: "Lac de l'Ouest, expats, calme", emoji: "🌊" },
    ],
    practical: {
      transport: "Grab (moto + voiture). Marche pour le vieux quartier.",
      payment: "Cash roi. Cartes en hôtels.",
      internet: "Viettel 4G excellente et pas chère.",
      apps: ["Grab", "Be", "Booking", "12Go Asia"],
    },
  },
  {
    slug: "ho-chi-minh", country: "vietnam",
    name: "Hô-Chi-Minh", emoji: "🛵", tagline: "Saïgon vivante",
    vibe: "Effervescence, scooters, gratte-ciels",
    gradient: "from-coral to-sunset",
    lat: 10.8231, lng: 106.6297,
    budgetPerDay: { backpacker: "450k VND", mid: "1.2M VND", comfort: "3M VND+" },
    neighborhoods: [
      { name: "District 1", desc: "Centre, hôtels, restos", emoji: "🌆" },
      { name: "District 3", desc: "Plus local, foodie", emoji: "🍲" },
    ],
    practical: {
      transport: "Grab moto = vie sauvée vs trafic.",
      payment: "Cash + cartes en chaînes.",
      internet: "Viettel/Mobifone 4G top.",
      apps: ["Grab", "Be", "ShopeeFood"],
    },
  },
  {
    slug: "hoi-an", country: "vietnam",
    name: "Hội An", emoji: "🏮", tagline: "Ville aux lanternes",
    vibe: "Vieille ville UNESCO, tailleurs, plage An Bang",
    gradient: "from-gold to-coral",
    lat: 15.8801, lng: 108.3380,
    budgetPerDay: { backpacker: "350k VND", mid: "900k VND", comfort: "2.2M VND+" },
    neighborhoods: [
      { name: "Vieille ville", desc: "Lanternes, pont japonais", emoji: "🏮" },
      { name: "An Bang", desc: "Plage, cafés, surf léger", emoji: "🏖️" },
    ],
    practical: {
      transport: "Vélo gratuit dans hôtels. Grab moto.",
      payment: "Cash + cartes en restos touristiques.",
      internet: "4G excellente.",
      apps: ["Grab", "Booking", "12Go Asia"],
    },
  },
  {
    slug: "da-nang", country: "vietnam",
    name: "Đà Nẵng", emoji: "🌉", tagline: "Plage et pont du dragon",
    vibe: "My Khe Beach, Ba Na Hills, gastronomie centre",
    gradient: "from-lagoon to-teal",
    lat: 16.0544, lng: 108.2022,
    budgetPerDay: { backpacker: "400k VND", mid: "1M VND", comfort: "2.5M VND+" },
    neighborhoods: [
      { name: "My An / My Khe", desc: "Plage, hôtels, expats", emoji: "🏖️" },
      { name: "Han River", desc: "Pont du dragon, vie nocturne", emoji: "🐉" },
    ],
    practical: {
      transport: "Grab partout. Scooter pour Hai Van Pass.",
      payment: "Cash + cartes en chaînes.",
      internet: "Viettel 4G top.",
      apps: ["Grab", "Be", "Booking"],
    },
  },
  {
    slug: "ha-long", country: "vietnam",
    name: "Baie d'Ha Long", emoji: "⛰️", tagline: "Karsts émeraudes",
    vibe: "Croisières, kayak, grottes, jonques",
    gradient: "from-jungle to-lagoon",
    lat: 20.9101, lng: 107.1839,
    budgetPerDay: { backpacker: "1.5M VND (croisière)", mid: "3M VND", comfort: "8M VND+" },
    neighborhoods: [
      { name: "Bai Chay", desc: "Port d'embarquement, hôtels", emoji: "⛵" },
      { name: "Cat Ba", desc: "Île, base alternative moins chère", emoji: "🏝️" },
    ],
    practical: {
      transport: "Bus/limousine depuis Hanoi (2h30 autoroute).",
      payment: "Cash. Croisières prépayées en ligne.",
      internet: "4G correcte à terre, faible en mer.",
      apps: ["12Go Asia", "Booking", "Klook"],
    },
  },

  // ============ ÉGYPTE (preview) ============
  {
    slug: "le-caire", country: "egypt",
    name: "Le Caire", emoji: "🐫", tagline: "Mère du monde",
    vibe: "Pyramides, Nil, bazars, musée",
    gradient: "from-gold to-sunset",
    lat: 30.0444, lng: 31.2357,
    budgetPerDay: { backpacker: "500 EGP", mid: "1500 EGP", comfort: "4000 EGP+" },
    neighborhoods: [
      { name: "Zamalek", desc: "Île chic, expats, restos", emoji: "🌴" },
      { name: "Vieux Caire", desc: "Coptes, citadelle, Khan el-Khalili", emoji: "🕌" },
      { name: "Gizeh", desc: "Plateau des pyramides", emoji: "🔺" },
    ],
    practical: {
      transport: "Uber > taxi blanc. Métro 5 EGP imbattable.",
      payment: "Cash. ATM ok mais frais.",
      internet: "Vodafone SIM ~200 EGP avec data.",
      apps: ["Uber", "Careem", "Talabat", "Maps.me"],
    },
  },
  {
    slug: "louxor", country: "egypt",
    name: "Louxor", emoji: "🏛️", tagline: "Plus grand musée à ciel ouvert",
    vibe: "Karnak, Vallée des Rois, Nil, felouques",
    gradient: "from-gold to-coral",
    lat: 25.6872, lng: 32.6396,
    budgetPerDay: { backpacker: "400 EGP", mid: "1200 EGP", comfort: "3500 EGP+" },
    neighborhoods: [
      { name: "Rive Est", desc: "Karnak, Louxor, hôtels Nil", emoji: "🌅" },
      { name: "Rive Ouest", desc: "Vallée des Rois, Memnon", emoji: "👑" },
    ],
    practical: {
      transport: "Calèche, ferry public 5 EGP, Uber limité.",
      payment: "Cash uniquement souvent.",
      internet: "4G correcte centre, faible nécropoles.",
      apps: ["Uber", "Maps.me", "Booking"],
    },
  },
  {
    slug: "hurghada", country: "egypt",
    name: "Hurghada", emoji: "🤿", tagline: "Mer Rouge plongée",
    vibe: "Récifs coralliens, resorts, kitesurf",
    gradient: "from-lagoon to-teal",
    lat: 27.2579, lng: 33.8116,
    budgetPerDay: { backpacker: "500 EGP", mid: "1400 EGP", comfort: "4000 EGP+" },
    neighborhoods: [
      { name: "Sahl Hasheesh", desc: "Resorts haut de gamme", emoji: "🏨" },
      { name: "El Dahar", desc: "Vieille ville, vie locale", emoji: "🕌" },
    ],
    practical: {
      transport: "Microbus 5 EGP, Uber peu présent. Taxis à négocier.",
      payment: "Cash + cartes dans resorts.",
      internet: "4G correcte.",
      apps: ["Booking", "Maps.me", "Talabat"],
    },
  },
  {
    slug: "alexandrie", country: "egypt",
    name: "Alexandrie", emoji: "📚", tagline: "Cité méditerranéenne",
    vibe: "Bibliotheca, citadelle Qaitbay, corniche",
    gradient: "from-lagoon to-coral",
    lat: 31.2001, lng: 29.9187,
    budgetPerDay: { backpacker: "450 EGP", mid: "1300 EGP", comfort: "3500 EGP+" },
    neighborhoods: [
      { name: "Corniche", desc: "Front de mer, restos poissons", emoji: "🐟" },
      { name: "Centre-ville", desc: "Architecture coloniale", emoji: "🏛️" },
    ],
    practical: {
      transport: "Tramway historique, Uber dispo, microbus.",
      payment: "Cash + cartes en chaînes.",
      internet: "4G très bonne.",
      apps: ["Uber", "Careem", "Talabat"],
    },
  },

  // ============ TUNISIE (preview) ============
  {
    slug: "tunis", country: "tunisia",
    name: "Tunis", emoji: "🕌", tagline: "Médina & Carthage",
    vibe: "Médina UNESCO, Sidi Bou Saïd, ruines romaines",
    gradient: "from-lagoon to-teal",
    lat: 36.8065, lng: 10.1815,
    budgetPerDay: { backpacker: "60 TND", mid: "160 TND", comfort: "400 TND+" },
    neighborhoods: [
      { name: "Médina", desc: "Souks, Zitouna, ruelles ottomanes", emoji: "🕌" },
      { name: "Sidi Bou Saïd", desc: "Village bleu et blanc face à la mer", emoji: "💙" },
      { name: "La Marsa / Gammarth", desc: "Plages, cafés branchés", emoji: "🏖️" },
    ],
    practical: {
      transport: "Bolt à Tunis. Métro léger (TGM) vers Carthage et Marsa.",
      payment: "Cash roi. CB ok en hôtels/grandes surfaces. ATM partout.",
      internet: "eSIM limitée — SIM Ooredoo/Orange à l'aéroport (~20 TND).",
      apps: ["Bolt", "Glovo", "Booking", "Google Translate"],
    },
  },
  {
    slug: "djerba", country: "tunisia",
    name: "Djerba", emoji: "🏝️", tagline: "Île douce du Sud",
    vibe: "Plages, synagogue Ghriba, street art à Erriadh",
    gradient: "from-gold to-coral",
    lat: 33.8076, lng: 10.8451,
    budgetPerDay: { backpacker: "70 TND", mid: "180 TND", comfort: "450 TND+" },
    neighborhoods: [
      { name: "Houmt Souk", desc: "Capitale, marchés, restos de poisson", emoji: "🐟" },
      { name: "Erriadh (Djerbahood)", desc: "Village peint par 150 street artistes", emoji: "🎨" },
      { name: "Zone touristique", desc: "Resorts, plages de sable fin", emoji: "🌴" },
    ],
    practical: {
      transport: "Louhage (taxi collectif) ou voiture de location.",
      payment: "Cash. Hôtels acceptent CB.",
      internet: "4G correcte en ville, plus faible côté plages sud.",
      apps: ["Bolt", "Booking", "Maps.me"],
    },
  },
  {
    slug: "sousse", country: "tunisia",
    name: "Sousse", emoji: "🏖️", tagline: "Perle du Sahel",
    vibe: "Médina UNESCO, plages, vie nocturne à Port El Kantaoui",
    gradient: "from-coral to-sunset",
    lat: 35.8256, lng: 10.6369,
    budgetPerDay: { backpacker: "55 TND", mid: "150 TND", comfort: "380 TND+" },
    neighborhoods: [
      { name: "Médina", desc: "Ribat, Grande Mosquée, souks", emoji: "🕌" },
      { name: "Boujaffar", desc: "Front de mer, plage centrale", emoji: "🌊" },
      { name: "Port El Kantaoui", desc: "Marina, restos, vie nocturne", emoji: "⛵" },
    ],
    practical: {
      transport: "Bolt fiable. Métro du Sahel vers Monastir/Mahdia.",
      payment: "Cash roi. CB en hôtels.",
      internet: "4G correcte. SIM Ooredoo recommandée.",
      apps: ["Bolt", "Glovo", "Booking"],
    },
  },
  {
    slug: "hammamet", country: "tunisia",
    name: "Hammamet", emoji: "🌴", tagline: "Station balnéaire chic",
    vibe: "Plages fines, Yasmine Hammamet, médina paisible",
    gradient: "from-lagoon to-palm",
    lat: 36.4, lng: 10.6167,
    budgetPerDay: { backpacker: "60 TND", mid: "170 TND", comfort: "420 TND+" },
    neighborhoods: [
      { name: "Vieille ville", desc: "Médina fortifiée face à la mer", emoji: "🏰" },
      { name: "Yasmine Hammamet", desc: "Marina moderne, resorts", emoji: "⛵" },
      { name: "Plage Nord", desc: "Sable fin, hôtels all-inclusive", emoji: "🏖️" },
    ],
    practical: {
      transport: "Taxis jaunes au compteur. Louage vers Tunis (1h).",
      payment: "Cash + CB en zone touristique.",
      internet: "4G très correcte.",
      apps: ["Bolt", "Booking", "Maps.me"],
    },
  },

  // ============ INDE (preview) ============
  {
    slug: "delhi", country: "india",
    name: "Delhi", emoji: "🛺", tagline: "Capitale chaotique",
    vibe: "Old Delhi, Fort Rouge, contrastes XXL",
    gradient: "from-sunset to-coral",
    lat: 28.6139, lng: 77.209,
    budgetPerDay: { backpacker: "1500 INR", mid: "4000 INR", comfort: "10000 INR+" },
    neighborhoods: [
      { name: "Old Delhi", desc: "Chandni Chowk, Jama Masjid, street food", emoji: "🍛" },
      { name: "Connaught Place", desc: "Centre colonial, restos, shopping", emoji: "🛍️" },
      { name: "Hauz Khas", desc: "Lac, ruines, cafés branchés", emoji: "☕" },
    ],
    practical: {
      transport: "Métro Delhi excellent. Uber/Ola partout. Évite tuk-tuks sans compteur.",
      payment: "UPI roi (Paytm/PhonePe). Cash pour rickshaws. CB en mall.",
      internet: "Airtel/Jio SIM ~500 INR avec passeport. 4G ultra rapide.",
      apps: ["Uber", "Ola", "Zomato", "Swiggy", "IRCTC"],
    },
  },
  {
    slug: "goa", country: "india",
    name: "Goa", emoji: "🏖️", tagline: "Plages et héritage portugais",
    vibe: "Plages, marchés hippies, églises baroques",
    gradient: "from-palm to-jungle",
    lat: 15.2993, lng: 74.124,
    budgetPerDay: { backpacker: "1200 INR", mid: "3500 INR", comfort: "9000 INR+" },
    neighborhoods: [
      { name: "Nord (Anjuna, Vagator)", desc: "Vie nocturne, marchés hippies", emoji: "🎵" },
      { name: "Sud (Palolem, Agonda)", desc: "Plages calmes, familles", emoji: "🌴" },
      { name: "Panjim", desc: "Vieille ville Latin Quarter portugais", emoji: "⛪" },
    ],
    practical: {
      transport: "Scooter quasi indispensable (~400 INR/j). GoaMiles app pour taxi.",
      payment: "Cash + UPI. Shacks acceptent rarement la CB.",
      internet: "Jio fiable. Coworkings à Anjuna/Assagao.",
      apps: ["GoaMiles", "Uber", "Zomato", "Airalo"],
    },
  },
  {
    slug: "mumbai", country: "india",
    name: "Mumbai", emoji: "🌆", tagline: "Bombay, capitale économique",
    vibe: "Gateway of India, Bollywood, marchés et bord de mer",
    gradient: "from-coral to-sunset",
    lat: 19.076, lng: 72.8777,
    budgetPerDay: { backpacker: "1800 INR", mid: "5000 INR", comfort: "12000 INR+" },
    neighborhoods: [
      { name: "Colaba / Fort", desc: "Gateway of India, cafés coloniaux", emoji: "🏛️" },
      { name: "Bandra", desc: "Branché, cafés, Bollywood stars", emoji: "🎬" },
      { name: "Marine Drive", desc: "Promenade en arc face à la mer", emoji: "🌅" },
    ],
    practical: {
      transport: "Train local rapide mais bondé. Uber/Ola partout. Métro en extension.",
      payment: "UPI roi. CB en mall et hôtels.",
      internet: "Jio/Airtel 4G excellent.",
      apps: ["Uber", "Ola", "Zomato", "Mumbai Local"],
    },
  },
  {
    slug: "jaipur", country: "india",
    name: "Jaipur", emoji: "🐘", tagline: "Ville rose du Rajasthan",
    vibe: "Palais des Vents, forts, bazars colorés",
    gradient: "from-sunset to-gold",
    lat: 26.9124, lng: 75.7873,
    budgetPerDay: { backpacker: "1200 INR", mid: "3500 INR", comfort: "9000 INR+" },
    neighborhoods: [
      { name: "Old City (Pink City)", desc: "Hawa Mahal, City Palace, bazars", emoji: "🏯" },
      { name: "Amer", desc: "Fort majestueux à 11 km", emoji: "🏰" },
      { name: "Bani Park", desc: "Quartier calme, guesthouses", emoji: "🏡" },
    ],
    practical: {
      transport: "Uber/Ola fiables. Tuk-tuk négocier avant.",
      payment: "Cash + UPI. CB en hôtels.",
      internet: "4G très bonne.",
      apps: ["Uber", "Ola", "Zomato", "IRCTC"],
    },
  },
  {
    slug: "agra", country: "india",
    name: "Agra", emoji: "🕌", tagline: "Le Taj Mahal",
    vibe: "Taj Mahal au lever du soleil, Fort Rouge, héritage moghol",
    gradient: "from-gold to-coral",
    lat: 27.1767, lng: 78.0081,
    budgetPerDay: { backpacker: "1000 INR", mid: "3000 INR", comfort: "8000 INR+" },
    neighborhoods: [
      { name: "Taj Ganj", desc: "Près du Taj Mahal, guesthouses", emoji: "🌅" },
      { name: "Sadar Bazaar", desc: "Restos, shopping, vie locale", emoji: "🛍️" },
      { name: "Fatehpur Sikri", desc: "Cité moghole abandonnée à 40 km", emoji: "🏛️" },
    ],
    practical: {
      transport: "Train rapide Gatimaan depuis Delhi (1h40). Uber en ville.",
      payment: "Cash recommandé. UPI en hôtels.",
      internet: "4G correcte au centre.",
      apps: ["Uber", "IRCTC", "Zomato"],
    },
  },

  // ============ SÉNÉGAL (preview) ============
  {
    slug: "dakar", country: "senegal",
    name: "Dakar", emoji: "🌊", tagline: "Capitale atlantique",
    vibe: "Île de Gorée, marchés colorés, scène musicale",
    gradient: "from-jungle to-palm",
    lat: 14.7167, lng: -17.4677,
    budgetPerDay: { backpacker: "15000 XOF", mid: "40000 XOF", comfort: "100000 XOF+" },
    neighborhoods: [
      { name: "Plateau", desc: "Centre administratif, marchés, ferry Gorée", emoji: "🏛️" },
      { name: "Almadies", desc: "Plages, restos, vie nocturne expat", emoji: "🍹" },
      { name: "Médina", desc: "Populaire, authentique, marché Tilène", emoji: "🛍️" },
      { name: "Île de Gorée", desc: "Mémoire de l'esclavage, ferry 20 min", emoji: "⛴️" },
    ],
    practical: {
      transport: "Yango/Heetch fiables. Cars rapides locaux pour l'expérience.",
      payment: "Cash XOF roi. Orange Money omniprésent. CB en hôtels/grandes surfaces.",
      internet: "Orange/Free SIM à l'aéroport. 4G très correcte.",
      apps: ["Yango", "Heetch", "Orange Money", "Maps.me"],
    },
  },
  {
    slug: "saint-louis", country: "senegal",
    name: "Saint-Louis", emoji: "🎷", tagline: "Ancienne capitale coloniale",
    vibe: "Île UNESCO, festival jazz, langue de Barbarie",
    gradient: "from-gold to-sunset",
    lat: 16.0179, lng: -16.4896,
    budgetPerDay: { backpacker: "12000 XOF", mid: "30000 XOF", comfort: "80000 XOF+" },
    neighborhoods: [
      { name: "Île de Saint-Louis", desc: "Maisons coloniales, ponts, UNESCO", emoji: "🌉" },
      { name: "Langue de Barbarie", desc: "Village de pêcheurs, plage", emoji: "🎣" },
      { name: "Sor", desc: "Continent, marché, vie locale", emoji: "🛒" },
    ],
    practical: {
      transport: "Calèche dans l'île. Taxi pour le parc national.",
      payment: "Cash quasi exclusivement.",
      internet: "4G ok en ville, faible dans le parc.",
      apps: ["Maps.me", "Booking", "Orange Money"],
    },
  },
  {
    slug: "saly", country: "senegal",
    name: "Saly", emoji: "🌴", tagline: "Station balnéaire de la Petite Côte",
    vibe: "Plages, hôtels-clubs, pêche, ambiance détente",
    gradient: "from-gold to-coral",
    lat: 14.4419, lng: -17.0086,
    budgetPerDay: { backpacker: "13000 XOF", mid: "35000 XOF", comfort: "90000 XOF+" },
    neighborhoods: [
      { name: "Saly Portudal", desc: "Cœur touristique, resorts, plage", emoji: "🏖️" },
      { name: "Saly Niakh Niakhal", desc: "Plus calme, villas et locations", emoji: "🏡" },
      { name: "Mbour", desc: "Marché aux poissons à 10 min", emoji: "🐟" },
    ],
    practical: {
      transport: "Taxis locaux. Yango limité hors Dakar. Loue une voiture.",
      payment: "Cash XOF. Hôtels acceptent CB.",
      internet: "4G correcte en centre, faible sur les plages.",
      apps: ["Yango", "Booking", "Orange Money"],
    },
  },



  // ============ ESPAGNE (preview) ============
  {
    slug: "barcelona", country: "spain",
    name: "Barcelone", emoji: "🏛️", tagline: "Gaudí & Méditerranée",
    vibe: "Sagrada Família, tapas, plages urbaines",
    gradient: "from-gold to-coral",
    lat: 41.3851, lng: 2.1734,
    budgetPerDay: { backpacker: "50€", mid: "120€", comfort: "250€+" },
    neighborhoods: [
      { name: "Gothic / El Born", desc: "Vieille ville médiévale, bars à tapas", emoji: "🍷" },
      { name: "Eixample", desc: "Gaudí, shopping, restos chics", emoji: "🏛️" },
      { name: "Gràcia", desc: "Bohème, places animées, locaux", emoji: "🎭" },
      { name: "Barceloneta", desc: "Plage, paellas, vibe estivale", emoji: "🏖️" },
    ],
    practical: {
      transport: "Métro TMB excellent. T-casual 10 trajets ~12€.",
      payment: "CB acceptée partout (sans contact). Cash rarement nécessaire.",
      internet: "eSIM Airalo/Orange impeccable. 5G partout.",
      apps: ["TMB", "Cabify", "Free Now", "ElTenedor"],
    },
  },
  {
    slug: "madrid", country: "spain",
    name: "Madrid", emoji: "🍷", tagline: "Capitale festive",
    vibe: "Prado, tapas, terrazas, nightlife XXL",
    gradient: "from-coral to-sunset",
    lat: 40.4168, lng: -3.7038,
    budgetPerDay: { backpacker: "45€", mid: "110€", comfort: "230€+" },
    neighborhoods: [
      { name: "Sol / Centro", desc: "Cœur touristique, Plaza Mayor", emoji: "📍" },
      { name: "La Latina", desc: "Tapas du dimanche, El Rastro", emoji: "🍤" },
      { name: "Malasaña", desc: "Branchée, bars indie, vintage", emoji: "🎸" },
      { name: "Chueca", desc: "LGBT-friendly, restos, animation", emoji: "🌈" },
    ],
    practical: {
      transport: "Métro Madrid très fiable. Abono touristique 1-7j.",
      payment: "CB sans contact partout. Bizum entre locaux.",
      internet: "Réseau parfait. eSIM Airalo nickel.",
      apps: ["Metro Madrid", "Cabify", "Free Now", "ElTenedor"],
    },
  },
  {
    slug: "sevilla", country: "spain",
    name: "Séville", emoji: "💃", tagline: "Andalousie passionnée",
    vibe: "Flamenco, Alcázar, orangers et patios",
    gradient: "from-sunset to-gold",
    lat: 37.3891, lng: -5.9845,
    budgetPerDay: { backpacker: "40€", mid: "100€", comfort: "220€+" },
    neighborhoods: [
      { name: "Santa Cruz", desc: "Ancien quartier juif, ruelles fleuries", emoji: "🌺" },
      { name: "Triana", desc: "Berceau du flamenco, tapas authentiques", emoji: "💃" },
      { name: "Alameda", desc: "Bohème, bars nocturnes", emoji: "🍻" },
    ],
    practical: {
      transport: "Tout à pied. Métro 1 ligne. Vélos Sevici.",
      payment: "CB partout. Cash pour petits bars.",
      internet: "5G excellent.",
      apps: ["Cabify", "Sevici", "ElTenedor"],
    },
  },
  {
    slug: "valencia", country: "spain",
    name: "Valence", emoji: "🍊", tagline: "Paella & Cité des Arts",
    vibe: "Cité des Arts et des Sciences, plage Malvarrosa, paella authentique",
    gradient: "from-palm to-gold",
    lat: 39.4699, lng: -0.3763,
    budgetPerDay: { backpacker: "40€", mid: "100€", comfort: "210€+" },
    neighborhoods: [
      { name: "Ciutat Vella", desc: "Vieille ville, cathédrale, Mercado Central", emoji: "🏛️" },
      { name: "Ruzafa", desc: "Hipster, bars, street art", emoji: "🎨" },
      { name: "Malvarrosa", desc: "Plage urbaine, paellas en bord de mer", emoji: "🏖️" },
    ],
    practical: {
      transport: "Métro + Valenbisi (vélos). Tout accessible à pied/vélo.",
      payment: "CB sans contact partout.",
      internet: "5G excellent.",
      apps: ["Valenbisi", "Cabify", "EMT Valencia", "ElTenedor"],
    },
  },
  {
    slug: "granada", country: "spain",
    name: "Grenade", emoji: "🕌", tagline: "L'Alhambra magique",
    vibe: "Alhambra, Albaicín, tapas gratuites avec chaque conso",
    gradient: "from-sunset to-coral",
    lat: 37.1773, lng: -3.5986,
    budgetPerDay: { backpacker: "35€", mid: "90€", comfort: "200€+" },
    neighborhoods: [
      { name: "Albaicín", desc: "Quartier mauresque, vues sur l'Alhambra", emoji: "🌅" },
      { name: "Sacromonte", desc: "Grottes flamenco, gitan", emoji: "💃" },
      { name: "Centro", desc: "Cathédrale, tapas, vie étudiante", emoji: "🍷" },
    ],
    practical: {
      transport: "Tout à pied. Bus C30/C32 pour l'Alhambra.",
      payment: "CB partout. Cash pour petits bars.",
      internet: "4G/5G excellent.",
      apps: ["Cabify", "Alhambra Tickets", "ElTenedor"],
    },
  },
];

export type Category =
  | "budget" | "food" | "transport" | "massage" | "activites" | "cafes" | "shopping" | "securite";

export const CATEGORIES: { id: Category; label: string; emoji: string }[] = [
  { id: "budget", label: "Petit budget", emoji: "💸" },
  { id: "food", label: "Food", emoji: "🍜" },
  { id: "transport", label: "Transport", emoji: "🛵" },
  { id: "massage", label: "Bien-être", emoji: "💆" },
  { id: "activites", label: "Activités", emoji: "🏝️" },
  { id: "cafes", label: "Cafés", emoji: "☕" },
  { id: "shopping", label: "Shopping", emoji: "🛍️" },
  { id: "securite", label: "Sécurité", emoji: "🛡️" },
];

export type Profile = "budget" | "foodie" | "chill" | "aventure" | "couple";

export const PROFILES: { id: Profile; label: string; emoji: string; desc: string; cats: Category[] }[] = [
  { id: "budget", label: "Petit budget", emoji: "💸", desc: "Maximum d'expériences, minimum de dépense", cats: ["budget", "food", "transport"] },
  { id: "foodie", label: "Foodie", emoji: "🍜", desc: "Manger comme un local", cats: ["food", "cafes"] },
  { id: "chill", label: "Chill", emoji: "🧘", desc: "Massage, cafés, plages calmes", cats: ["massage", "cafes"] },
  { id: "aventure", label: "Aventure", emoji: "🏝️", desc: "Activités, îles, sensations", cats: ["activites"] },
  { id: "couple", label: "En couple", emoji: "💞", desc: "Romance, cafés, spots sunset", cats: ["cafes", "massage", "activites"] },
];

export type Tag = "budget" | "local" | "safe" | "incontournable" | "trap";

export const TAG_STYLES: Record<Tag, { label: string; color: string; emoji: string }> = {
  budget: { label: "Budget", color: "var(--color-palm)", emoji: "💸" },
  local: { label: "Local", color: "var(--color-jungle)", emoji: "📍" },
  safe: { label: "Safe", color: "var(--color-lagoon)", emoji: "🛡️" },
  incontournable: { label: "Incontournable", color: "var(--color-coral)", emoji: "⭐" },
  trap: { label: "Tourist trap", color: "var(--color-destructive)", emoji: "⚠️" },
};

export type Tip = {
  id: string;
  country: string;
  city: string;
  category: Category;
  title: string;
  area: string;
  price: string;
  emoji: string;
  rating: number;
  tags: Tag[];
  localTip: string;
};

export const TIPS: Tip[] = [
  // ============ THAÏLANDE ============
  { id: "bk1", country: "thailand", city: "bangkok", category: "food", title: "Pad Thai légendaire de Thip Samai", area: "Phra Nakhon", price: "80–150฿", emoji: "🍜", rating: 4.7, tags: ["incontournable", "local"], localTip: "Viens avant 18h pour éviter 1h d'attente. Demande la version œuf enveloppé." },
  { id: "bk2", country: "thailand", city: "bangkok", category: "transport", title: "MRT + BTS plutôt que taxi", area: "Tout BKK", price: "16–60฿", emoji: "🚇", rating: 4.9, tags: ["budget", "safe"], localTip: "Rabbit Card pour le BTS, économise des heures dans le trafic." },
  { id: "bk3", country: "thailand", city: "bangkok", category: "massage", title: "Wat Pho - école royale de massage", area: "Old City", price: "480฿/h", emoji: "💆", rating: 4.6, tags: ["incontournable", "safe"], localTip: "Réserve à l'accueil, pas via les rabatteurs. Massage thaï traditionnel pur." },
  { id: "bk4", country: "thailand", city: "bangkok", category: "cafes", title: "Factory Coffee", area: "Phaya Thai", price: "120฿", emoji: "☕", rating: 4.5, tags: ["local"], localTip: "Champions baristas. Goûte le filtre de la semaine." },
  { id: "bk5", country: "thailand", city: "bangkok", category: "shopping", title: "Chatuchak Weekend Market", area: "Chatuchak", price: "Libre", emoji: "🛍️", rating: 4.7, tags: ["incontournable", "budget"], localTip: "Viens à 9h le samedi, négocie -30%, garde l'eau sur toi." },
  { id: "bk6", country: "thailand", city: "bangkok", category: "activites", title: "Tour en bateau sur les klongs", area: "Thonburi", price: "150฿", emoji: "🛶", rating: 4.4, tags: ["budget", "local"], localTip: "Bateau public depuis Tha Chang, dix fois moins cher que les tours touristiques." },
  { id: "bk7", country: "thailand", city: "bangkok", category: "budget", title: "Dorm à Khao San", area: "Banglamphu", price: "250฿/nuit", emoji: "🛏️", rating: 4.0, tags: ["budget"], localTip: "Évite le bruit en prenant une rue derrière, type Rambuttri." },
  { id: "bk8", country: "thailand", city: "bangkok", category: "securite", title: "Tuk-tuk à 20฿ – tour gemmes", area: "Old City", price: "—", emoji: "🛺", rating: 1.5, tags: ["trap"], localTip: "Classique arnaque : 20฿ pour 'voir la ville' = tournée de boutiques à commission. Refuse." },
  { id: "cm1", country: "thailand", city: "chiang-mai", category: "activites", title: "Sanctuaire éthique d'éléphants", area: "Mae Taeng", price: "2500฿", emoji: "🐘", rating: 4.9, tags: ["incontournable", "safe"], localTip: "Choisis un sanctuaire sans balade sur le dos. Elephant Nature Park = référence." },
  { id: "cm2", country: "thailand", city: "chiang-mai", category: "food", title: "Khao Soi Khun Yai", area: "Old City", price: "60฿", emoji: "🍲", rating: 4.8, tags: ["local", "budget", "incontournable"], localTip: "Ouvre seulement le midi. Ferme dès rupture, viens avant 13h." },
  { id: "cm3", country: "thailand", city: "chiang-mai", category: "cafes", title: "Graph Café", area: "Old City", price: "150฿", emoji: "☕", rating: 4.6, tags: ["local"], localTip: "Tout petit, ambiance speakeasy. Goûte le signature Graph One." },
  { id: "cm4", country: "thailand", city: "chiang-mai", category: "massage", title: "Lila Thai Massage", area: "Old City", price: "300฿/h", emoji: "💆", rating: 4.7, tags: ["safe", "local"], localTip: "Massage par d'anciennes détenues réinsérées. Excellent et solidaire." },
  { id: "cm5", country: "thailand", city: "chiang-mai", category: "budget", title: "Sunday Walking Street", area: "Tha Phae", price: "Libre", emoji: "🎨", rating: 4.6, tags: ["budget", "incontournable"], localTip: "Dîne pour 100฿, artisanat local, viens à 17h avant la foule." },
  { id: "cm6", country: "thailand", city: "chiang-mai", category: "transport", title: "Songthaew rouge", area: "Tout CNX", price: "30฿", emoji: "🛻", rating: 4.4, tags: ["budget", "local"], localTip: "Fixe le prix avant. 30฿ intra muros, 50฿ pour Nimman." },
  { id: "ph1", country: "thailand", city: "phuket", category: "activites", title: "Îles Phi Phi en speedboat", area: "Chalong Pier", price: "1500฿", emoji: "🚤", rating: 4.5, tags: ["incontournable"], localTip: "Pars à 7h pour éviter la foule à Maya Bay." },
  { id: "ph2", country: "thailand", city: "phuket", category: "food", title: "Marché de Chillva", area: "Phuket Town", price: "100฿", emoji: "🌮", rating: 4.6, tags: ["local", "budget"], localTip: "Ouvert jeu-sam soir. Street food + concerts gratuits." },
  { id: "ph3", country: "thailand", city: "phuket", category: "cafes", title: "Campus Coffee Roasters", area: "Phuket Town", price: "130฿", emoji: "☕", rating: 4.5, tags: ["local"], localTip: "Vieille shophouse rénovée, wifi rapide pour digital nomads." },
  { id: "ph4", country: "thailand", city: "phuket", category: "securite", title: "Mafia taxi de Patong", area: "Patong", price: "—", emoji: "🚕", rating: 1.2, tags: ["trap"], localTip: "Refusent le compteur, 5x le prix. Prends Bolt à 100m de la zone touristique." },
  { id: "ph5", country: "thailand", city: "phuket", category: "budget", title: "Freedom Beach", area: "Patong", price: "200฿ bateau", emoji: "🏝️", rating: 4.7, tags: ["budget", "safe"], localTip: "Accès bateau depuis Patong. Beaucoup plus calme que Patong." },
  { id: "kr1", country: "thailand", city: "krabi", category: "activites", title: "4 îles en longtail boat", area: "Ao Nang", price: "400฿", emoji: "⛵", rating: 4.7, tags: ["incontournable", "budget"], localTip: "Préfère le longtail au speedboat: plus authentique, plus chill." },
  { id: "kr2", country: "thailand", city: "krabi", category: "activites", title: "Escalade à Railay", area: "Railay Beach", price: "1000฿", emoji: "🧗", rating: 4.8, tags: ["incontournable", "safe"], localTip: "Real Rocks et King Climbers sont les écoles fiables." },
  { id: "kr3", country: "thailand", city: "krabi", category: "food", title: "Krabi Night Market", area: "Krabi Town", price: "60฿", emoji: "🍢", rating: 4.5, tags: ["local", "budget"], localTip: "Vendredi-dimanche. Goûte le roti banane à la fin." },
  { id: "kr4", country: "thailand", city: "krabi", category: "transport", title: "Ferry Krabi → Phi Phi", area: "Klong Jilad", price: "450฿", emoji: "⛴️", rating: 4.3, tags: ["safe"], localTip: "Achète sur place le jour J, moins cher qu'en ligne." },
  { id: "ks1", country: "thailand", city: "koh-samui", category: "cafes", title: "Coco Tam's", area: "Bophut", price: "200฿", emoji: "🥥", rating: 4.6, tags: ["incontournable"], localTip: "Coussins sur la plage, sunset cocktails. Viens à 17h30." },
  { id: "ks2", country: "thailand", city: "koh-samui", category: "activites", title: "Ang Thong Marine Park", area: "Nathon", price: "1800฿", emoji: "🐠", rating: 4.7, tags: ["incontournable"], localTip: "Kayak + snorkel dans 42 îles. Préfère un petit groupe." },
  { id: "ks3", country: "thailand", city: "koh-samui", category: "food", title: "Fisherman's Village Night Market", area: "Bophut", price: "120฿", emoji: "🐟", rating: 4.6, tags: ["local"], localTip: "Vendredi soir. Fruits de mer grillés au poids." },
  { id: "ks4", country: "thailand", city: "koh-samui", category: "massage", title: "Tamarind Springs Forest Spa", area: "Lamai", price: "1500฿", emoji: "🌿", rating: 4.8, tags: ["safe"], localTip: "Hammam à la vapeur dans la jungle. Réserve 2 jours avant." },
  { id: "ks5", country: "thailand", city: "koh-samui", category: "securite", title: "Full Moon Party - règles", area: "Koh Phangan", price: "100฿ entrée", emoji: "🌕", rating: 4.0, tags: ["safe"], localTip: "Pas de pieds nus (verre cassé), garde un œil sur ton verre." },
  { id: "pt1", country: "thailand", city: "pattaya", category: "activites", title: "Sanctuary of Truth", area: "Naklua", price: "500฿", emoji: "🛕", rating: 4.7, tags: ["incontournable"], localTip: "Temple en bois sculpté, hallucinant. Viens en fin d'après-midi (lumière)." },
  { id: "pt2", country: "thailand", city: "pattaya", category: "activites", title: "Koh Larn (Coral Island)", area: "Bali Hai Pier", price: "30฿ ferry", emoji: "🏝️", rating: 4.5, tags: ["budget", "incontournable"], localTip: "Ferry public 30฿ aller-retour, évite les speedboats 'gratuits' (= scams)." },
  { id: "pt3", country: "thailand", city: "pattaya", category: "food", title: "Lan Pho Naklua Market", area: "Naklua", price: "80฿", emoji: "🐟", rating: 4.6, tags: ["local", "budget"], localTip: "Marché aux poissons local le matin. Fruits de mer ultra frais." },
  { id: "pt4", country: "thailand", city: "pattaya", category: "cafes", title: "Café des Amis", area: "Pratumnak", price: "180฿", emoji: "☕", rating: 4.7, tags: ["local"], localTip: "Café français caché dans la colline. Pâtisseries authentiques." },
  { id: "pt5", country: "thailand", city: "pattaya", category: "transport", title: "Songthaew bleu (baht bus)", area: "Beach Rd / 2nd Rd", price: "10฿", emoji: "🛻", rating: 4.4, tags: ["budget", "local"], localTip: "Boucle Beach Rd ↔ 2nd Rd à 10฿. Ne demande PAS le prix, paie en descendant." },
  { id: "pt6", country: "thailand", city: "pattaya", category: "securite", title: "Bars 'lady drink' & addition", area: "Walking Street", price: "—", emoji: "⚠️", rating: 1.5, tags: ["trap"], localTip: "Vérifie chaque consommation sur l'addition. Demande le menu prix avant." },
  { id: "pt7", country: "thailand", city: "pattaya", category: "massage", title: "Let's Relax Spa", area: "Central Festival", price: "1200฿", emoji: "💆", rating: 4.8, tags: ["safe", "incontournable"], localTip: "Chaîne fiable, ambiance premium pour un prix moyen. Réserve la veille." },

  // ============ ALGÉRIE ============
  { id: "dz-al1", country: "algeria", city: "alger", category: "activites", title: "Casbah d'Alger (UNESCO)", area: "Centre", price: "Gratuit", emoji: "🕌", rating: 4.8, tags: ["incontournable", "local"], localTip: "Prends un guide officiel via l'OPGI (~2000 DZD). Évite les rabatteurs au pied de la Casbah." },
  { id: "dz-al2", country: "algeria", city: "alger", category: "food", title: "Restaurant La Pêcherie", area: "Port d'Alger", price: "2500 DZD", emoji: "🐟", rating: 4.7, tags: ["incontournable"], localTip: "Poisson grillé face au port. Viens à midi, réserve le week-end." },
  { id: "dz-al3", country: "algeria", city: "alger", category: "cafes", title: "Pâtisserie Le Mauresque", area: "Hydra", price: "300 DZD", emoji: "🥐", rating: 4.6, tags: ["local"], localTip: "Pâtisseries orientales + viennoiseries. Le mille-feuille est culte." },
  { id: "dz-al4", country: "algeria", city: "alger", category: "transport", title: "Métro d'Alger", area: "Tafourah ↔ El Harrach", price: "50 DZD", emoji: "🚇", rating: 4.5, tags: ["budget", "safe"], localTip: "Propre, fiable, climatisé. Achète une carte rechargeable aux guichets." },
  { id: "dz-al5", country: "algeria", city: "alger", category: "activites", title: "Notre-Dame d'Afrique", area: "Bologhine", price: "Gratuit", emoji: "⛪", rating: 4.8, tags: ["incontournable"], localTip: "Téléphérique depuis Bab El Oued (50 DZD). Vue baie d'Alger spectaculaire." },
  { id: "dz-al6", country: "algeria", city: "alger", category: "securite", title: "Change au marché noir", area: "Square Port Saïd", price: "—", emoji: "💵", rating: 2.5, tags: ["trap"], localTip: "Taux 2x meilleur qu'à la banque mais illégal. Risques d'arnaque/billets faux. Préfère bureau officiel en hôtel." },
  { id: "dz-al7", country: "algeria", city: "alger", category: "transport", title: "Yassir (l'Uber local)", area: "Tout Alger", price: "250 DZD start", emoji: "🚗", rating: 4.7, tags: ["safe", "budget"], localTip: "Super-app : taxi, food, livraison. Compteur fiable, paiement cash ou carte." },
  { id: "dz-al8", country: "algeria", city: "alger", category: "shopping", title: "Marché Ali Mellah", area: "Centre-ville", price: "Libre", emoji: "🛍️", rating: 4.4, tags: ["local", "budget"], localTip: "Épices, dattes, fruits secs. Négocie -20%, viens le matin." },

  { id: "dz-or1", country: "algeria", city: "oran", category: "activites", title: "Fort Santa Cruz", area: "Murdjadjo", price: "200 DZD", emoji: "🏰", rating: 4.7, tags: ["incontournable"], localTip: "Vue 360° sur Oran et la mer. Téléphérique depuis Sidi El Houari." },
  { id: "dz-or2", country: "algeria", city: "oran", category: "food", title: "Calentica oranaise", area: "Sidi El Houari", price: "150 DZD", emoji: "🍲", rating: 4.6, tags: ["local", "budget", "incontournable"], localTip: "Spécialité à base de pois chiches, à manger debout au comptoir." },
  { id: "dz-or3", country: "algeria", city: "oran", category: "cafes", title: "Le Cintra", area: "Front de mer", price: "250 DZD", emoji: "☕", rating: 4.5, tags: ["local"], localTip: "Café historique avec vue sur le port. Terrasse parfaite pour sunset." },
  { id: "dz-or4", country: "algeria", city: "oran", category: "activites", title: "Plage des Andalouses", area: "30 km Ouest", price: "Gratuit", emoji: "🏖️", rating: 4.5, tags: ["safe"], localTip: "Plus belle plage des environs. Yassir 1500 DZD A/R." },
  { id: "dz-or5", country: "algeria", city: "oran", category: "transport", title: "Tramway d'Oran", area: "Es Sénia ↔ Sidi Maârouf", price: "40 DZD", emoji: "🚊", rating: 4.6, tags: ["budget", "safe"], localTip: "Moderne, climatisé, dessert centre et université." },

  { id: "dz-co1", country: "algeria", city: "constantine", category: "activites", title: "Pont suspendu Sidi M'Cid", area: "Centre", price: "Gratuit", emoji: "🌉", rating: 4.9, tags: ["incontournable"], localTip: "175m au-dessus du Rhumel. Vertige garanti. Lumière magique au coucher du soleil." },
  { id: "dz-co2", country: "algeria", city: "constantine", category: "activites", title: "Téléphérique des gorges", area: "Centre ↔ Tatache", price: "50 DZD", emoji: "🚠", rating: 4.8, tags: ["budget", "incontournable"], localTip: "5 min de traversée au-dessus des gorges. À faire absolument." },
  { id: "dz-co3", country: "algeria", city: "constantine", category: "food", title: "Chakhchoukha Constantinoise", area: "Souika", price: "600 DZD", emoji: "🍛", rating: 4.7, tags: ["local", "incontournable"], localTip: "Plat emblématique : galette émiettée + sauce d'agneau. Restaurant El Khaïma." },
  { id: "dz-co4", country: "algeria", city: "constantine", category: "activites", title: "Palais Ahmed Bey", area: "Vieille ville", price: "200 DZD", emoji: "🏛️", rating: 4.6, tags: ["safe"], localTip: "Beau musée ottoman, jardins intérieurs. 1h de visite." },

  { id: "dz-an1", country: "algeria", city: "annaba", category: "activites", title: "Basilique Saint-Augustin", area: "Hippone", price: "200 DZD", emoji: "⛪", rating: 4.7, tags: ["incontournable"], localTip: "Vue panoramique sur Annaba. Visite guidée 30 min." },
  { id: "dz-an2", country: "algeria", city: "annaba", category: "activites", title: "Plage de Chetaïbi", area: "60 km Nord", price: "Gratuit", emoji: "🏖️", rating: 4.8, tags: ["incontournable", "safe"], localTip: "Petite crique paradisiaque. Loue un grand-taxi pour la journée (~6000 DZD)." },
  { id: "dz-an3", country: "algeria", city: "annaba", category: "food", title: "Brick à la viande", area: "Cours de la Révolution", price: "250 DZD", emoji: "🥟", rating: 4.6, tags: ["local", "budget"], localTip: "Spécialité bônoise. Goûte ceux du resto El Bahdja." },
  { id: "dz-an4", country: "algeria", city: "annaba", category: "cafes", title: "Café des Sports", area: "Cours de la Révolution", price: "150 DZD", emoji: "☕", rating: 4.4, tags: ["local"], localTip: "Terrasse sous les ficus géants, ambiance vivante en soirée." },

  { id: "dz-tl1", country: "algeria", city: "tlemcen", category: "activites", title: "Grande Mosquée almoravide", area: "Centre", price: "Gratuit", emoji: "🕌", rating: 4.9, tags: ["incontournable"], localTip: "11e siècle, lustre en bois d'origine. Respect tenue (couvert)." },
  { id: "dz-tl2", country: "algeria", city: "tlemcen", category: "activites", title: "Cascades d'El Ourit", area: "10 km Est", price: "100 DZD", emoji: "💧", rating: 4.7, tags: ["incontournable"], localTip: "Téléphérique + sentiers. Magnifique au printemps." },
  { id: "dz-tl3", country: "algeria", city: "tlemcen", category: "food", title: "Couscous au berkoukes", area: "Médina", price: "500 DZD", emoji: "🍲", rating: 4.6, tags: ["local"], localTip: "Spécialité tlemcenienne aux gros grains. Resto Dar Sbitar." },

  { id: "dz-gh1", country: "algeria", city: "ghardaia", category: "activites", title: "Visite guidée vieille ville", area: "Centre pentagonal", price: "1500 DZD", emoji: "🏘️", rating: 4.9, tags: ["incontournable"], localTip: "Guide officiel obligatoire pour Beni Isguen. Réserve via Office du tourisme." },
  { id: "dz-gh2", country: "algeria", city: "ghardaia", category: "shopping", title: "Souk aux tapis", area: "Place du marché", price: "Libre", emoji: "🧶", rating: 4.7, tags: ["incontournable"], localTip: "Tapis berbères authentiques. Négocie 30-40%. Demande certificat d'origine." },
  { id: "dz-gh3", country: "algeria", city: "ghardaia", category: "food", title: "Tajine de chameau", area: "Palmeraie", price: "800 DZD", emoji: "🍖", rating: 4.5, tags: ["local"], localTip: "Spécialité saharienne. Restaurant La Rose des Sables." },

  // ============ MAROC (preview) ============
  { id: "ma-mr1", country: "morocco", city: "marrakech", category: "activites", title: "Place Jemaa el-Fna", area: "Médina", price: "Gratuit", emoji: "🎭", rating: 4.7, tags: ["incontournable"], localTip: "Magique le soir avec les conteurs et stands. Évite les photos avec animaux." },
  { id: "ma-mr2", country: "morocco", city: "marrakech", category: "food", title: "Tagine du jour au souk", area: "Médina", price: "60 MAD", emoji: "🍲", rating: 4.5, tags: ["local", "budget"], localTip: "Cherche les petits restos sans menu en français." },
  { id: "ma-mr3", country: "morocco", city: "marrakech", category: "securite", title: "Faux guides à la médina", area: "Médina", price: "—", emoji: "⚠️", rating: 1.8, tags: ["trap"], localTip: "Refuse poliment. Si tu acceptes, fixe le prix avant et tiens-le." },
  { id: "ma-ca1", country: "morocco", city: "casablanca", category: "activites", title: "Mosquée Hassan II", area: "Bord de mer", price: "140 MAD", emoji: "🕌", rating: 4.9, tags: ["incontournable", "safe"], localTip: "Visite guidée 1h (en français). Photos autorisées à l'extérieur." },

  // ============ TURQUIE (preview) ============
  { id: "tr-is1", country: "turkey", city: "istanbul", category: "activites", title: "Sainte-Sophie + Mosquée Bleue", area: "Sultanahmet", price: "Gratuit", emoji: "🕌", rating: 4.9, tags: ["incontournable"], localTip: "Tôt le matin pour éviter la foule. Tenue couverte." },
  { id: "tr-is2", country: "turkey", city: "istanbul", category: "transport", title: "Ferry sur le Bosphore", area: "Eminönü", price: "30 TL", emoji: "⛴️", rating: 4.8, tags: ["budget", "incontournable"], localTip: "Ligne publique Istanbulkart, 5x moins cher que les tours touristiques." },
  { id: "tr-is3", country: "turkey", city: "istanbul", category: "food", title: "Balık ekmek (sandwich poisson)", area: "Galata Bridge", price: "100 TL", emoji: "🐟", rating: 4.6, tags: ["local", "budget", "incontournable"], localTip: "Bateaux-cuisines sous le pont. Poisson grillé minute." },
  { id: "tr-ca1", country: "turkey", city: "cappadocia", category: "activites", title: "Montgolfière au lever du soleil", area: "Göreme", price: "180 €", emoji: "🎈", rating: 4.9, tags: ["incontournable"], localTip: "Réserve 1 mois avant. Vérifie la licence TURSAB de l'opérateur." },

  // ============ INDONÉSIE (preview) ============
  { id: "id-ba1", country: "indonesia", city: "bali", category: "activites", title: "Tegallalang Rice Terraces", area: "Ubud", price: "25k IDR", emoji: "🌾", rating: 4.6, tags: ["incontournable"], localTip: "Viens à 8h, donations multiples le long du parcours (~10k chacune)." },
  { id: "id-ba2", country: "indonesia", city: "bali", category: "activites", title: "Temple Uluwatu + Kecak Dance", area: "Uluwatu", price: "150k IDR", emoji: "🛕", rating: 4.8, tags: ["incontournable"], localTip: "Réserve la dance au coucher du soleil. Garde tes lunettes, les singes volent." },
  { id: "id-ba3", country: "indonesia", city: "bali", category: "securite", title: "Scooter sans casque/permis", area: "Tout Bali", price: "—", emoji: "🛵", rating: 1.5, tags: ["trap"], localTip: "Contrôles fréquents, amende 300k IDR. Permis international obligatoire." },
  { id: "id-ja1", country: "indonesia", city: "jakarta", category: "food", title: "Sate Khas Senayan", area: "Plusieurs", price: "80k IDR", emoji: "🍢", rating: 4.5, tags: ["local", "safe"], localTip: "Chaîne réputée pour sate authentique. Parfait premier resto." },

  // ============ VIETNAM (preview) ============
  { id: "vn-hn1", country: "vietnam", city: "hanoi", category: "food", title: "Pho Bo Gia Truyen", area: "Vieux quartier", price: "65k VND", emoji: "🍜", rating: 4.9, tags: ["incontournable", "local", "budget"], localTip: "Pho de bœuf légendaire. File debout = ça vaut le coup." },
  { id: "vn-hn2", country: "vietnam", city: "hanoi", category: "activites", title: "Baie d'Halong (depuis Hanoi)", area: "3h route", price: "1.5M VND", emoji: "⛵", rating: 4.8, tags: ["incontournable"], localTip: "Préfère croisière 2j/1n. Évite les méga-bateaux." },
  { id: "vn-hc1", country: "vietnam", city: "ho-chi-minh", category: "transport", title: "Grab Bike", area: "Tout HCM", price: "20k VND", emoji: "🛵", rating: 4.7, tags: ["budget", "safe"], localTip: "Le seul moyen pratique dans le trafic. Casque fourni." },
  { id: "vn-hc2", country: "vietnam", city: "ho-chi-minh", category: "food", title: "Banh mi Huynh Hoa", area: "District 3", price: "65k VND", emoji: "🥖", rating: 4.8, tags: ["local", "incontournable"], localTip: "Le meilleur banh mi de la ville. File rapide." },

  // ============ ÉGYPTE (preview) ============
  { id: "eg-ca1", country: "egypt", city: "le-caire", category: "activites", title: "Pyramides de Gizeh", area: "Gizeh", price: "540 EGP", emoji: "🔺", rating: 4.8, tags: ["incontournable"], localTip: "Arrive à 8h. Refuse les promenades chameaux non négociées d'avance." },
  { id: "eg-ca2", country: "egypt", city: "le-caire", category: "activites", title: "Khan el-Khalili", area: "Vieux Caire", price: "Libre", emoji: "🛍️", rating: 4.6, tags: ["incontournable", "local"], localTip: "Marché ottoman. Négocie 50% du prix annoncé." },
  { id: "eg-ca3", country: "egypt", city: "le-caire", category: "securite", title: "Bakchich systématique", area: "Partout", price: "—", emoji: "💵", rating: 2.5, tags: ["trap"], localTip: "Demandé pour tout. Garde plein de petits billets (5-10 EGP)." },

  // ============ MAROC : enrichissement ============
  { id: "ma-mk1", country: "morocco", city: "marrakech", category: "food", title: "Café Clock - Tanjia", area: "Médina", price: "120 MAD", emoji: "🍲", rating: 4.7, tags: ["local", "safe"], localTip: "Tanjia (ragoût d'agneau cuit 6h) version moderne. Concerts gnaoua le jeudi." },
  { id: "ma-mk2", country: "morocco", city: "marrakech", category: "cafes", title: "Jardin Majorelle + YSL", area: "Guéliz", price: "240 MAD", emoji: "🌿", rating: 4.8, tags: ["incontournable"], localTip: "Réserve en ligne pour skip la queue. Vas-y à 9h ouverture." },
  { id: "ma-mk3", country: "morocco", city: "marrakech", category: "massage", title: "Hammam Mouassine", area: "Médina", price: "200 MAD", emoji: "💆", rating: 4.6, tags: ["local", "safe"], localTip: "Vrai hammam de quartier, propre, prix locaux. Pas un spa touristique." },
  { id: "ma-mk4", country: "morocco", city: "marrakech", category: "securite", title: "Faux guides à Jemaa el-Fna", area: "Médina", price: "—", emoji: "🧭", rating: 1.5, tags: ["trap"], localTip: "Refuse poliment 'la la, choukran'. Prends un guide officiel à l'office de tourisme." },
  { id: "ma-mk5", country: "morocco", city: "marrakech", category: "shopping", title: "Souk Semmarine", area: "Médina", price: "Libre", emoji: "🛍️", rating: 4.5, tags: ["incontournable"], localTip: "Négocie -60% du premier prix. Pars si refus, ils te rappellent souvent." },
  { id: "ma-cs1", country: "morocco", city: "casablanca", category: "activites", title: "Mosquée Hassan II", area: "Corniche", price: "140 MAD", emoji: "🕌", rating: 4.9, tags: ["incontournable"], localTip: "Seule mosquée du Maroc ouverte aux non-musulmans. Visite guidée obligatoire." },
  { id: "ma-cs2", country: "morocco", city: "casablanca", category: "food", title: "Marché Central poissons", area: "Centre", price: "100 MAD", emoji: "🐟", rating: 4.6, tags: ["local", "budget"], localTip: "Choisis ton poisson, cuit en face. Le midi uniquement, ultra frais." },
  { id: "ma-fs1", country: "morocco", city: "fes", category: "shopping", title: "Tanneries Chouara", area: "Fès el-Bali", price: "20 MAD bouquet menthe", emoji: "🐐", rating: 4.7, tags: ["incontournable", "local"], localTip: "Vue depuis terrasses des marchands de cuir. Menthe pour l'odeur. Aucune obligation d'achat." },
  { id: "ma-fs2", country: "morocco", city: "fes", category: "food", title: "Café Clock - chameau burger", area: "Médina", price: "120 MAD", emoji: "🐪", rating: 4.5, tags: ["local"], localTip: "Curieux mais bon. Ateliers calligraphie aussi." },
  { id: "ma-cf1", country: "morocco", city: "chefchaouen", category: "activites", title: "Cascades d'Akchour", area: "30 min route", price: "150 MAD taxi", emoji: "💧", rating: 4.8, tags: ["incontournable"], localTip: "Randonnée 2h aller. Pars tôt, prends bouteilles d'eau." },
  { id: "ma-cf2", country: "morocco", city: "chefchaouen", category: "cafes", title: "Place Outa el Hammam", area: "Médina", price: "20 MAD thé", emoji: "🫖", rating: 4.6, tags: ["local"], localTip: "Thé à la menthe au coucher du soleil. La place s'anime." },
  { id: "ma-es1", country: "morocco", city: "essaouira", category: "food", title: "Poissons grillés du port", area: "Port", price: "100 MAD", emoji: "🐟", rating: 4.7, tags: ["local", "incontournable"], localTip: "Choisis ton poisson au marché, grillé devant toi. Vérifie le prix au kilo AVANT." },
  { id: "ma-es2", country: "morocco", city: "essaouira", category: "activites", title: "Kitesurf à Sidi Kaouki", area: "20 min", price: "400 MAD/h", emoji: "🪁", rating: 4.6, tags: ["incontournable"], localTip: "Vent constant toute l'année. Écoles fiables le long de la plage." },

  // ============ TURQUIE : enrichissement ============
  { id: "tr-is1", country: "turkey", city: "istanbul", category: "food", title: "Karaköy Güllüoğlu (baklava)", area: "Karaköy", price: "60 TL", emoji: "🥮", rating: 4.9, tags: ["incontournable", "local"], localTip: "LE baklava de référence depuis 1820. Demande le 'fıstıklı' (pistache)." },
  { id: "tr-is2", country: "turkey", city: "istanbul", category: "activites", title: "Ferry Bosphore aller-retour", area: "Eminönü → Anadolu", price: "30 TL", emoji: "⛴️", rating: 4.8, tags: ["budget", "incontournable"], localTip: "Pas besoin de tour cher. Ferry public Istanbulkart, vue Bosphore identique." },
  { id: "tr-is3", country: "turkey", city: "istanbul", category: "cafes", title: "Mandabatmaz (café turc)", area: "Beyoğlu", price: "40 TL", emoji: "☕", rating: 4.7, tags: ["local"], localTip: "Café turc cult depuis 1967. Boutique minuscule, debout dans la rue." },
  { id: "tr-is4", country: "turkey", city: "istanbul", category: "securite", title: "Bar trap à Taksim", area: "Istiklal", price: "—", emoji: "🍷", rating: 1.0, tags: ["trap"], localTip: "Un 'pote' t'invite dans un bar, addition à 500€. Refuse TOUTE invitation rue." },
  { id: "tr-is5", country: "turkey", city: "istanbul", category: "massage", title: "Hamam Cağaloğlu", area: "Sultanahmet", price: "1500 TL", emoji: "🛁", rating: 4.6, tags: ["incontournable"], localTip: "Hammam de 1741 toujours en activité. Demande gommage + savonnage." },
  { id: "tr-cp1", country: "turkey", city: "cappadocia", category: "activites", title: "Vol en montgolfière", area: "Göreme", price: "200 €", emoji: "🎈", rating: 4.9, tags: ["incontournable"], localTip: "Réserve compagnies certifiées TC SHGM (Royal Balloon, Butterfly). Lever du soleil obligatoire." },
  { id: "tr-cp2", country: "turkey", city: "cappadocia", category: "activites", title: "Vallée de l'Amour à pied", area: "Göreme → Uçhisar", price: "Gratuit", emoji: "🥾", rating: 4.7, tags: ["budget", "local"], localTip: "2h randonnée gratuite. Maps.me offline avant." },
  { id: "tr-an1", country: "turkey", city: "antalya", category: "activites", title: "Olympos + Chimères", area: "1h30 route", price: "500 TL tour", emoji: "🔥", rating: 4.7, tags: ["incontournable"], localTip: "Flammes naturelles éternelles + plage paradisiaque. Évite l'été 14h-17h." },
  { id: "tr-bd1", country: "turkey", city: "bodrum", category: "activites", title: "Tour en goélette (Blue Cruise)", area: "Port", price: "1200 TL", emoji: "⛵", rating: 4.8, tags: ["incontournable"], localTip: "Inclut déjeuner + 4 baignades. Préfère petits bateaux <15 pax." },

  // ============ INDONÉSIE : enrichissement ============
  { id: "id-bl1", country: "indonesia", city: "bali", category: "food", title: "Warung Babi Guling Ibu Oka", area: "Ubud", price: "60k IDR", emoji: "🐖", rating: 4.7, tags: ["incontournable", "local"], localTip: "Cochon de lait balinais. Midi seulement, fini vers 14h." },
  { id: "id-bl2", country: "indonesia", city: "bali", category: "activites", title: "Lever du soleil Mont Batur", area: "Kintamani", price: "500k IDR", emoji: "🌋volc", rating: 4.7, tags: ["incontournable"], localTip: "Départ 2h du mat. Choisis guide officiel HPPGB, refuse les rabatteurs." },
  { id: "id-bl3", country: "indonesia", city: "bali", category: "securite", title: "Drogues à Kuta", area: "Kuta", price: "—", emoji: "🚬", rating: 1.0, tags: ["trap"], localTip: "Le 'dealer' est souvent un indic. Peine de mort possible. ZÉRO." },
  { id: "id-bl4", country: "indonesia", city: "bali", category: "cafes", title: "Clear Café", area: "Ubud", price: "80k IDR", emoji: "🥗", rating: 4.6, tags: ["safe"], localTip: "Healthy bali style. Vue rizières. Prix touriste mais qualité top." },
  { id: "id-bl5", country: "indonesia", city: "bali", category: "shopping", title: "Marché de Ubud", area: "Ubud", price: "Libre", emoji: "🛍️", rating: 4.3, tags: ["local"], localTip: "Négocie -70% du premier prix. Vendeurs très insistants au matin." },
  { id: "id-ja2", country: "indonesia", city: "jakarta", category: "activites", title: "Kota Tua (vieille Batavia)", area: "Kota", price: "Libre", emoji: "🏛️", rating: 4.4, tags: ["incontournable"], localTip: "Quartier colonial. Le weekend, ambiance familiale et vélos colorés." },
  { id: "id-yk1", country: "indonesia", city: "yogyakarta", category: "activites", title: "Lever du soleil Borobudur", area: "1h route", price: "550k IDR", emoji: "🛕", rating: 4.9, tags: ["incontournable"], localTip: "Réserve via Manohara hotel pour entrée 4h30. Inoubliable." },
  { id: "id-yk2", country: "indonesia", city: "yogyakarta", category: "food", title: "Gudeg Yu Djum", area: "Wijilan", price: "30k IDR", emoji: "🍛", rating: 4.6, tags: ["local", "budget"], localTip: "Spécialité de Yogya : jacquier sucré-salé. La référence depuis 1950." },
  { id: "id-lb1", country: "indonesia", city: "lombok", category: "activites", title: "Gili Trawangan snorkel", area: "Bateau Bangsal", price: "350k IDR", emoji: "🐢", rating: 4.8, tags: ["incontournable"], localTip: "Tortues garanties au point sud. Évite les boats agressifs vers poissons." },

  // ============ VIETNAM : enrichissement ============
  { id: "vn-hn3", country: "vietnam", city: "hanoi", category: "food", title: "Bun Cha Huong Lien (Obama)", area: "Vieux quartier", price: "85k VND", emoji: "🍝", rating: 4.7, tags: ["local"], localTip: "Resto où Obama est venu en 2016. Bun cha + nem cua bể." },
  { id: "vn-hn4", country: "vietnam", city: "hanoi", category: "cafes", title: "Egg coffee - Giang Café", area: "Vieux quartier", price: "35k VND", emoji: "☕", rating: 4.8, tags: ["incontournable", "local"], localTip: "L'inventeur du café à l'œuf en 1946. Étrange mais sublime." },
  { id: "vn-hn5", country: "vietnam", city: "hanoi", category: "securite", title: "Train Street", area: "Vieux quartier", price: "—", emoji: "🚂", rating: 3.0, tags: ["safe"], localTip: "Officiellement fermé. Accès via cafés autorisés uniquement, prix consommation." },
  { id: "vn-hc3", country: "vietnam", city: "ho-chi-minh", category: "activites", title: "Tunnels de Cu Chi", area: "2h route", price: "400k VND", emoji: "🪖", rating: 4.6, tags: ["incontournable"], localTip: "Préfère agence Sinh Tourist (officielle). Évite le tir AK47 (cher et bruyant)." },
  { id: "vn-hc4", country: "vietnam", city: "ho-chi-minh", category: "food", title: "Marché Ben Thanh - food court", area: "District 1", price: "100k VND", emoji: "🍜", rating: 4.3, tags: ["local"], localTip: "Le matin pour le shopping. Le soir, marché de nuit + street food." },
  { id: "vn-ha1", country: "vietnam", city: "hoi-an", category: "shopping", title: "Tailleur sur mesure", area: "Vieille ville", price: "100 €", emoji: "🧵", rating: 4.7, tags: ["incontournable", "local"], localTip: "Yaly Couture ou A Dong Silk. Costume sur mesure en 24h. Compare 2-3 boutiques." },
  { id: "vn-ha2", country: "vietnam", city: "hoi-an", category: "activites", title: "Lanternes flottantes nuit", area: "Rivière Thu Bon", price: "30k VND", emoji: "🏮", rating: 4.8, tags: ["incontournable"], localTip: "Vieille ville magique à la tombée du jour. Évite les samedis bondés." },
  { id: "vn-dn1", country: "vietnam", city: "da-nang", category: "activites", title: "Golden Bridge - Ba Na Hills", area: "1h téléphérique", price: "900k VND", emoji: "🌉", rating: 4.6, tags: ["incontournable"], localTip: "Très touristique mais photo iconique. Pars tôt." },

  // ============ ÉGYPTE : enrichissement ============
  { id: "eg-ca4", country: "egypt", city: "le-caire", category: "activites", title: "Musée égyptien du Caire (GEM)", area: "Gizeh", price: "1200 EGP", emoji: "🏛️", rating: 4.9, tags: ["incontournable"], localTip: "Nouveau Grand Egyptian Museum ouvert. Réserve en ligne, 4h minimum." },
  { id: "eg-ca5", country: "egypt", city: "le-caire", category: "food", title: "Koshary Abou Tarek", area: "Centre", price: "60 EGP", emoji: "🍝", rating: 4.7, tags: ["incontournable", "local", "budget"], localTip: "LE plat national : riz + lentilles + pâtes + sauce tomate. 4 étages, viens tôt." },
  { id: "eg-ca6", country: "egypt", city: "le-caire", category: "transport", title: "Métro du Caire (ligne 3)", area: "Tout le Caire", price: "8 EGP", emoji: "🚇", rating: 4.6, tags: ["budget", "safe"], localTip: "Wagon réservé aux femmes au milieu. 1000x mieux que le trafic." },
  { id: "eg-lx1", country: "egypt", city: "louxor", category: "activites", title: "Vallée des Rois en vélo", area: "Rive Ouest", price: "60 EGP vélo + 600 EGP entrée", emoji: "🚲", rating: 4.8, tags: ["incontournable", "budget"], localTip: "Loue un vélo à Luxor, traverse en bac, pédale. Visite tombeau Toutankhamon en supplément." },
  { id: "eg-lx2", country: "egypt", city: "louxor", category: "activites", title: "Felouque sur le Nil au coucher", area: "Corniche", price: "300 EGP/h", emoji: "⛵", rating: 4.7, tags: ["incontournable"], localTip: "Fixe prix + durée AVANT. Évite les bateaux à moteur, prends une vraie felouque." },
  { id: "eg-hu1", country: "egypt", city: "hurghada", category: "activites", title: "Snorkel récif Giftun", area: "Bateau jour", price: "600 EGP", emoji: "🐠", rating: 4.6, tags: ["incontournable"], localTip: "Choisis petit bateau (<20 pax). Récifs intacts, mille couleurs." },
  { id: "eg-al1", country: "egypt", city: "alexandrie", category: "activites", title: "Bibliotheca Alexandrina", area: "Corniche", price: "70 EGP", emoji: "📚", rating: 4.7, tags: ["incontournable"], localTip: "Architecture moderne sublime, hommage à la bibliothèque antique. Musée inclus." },

];

export type UsefulApp = {
  name: string;
  emoji: string;
  desc: string;
  category?: string;
  country: string; // "thailand" | "algeria" | "global" | etc.
};

export const USEFUL_APPS: UsefulApp[] = [
  // Thaïlande
  { name: "Grab", emoji: "🚖", desc: "Taxi, scooter & livraison food. Le Uber d'Asie. Pratique partout.", category: "Transport", country: "thailand" },
  { name: "LINE MAN", emoji: "🛵", desc: "Concurrent direct de Grab, souvent moins cher (taxi, food, courses). 100% local thaï.", category: "Transport", country: "thailand" },
  { name: "Bolt", emoji: "⚡", desc: "Alternative à Grab, souvent moins cher à Bangkok & Phuket.", category: "Transport", country: "thailand" },
  { name: "Agoda", emoji: "🏨", desc: "Réservation hôtels, leader local avec meilleurs prix Asie.", category: "Hébergement", country: "thailand" },
  { name: "12Go Asia", emoji: "🚌", desc: "Trains, bus, ferries, vols intérieurs en 1 appli.", category: "Transport", country: "thailand" },
  { name: "TAGTHAi", emoji: "🎫", desc: "Pass officiel pour temples, transports et attractions thaïs.", category: "Tourisme", country: "thailand" },
  { name: "Line", emoji: "💬", desc: "WhatsApp local. Indispensable pour réservations & contacts.", category: "Communication", country: "thailand" },
  { name: "Foodpanda", emoji: "🐼", desc: "Livraison food alternative à Grab Food.", category: "Food", country: "thailand" },

  // Algérie
  { name: "Yassir", emoji: "🚗", desc: "Super-app algérienne : taxi, livraison food, courses. Indispensable.", category: "Transport", country: "algeria" },
  { name: "Heetch", emoji: "🚕", desc: "VTC francophone, présent à Alger et Oran.", category: "Transport", country: "algeria" },
  { name: "TemTem", emoji: "📦", desc: "Livraison food + courses, fort à Alger.", category: "Food", country: "algeria" },
  { name: "Booking", emoji: "🏨", desc: "Pour hôtels Algérie, Airbnb très peu présent.", category: "Hébergement", country: "algeria" },
  { name: "Algérie Poste", emoji: "📮", desc: "App pour carte Edahabia (paiement local).", category: "Argent", country: "algeria" },
  { name: "Mobilis / Djezzy", emoji: "📶", desc: "SIM à l'aéroport (~1000 DZD), pas d'eSIM. Apporte ton passeport.", category: "Connectivité", country: "algeria" },
  { name: "Tassili Airlines", emoji: "✈️", desc: "Pour vols intérieurs (Tamanrasset, Djanet).", category: "Transport", country: "algeria" },

  // Maroc
  { name: "inDrive", emoji: "🚗", desc: "VTC où tu proposes ton prix. Très populaire au Maroc.", category: "Transport", country: "morocco" },
  { name: "Careem", emoji: "🚕", desc: "VTC arabe (filiale Uber).", category: "Transport", country: "morocco" },
  { name: "Glovo", emoji: "🛵", desc: "Livraison food principale au Maroc.", category: "Food", country: "morocco" },

  // Turquie
  { name: "BiTaksi", emoji: "🚖", desc: "Taxis officiels Istanbul, compteur garanti.", category: "Transport", country: "turkey" },
  { name: "Yemeksepeti", emoji: "🍽️", desc: "Livraison food n°1 en Turquie.", category: "Food", country: "turkey" },

  // Indonésie
  { name: "Gojek", emoji: "🛵", desc: "Super-app indonésienne : moto, food, paiement.", category: "Transport", country: "indonesia" },

  // Vietnam
  { name: "Be", emoji: "🛺", desc: "Alternative locale à Grab au Vietnam.", category: "Transport", country: "vietnam" },
  { name: "ShopeeFood", emoji: "🍜", desc: "Livraison food très utilisée à HCM.", category: "Food", country: "vietnam" },

  // Égypte
  { name: "Uber Égypte", emoji: "🚗", desc: "Fonctionne bien au Caire et Alexandrie.", category: "Transport", country: "egypt" },
  { name: "Talabat", emoji: "🥘", desc: "Livraison food n°1 au Moyen-Orient.", category: "Food", country: "egypt" },

  // Global (utile partout)
  { name: "Google Translate", emoji: "🌐", desc: "Mode caméra pour menus. Télécharge le pack hors-ligne.", category: "Traduction", country: "global" },
  { name: "Airalo", emoji: "📶", desc: "eSIM data partout dans le monde en 2 minutes (sauf Algérie).", category: "Connectivité", country: "global" },
  { name: "XE Currency", emoji: "💱", desc: "Conversion devises en temps réel, offline.", category: "Argent", country: "global" },
  { name: "Maps.me", emoji: "🗺️", desc: "Cartes offline détaillées, sentiers inclus.", category: "Navigation", country: "global" },
  { name: "Wise", emoji: "💳", desc: "Carte sans frais pour retirer et payer (limité en Algérie).", category: "Argent", country: "global" },
  { name: "Booking", emoji: "🏨", desc: "Réservation hôtels, fonctionne quasi-partout.", category: "Hébergement", country: "global" },

  // Maroc - enrichissement
  { name: "ONCF", emoji: "🚆", desc: "App train Maroc : Casablanca, Marrakech, Tanger. TGV Al Boraq.", category: "Transport", country: "morocco" },
  { name: "CTM", emoji: "🚌", desc: "Compagnie bus longue distance. Réserve à l'avance.", category: "Transport", country: "morocco" },
  { name: "Roznama", emoji: "📅", desc: "Calendrier prières + jours fériés religieux marocains.", category: "Religion", country: "morocco" },

  // Turquie - enrichissement
  { name: "İBB CepTrafik", emoji: "🚦", desc: "Trafic Istanbul en temps réel + caméras ponts.", category: "Transport", country: "turkey" },
  { name: "Getir", emoji: "🛒", desc: "Livraison courses 10 min, inventeur du concept.", category: "Food", country: "turkey" },
  { name: "Trendyol", emoji: "🛍️", desc: "Amazon turc. Livraison rapide même à l'hôtel.", category: "Shopping", country: "turkey" },
  { name: "Türkiye Hava Durumu", emoji: "🌤️", desc: "Météo officielle MGM, fiable pour la Cappadoce (vols ballon).", category: "Météo", country: "turkey" },

  // Indonésie - enrichissement
  { name: "Traveloka", emoji: "✈️", desc: "Vols, hôtels, ferries inter-îles. Plus exhaustif que Booking en Indo.", category: "Transport", country: "indonesia" },
  { name: "PeduliLindungi", emoji: "🛡️", desc: "App santé requise dans certains lieux publics.", category: "Sécurité", country: "indonesia" },
  { name: "OVO", emoji: "💳", desc: "Paiement mobile partout en Indonésie. Crée un compte avec passeport.", category: "Argent", country: "indonesia" },

  // Vietnam - enrichissement
  { name: "Vietnam Airlines", emoji: "✈️", desc: "Vols intérieurs Hanoi-HCM-Da Nang. Compagnie nationale.", category: "Transport", country: "vietnam" },
  { name: "Baemin", emoji: "🥢", desc: "Livraison food coréenne, populaire HCM/Hanoi.", category: "Food", country: "vietnam" },
  { name: "Vietnam Weather", emoji: "🌧️", desc: "Saison mousson varie nord/sud. Vérifie avant départ.", category: "Météo", country: "vietnam" },
  { name: "MoMo", emoji: "💰", desc: "Paiement mobile et QR Vietnam. Marche avec passeport.", category: "Argent", country: "vietnam" },

  // Égypte - enrichissement
  { name: "Careem", emoji: "🚕", desc: "VTC fiable au Caire et Alexandrie. Évite faux taxis.", category: "Transport", country: "egypt" },
  { name: "InDriver", emoji: "🚗", desc: "Proposes ton prix, marche bien au Caire.", category: "Transport", country: "egypt" },
  { name: "Egyptair", emoji: "✈️", desc: "Vols domestiques Caire-Louxor-Hurghada-Sharm.", category: "Transport", country: "egypt" },
  { name: "Vodafone Cash", emoji: "📱", desc: "Paiement mobile + transferts. Carte SIM Vodafone à l'aéroport.", category: "Argent", country: "egypt" },


  // Tunisie
  { name: "Bolt", emoji: "⚡", desc: "VTC fiable à Tunis et Sousse, compteur garanti.", category: "Transport", country: "tunisia" },
  { name: "Glovo", emoji: "🛵", desc: "Livraison food principale en Tunisie.", category: "Food", country: "tunisia" },
  { name: "Ooredoo / Orange TN", emoji: "📶", desc: "SIM à l'aéroport (~20 TND), pas d'eSIM grand public.", category: "Connectivité", country: "tunisia" },

  // Inde
  { name: "Uber", emoji: "🚗", desc: "Excellent dans toutes les métropoles indiennes.", category: "Transport", country: "india" },
  { name: "Ola", emoji: "🚕", desc: "Alternative locale à Uber, souvent moins chère.", category: "Transport", country: "india" },
  { name: "Zomato", emoji: "🍛", desc: "Livraison food + avis restos. Indispensable.", category: "Food", country: "india" },
  { name: "Swiggy", emoji: "🥘", desc: "Concurrent de Zomato, livraison rapide.", category: "Food", country: "india" },
  { name: "IRCTC Rail Connect", emoji: "🚆", desc: "App officielle pour réserver les trains.", category: "Transport", country: "india" },
  { name: "Paytm / PhonePe", emoji: "📱", desc: "Paiement UPI roi en Inde. Compte avec passeport possible.", category: "Argent", country: "india" },

  // Sénégal
  { name: "Yango", emoji: "🚗", desc: "VTC russe très implanté à Dakar.", category: "Transport", country: "senegal" },
  { name: "Heetch", emoji: "🚕", desc: "VTC francophone à Dakar.", category: "Transport", country: "senegal" },
  { name: "Orange Money", emoji: "💰", desc: "Paiement mobile omniprésent.", category: "Argent", country: "senegal" },
  { name: "Wave", emoji: "🌊", desc: "Transferts d'argent moins chers qu'Orange Money.", category: "Argent", country: "senegal" },

  // Espagne
  { name: "Cabify", emoji: "🚖", desc: "VTC alternative à Uber, fort en Espagne.", category: "Transport", country: "spain" },
  { name: "Free Now", emoji: "🚕", desc: "Taxis officiels via app, prix au compteur.", category: "Transport", country: "spain" },
  { name: "Renfe", emoji: "🚆", desc: "App officielle pour AVE et trains régionaux.", category: "Transport", country: "spain" },
  { name: "ElTenedor (TheFork)", emoji: "🍽️", desc: "Réservation restos avec -30 à -50%.", category: "Food", country: "spain" },
  { name: "Bizum", emoji: "💸", desc: "Paiement entre proches via numéro (besoin compte ES).", category: "Argent", country: "spain" },
];

export type Challenge = {
  id: string;
  title: string;
  desc: string;
  emoji: string;
  points: number;
  country?: string; // si vide = global
};

export const CHALLENGES: Challenge[] = [
  // Génériques
  { id: "c-g1", title: "Apprends 10 mots locaux", desc: "Bonjour, merci, oui, non, bon, combien...", emoji: "🗣️", points: 30 },
  { id: "c-g2", title: "Goûte 5 street foods", desc: "5 plats différents au marché ou stand de rue.", emoji: "🍜", points: 50 },
  { id: "c-g3", title: "Évite une arnaque classique", desc: "Refuse poliment et reste calme.", emoji: "🛡️", points: 35 },
  { id: "c-g4", title: "Transport 100% local", desc: "Bus, métro ou minibus, comme un local.", emoji: "🚌", points: 20 },
  { id: "c-g5", title: "Marché de nuit / souk", desc: "Visite et achète quelque chose en négociant.", emoji: "🌃", points: 25 },
  { id: "c-g6", title: "Sunset sur un spot iconique", desc: "Choisis un point de vue mythique.", emoji: "🌅", points: 25 },
  // Thaïlande
  { id: "c-th1", country: "thailand", title: "Visite 3 temples thaïs", desc: "Wat Pho, Wat Arun, Doi Suthep...", emoji: "🛕", points: 40 },
  { id: "c-th2", country: "thailand", title: "Massage thaï traditionnel", desc: "Le vrai avec étirements, pas un spa.", emoji: "💆", points: 30 },
  { id: "c-th3", country: "thailand", title: "Île en longtail boat", desc: "Phi Phi, Railay, Ang Thong...", emoji: "⛵", points: 45 },
  { id: "c-th4", country: "thailand", title: "Cours de cuisine thaï", desc: "Apprends 4 plats traditionnels.", emoji: "👨‍🍳", points: 60 },
  // Algérie
  { id: "c-dz1", country: "algeria", title: "Visite la Casbah avec un guide", desc: "Patrimoine UNESCO, ne te perds pas seul.", emoji: "🕌", points: 40 },
  { id: "c-dz2", country: "algeria", title: "Goûte la chakhchoukha", desc: "Plat constantinois emblématique.", emoji: "🍛", points: 30 },
  { id: "c-dz3", country: "algeria", title: "Téléphérique d'Alger ou Constantine", desc: "Vues inoubliables sur la baie ou les gorges.", emoji: "🚠", points: 25 },
  { id: "c-dz4", country: "algeria", title: "Sahara : nuit sous les étoiles", desc: "Tamanrasset, Djanet ou Timimoun.", emoji: "🏜️", points: 80 },
];

export type Badge = {
  id: string;
  title: string;
  desc: string;
  emoji: string;
  threshold: number;
  color: string;
};

export const BADGES: Badge[] = [
  { id: "b1", title: "Premier pas", desc: "Tu as commencé ton voyage", emoji: "👣", threshold: 20, color: "var(--color-gold)" },
  { id: "b2", title: "Foodie", desc: "Tu manges comme un local", emoji: "🍜", threshold: 80, color: "var(--color-coral)" },
  { id: "b3", title: "Voyageur malin", desc: "Tu évites les pièges comme un pro", emoji: "🦊", threshold: 130, color: "var(--color-palm)" },
  { id: "b4", title: "Explorateur", desc: "Tu sors des sentiers battus", emoji: "🧭", threshold: 200, color: "var(--color-lagoon)" },
  { id: "b5", title: "Esprit zen", desc: "Cultures et traditions maîtrisées", emoji: "🧘", threshold: 280, color: "var(--color-jungle)" },
  { id: "b6", title: "Maître TripTips", desc: "Tu connais le monde mieux que ton voisin", emoji: "👑", threshold: 380, color: "var(--color-sunset)" },
];

export type SafetyTip = {
  id: string;
  country: string;
  title: string;
  desc: string;
  emoji: string;
  level: "info" | "warn" | "danger";
};

export const SAFETY_TIPS: SafetyTip[] = [
  // Thaïlande
  { id: "s-th1", country: "thailand", title: "Arnaque du tuk-tuk à 20฿", desc: "Tour de la ville à 20฿ = tournée de boutiques à commission. Refuse.", emoji: "🛺", level: "warn" },
  { id: "s-th2", country: "thailand", title: "Grand Palace fermé... non.", desc: "On te dira qu'il est fermé pour t'emmener ailleurs. Vérifie toi-même à l'entrée officielle.", emoji: "🏯", level: "warn" },
  { id: "s-th3", country: "thailand", title: "Scooter & caution passeport", desc: "Ne laisse JAMAIS ton passeport. Une copie suffit. Filme l'état du scooter avant.", emoji: "🛵", level: "danger" },
  { id: "s-th4", country: "thailand", title: "Taxi avec compteur (meter)", desc: "Exige le compteur. Sinon descends. À l'aéroport, file aux taxis officiels en bas.", emoji: "🚕", level: "info" },
  { id: "s-th5", country: "thailand", title: "Eau du robinet = non", desc: "Bois en bouteille ou filtrée. Glaçons en restaurant = ok (industriels).", emoji: "💧", level: "info" },
  { id: "s-th6", country: "thailand", title: "Lèse-majesté", desc: "Ne critique JAMAIS la famille royale. Loi très stricte, jusqu'à 15 ans de prison.", emoji: "👑", level: "danger" },

  // Algérie
  { id: "s-dz1", country: "algeria", title: "Change : marché noir vs banque", desc: "Le taux noir (Square Port Saïd) est 2x meilleur mais illégal et risqué (faux billets). Préfère bureaux officiels en hôtel.", emoji: "💵", level: "warn" },
  { id: "s-dz2", country: "algeria", title: "Faux taxis à l'aéroport", desc: "Prends les taxis officiels jaunes à la sortie ou commande un Yassir. Négocie le prix AVANT (~2500 DZD vers centre Alger).", emoji: "🚕", level: "warn" },
  { id: "s-dz3", country: "algeria", title: "Photos zones militaires/aéroport", desc: "Strictement interdites. Caserne, frontières, ports, ministères. Risque de garde-à-vue.", emoji: "📸", level: "danger" },
  { id: "s-dz4", country: "algeria", title: "Sud algérien : autorisation requise", desc: "Pour Tamanrasset, Djanet, Tassili : escorte/permission obligatoire. Passe par une agence locale agréée.", emoji: "🏜️", level: "danger" },
  { id: "s-dz5", country: "algeria", title: "Eau du robinet = bouteille", desc: "Bois eau Saïda, Lalla Khadidja, Ifri. Évite glaçons hors restos chics.", emoji: "💧", level: "info" },
  { id: "s-dz6", country: "algeria", title: "Ramadan : respect indispensable", desc: "Ne mange/bois/fume PAS en public la journée. Restos touristiques restent ouverts en arrière-salle.", emoji: "🌙", level: "warn" },
  { id: "s-dz7", country: "algeria", title: "Carte bancaire étrangère limitée", desc: "Visa/MC fonctionne UNIQUEMENT dans grands hôtels & rares restos chics. Prends beaucoup de cash (EUR à changer sur place).", emoji: "💳", level: "warn" },
  { id: "s-dz8", country: "algeria", title: "Casbah d'Alger : guide recommandé", desc: "Vols à l'arraché possibles si tu te perds. Prends un guide officiel OPGI, sois prudent avec ton téléphone.", emoji: "🚨", level: "warn" },
  { id: "s-dz9", country: "algeria", title: "Religion : pas de prosélytisme", desc: "Évangélisation interdite par loi. Discrétion sur les sujets religieux/politiques.", emoji: "⚖️", level: "info" },

  // Maroc
  { id: "s-ma1", country: "morocco", title: "Faux guides à la médina", desc: "Refuse poliment ou prends un guide officiel à l'office du tourisme.", emoji: "🧭", level: "warn" },
  { id: "s-ma2", country: "morocco", title: "Photos avec animaux à Jemaa el-Fna", desc: "Pieuvres, serpents, singes : prix grimpe vite. Demande le prix avant ou refuse.", emoji: "🐍", level: "warn" },

  // Turquie
  { id: "s-tr1", country: "turkey", title: "Bars à arnaque (raki bars)", desc: "Strip-bars qui ajoutent des consos hors de prix. Évite les invitations dans la rue.", emoji: "🍷", level: "danger" },
  { id: "s-tr2", country: "turkey", title: "Cireur qui laisse tomber sa brosse", desc: "Tu la ramasses, il insiste pour te cirer = paiement forcé. Refuse direct.", emoji: "👞", level: "warn" },

  // Indonésie
  { id: "s-id1", country: "indonesia", title: "Scooter : permis international", desc: "Sans = amende police 300k IDR + assurance nulle si accident.", emoji: "🛵", level: "danger" },
  { id: "s-id2", country: "indonesia", title: "Singes à Uluwatu et Ubud", desc: "Volent lunettes, casquettes, téléphones. Garde tout serré.", emoji: "🐒", level: "warn" },

  // Vietnam
  { id: "s-vn1", country: "vietnam", title: "Trafic à HCM/Hanoi", desc: "Traverse lentement, sans courir. Les scooters t'évitent si tu es prévisible.", emoji: "🛵", level: "warn" },

  // Égypte
  { id: "s-eg1", country: "egypt", title: "Bakchich systématique", desc: "Demandé partout (toilettes, photos, infos). Garde des billets de 5-10 EGP.", emoji: "💵", level: "info" },
  { id: "s-eg2", country: "egypt", title: "Chameaux et chevaux à Gizeh", desc: "Prix annoncé bas, ils refusent de te faire descendre sans bakchich. Négocie A/R avant.", emoji: "🐫", level: "warn" },

  // Maroc - enrichissement
  { id: "s-ma3", country: "morocco", title: "Vol à l'arraché en scooter (Marrakech)", desc: "Garde ton sac côté trottoir. Téléphone JAMAIS en main au feu rouge.", emoji: "🛵", level: "warn" },
  { id: "s-ma4", country: "morocco", title: "'Suivez-moi je vous montre' = arnaque", desc: "Quelqu'un t'oriente, te conduit en boutique. Demande bakchich après. Refuse direct.", emoji: "🧭", level: "warn" },
  { id: "s-ma5", country: "morocco", title: "Taxi sans compteur = +200%", desc: "Petit taxi rouge : exige le compteur (3-5 km = 20-30 MAD). Sinon descends.", emoji: "🚕", level: "warn" },
  { id: "s-ma6", country: "morocco", title: "Cannabis dans le Rif = piège", desc: "Vendeurs souvent liés à la police. Risque arrestation + amende lourde.", emoji: "🚬", level: "danger" },
  { id: "s-ma7", country: "morocco", title: "Hammams pour touristes vs locaux", desc: "Hammam local = 30 MAD vs spa hôtel = 600 MAD. Demande à ton riad pour un vrai.", emoji: "🛁", level: "info" },
  { id: "s-ma8", country: "morocco", title: "Henné noir = brûlures graves", desc: "Henné naturel orange/marron OK. Le noir contient PPD, peut brûler la peau.", emoji: "🤚", level: "danger" },
  { id: "s-ma9", country: "morocco", title: "Eau du robinet = bouteille", desc: "Bois Sidi Ali, Aïn Saïss. Évite glaçons hors restos haut de gamme.", emoji: "💧", level: "info" },

  // Turquie - enrichissement
  { id: "s-tr3", country: "turkey", title: "Taxi : trafic compteur 'cassé'", desc: "Refuse si compteur 'cassé'. Utilise BiTaksi (compteur garanti) ou Bolt.", emoji: "🚖", level: "warn" },
  { id: "s-tr4", country: "turkey", title: "Échange de billets aéroport", desc: "Taux catastrophique. Change minimum à l'arrivée, prends en ville (Grand Bazar).", emoji: "💱", level: "info" },
  { id: "s-tr5", country: "turkey", title: "Vols par 'aide' bagage métro", desc: "Quelqu'un t'aide à monter ta valise dans le métro Istanbul = poche vidée. Refuse.", emoji: "🎒", level: "warn" },
  { id: "s-tr6", country: "turkey", title: "Vapoter = amende lourde", desc: "Cigarette électronique interdite. Confiscation aéroport + amende possible.", emoji: "🚭", level: "danger" },
  { id: "s-tr7", country: "turkey", title: "Antiquités : douanes très strictes", desc: "Pierre/objet 'ancien' vendu en souk = saisie + procès à la sortie. Refuse.", emoji: "🏺", level: "danger" },
  { id: "s-tr8", country: "turkey", title: "Eau du robinet : non Istanbul", desc: "Bois en bouteille (Erikli, Hayat). OK pour brossage des dents.", emoji: "💧", level: "info" },

  // Indonésie - enrichissement
  { id: "s-id3", country: "indonesia", title: "Méthanol dans cocktails bon marché", desc: "Cocktails très bon marché = arak frelaté = méthanol = mort/cécité. Évite les jungle juice.", emoji: "🍹", level: "danger" },
  { id: "s-id4", country: "indonesia", title: "Drogues à Bali = peine de mort", desc: "Trafic = peloton d'exécution. Possession = Kerobokan. Refuse TOUT, même un joint.", emoji: "🚬", level: "danger" },
  { id: "s-id5", country: "indonesia", title: "Vol scooter sans permis = 0 assurance", desc: "Sans permis international, ton assurance ne te couvre pas. Hôpitaux chers cash.", emoji: "🛵", level: "danger" },
  { id: "s-id6", country: "indonesia", title: "Faux billet 100k IDR", desc: "Refuse billets pliés/déchirés. Compte ton change. Préfère ATM banque (BCA, Mandiri).", emoji: "💵", level: "warn" },
  { id: "s-id7", country: "indonesia", title: "Bali belly (tourista) ultra fréquent", desc: "Pris probios + Smecta. Évite glaçons dans warungs douteux. Mange où il y a du monde local.", emoji: "🤢", level: "info" },
  { id: "s-id8", country: "indonesia", title: "Tsunamis : zones côtières", desc: "Sirène = monte sur hauteur immédiatement. Pas attendre vague visible.", emoji: "🌊", level: "warn" },

  // Vietnam - enrichissement
  { id: "s-vn2", country: "vietnam", title: "Cyclo pousse : prix x10 sans accord", desc: "Fixe prix + durée AVANT (30k VND/15 min raisonnable). Sinon ils inventent.", emoji: "🚲", level: "warn" },
  { id: "s-vn3", country: "vietnam", title: "Taxi piège aéroport Hanoi/HCM", desc: "Uniquement Vinasun ou Mai Linh (couleurs précises). Sinon Grab depuis l'app.", emoji: "🚕", level: "warn" },
  { id: "s-vn4", country: "vietnam", title: "Cireur qui détruit ta chaussure", desc: "Refuse cireur de rue. Découpe la semelle 'pour réparer' = paiement forcé.", emoji: "👞", level: "warn" },
  { id: "s-vn5", country: "vietnam", title: "Eau robinet = bouteille toujours", desc: "Aquafina, La Vie. Vérifie capsule scellée. Glaçons OK en chaînes/restos modernes.", emoji: "💧", level: "info" },
  { id: "s-vn6", country: "vietnam", title: "Mousson : juin-septembre Nord et Centre", desc: "Inondations Hoi An et Hué fréquentes. Vérifie météo + assurance annulation.", emoji: "🌧️", level: "info" },
  { id: "s-vn7", country: "vietnam", title: "Drogues = prison ou peine de mort", desc: "Possession >600g héroïne = exécution. Cannabis = prison ferme. Zéro tolérance.", emoji: "🚬", level: "danger" },

  // Égypte - enrichissement
  { id: "s-eg3", country: "egypt", title: "Faux policier qui veut tes papiers", desc: "Vrai policier ne demande pas argent. Demande badge + va au poste si insiste.", emoji: "👮", level: "warn" },
  { id: "s-eg4", country: "egypt", title: "Pyramides : guide chameau forcé", desc: "Refuse ceux qui te 'montrent l'entrée'. Achète ticket UNIQUEMENT au guichet officiel.", emoji: "🐫", level: "warn" },
  { id: "s-eg5", country: "egypt", title: "Photos avec gens = bakchich", desc: "Demande AVANT. Sinon scène + paiement forcé. Refuse poliment 'la, shukran'.", emoji: "📸", level: "info" },
  { id: "s-eg6", country: "egypt", title: "Femmes seules : harcèlement courant", desc: "Tenue couvrante. Wagon métro réservé femmes. Refuse contact appuyé direct.", emoji: "⚠️", level: "warn" },
  { id: "s-eg7", country: "egypt", title: "Tramadol et opiacés = drogue dure", desc: "Médicaments codéine/tramadol saisis à l'aéroport. Ordonnance traduite obligatoire.", emoji: "💊", level: "danger" },
  { id: "s-eg8", country: "egypt", title: "Croisière Nil : choisis 5* sérieux", desc: "Bateaux discount = hygiène limite. Préfère Movenpick, Sonesta, Oberoi.", emoji: "🛳️", level: "info" },
  { id: "s-eg9", country: "egypt", title: "Eau robinet : non, glaçons non", desc: "Bois Baraka, Nestlé Pure. Brossage dents en bouteille aussi au Caire.", emoji: "💧", level: "info" },


  // Tunisie
  { id: "s-tn1", country: "tunisia", title: "Faux guides à la médina de Tunis", desc: "Refuse les rabatteurs qui te 'montrent le chemin' = boutiques à commission. Garde Google Maps.", emoji: "🧭", level: "warn" },
  { id: "s-tn2", country: "tunisia", title: "Taxis sans compteur", desc: "Exige le compteur (taximètre). Sinon refuse. Tarif majoré la nuit (+50% officiel).", emoji: "🚕", level: "warn" },
  { id: "s-tn3", country: "tunisia", title: "Photos de zones sensibles", desc: "Ministères, ambassades, casernes : interdit. À éviter aussi près des frontières libyennes.", emoji: "📸", level: "danger" },
  { id: "s-tn4", country: "tunisia", title: "Désert : agence agréée obligatoire", desc: "Pour le Sud (Douz, Tozeur, Ksar Ghilane), passe par une agence locale. Ne pars jamais seul en 4x4.", emoji: "🏜️", level: "warn" },
  { id: "s-tn5", country: "tunisia", title: "Eau du robinet = bouteille", desc: "Évite, surtout en été. Marques locales : Safia, Aïn Garci.", emoji: "💧", level: "info" },

  // Inde
  { id: "s-in1", country: "india", title: "Arnaque du faux office du tourisme", desc: "Faux 'Government Tourist Office' à Delhi pour vendre des tours hors de prix. Va uniquement chez India Tourism (Janpath).", emoji: "🏢", level: "warn" },
  { id: "s-in2", country: "india", title: "Tuk-tuk : compteur ou prix avant", desc: "Refuse 'compteur cassé'. Fixe le prix AVANT ou utilise Uber/Ola.", emoji: "🛺", level: "warn" },
  { id: "s-in3", country: "india", title: "Delhi belly : prévention essentielle", desc: "Eau bouteille capsulée uniquement. Pas de glaçons sauf hôtel chic. Probiotiques avant départ.", emoji: "🤢", level: "warn" },
  { id: "s-in4", country: "india", title: "Femmes seules : vigilance", desc: "Tenue couvrante. Évite trains de nuit en compartiment mixte. Wagon métro réservé femmes (Delhi).", emoji: "⚠️", level: "warn" },
  { id: "s-in5", country: "india", title: "Trains : réserve via IRCTC, pas via rabatteurs", desc: "Faux agents à la gare 'le train est annulé' = tour overpriced. Va au comptoir Foreign Tourist.", emoji: "🚆", level: "warn" },
  { id: "s-in6", country: "india", title: "Drogues à Goa = piège policier", desc: "Vendeurs souvent liés à la police locale. Amende énorme ou prison.", emoji: "🚬", level: "danger" },
  { id: "s-in7", country: "india", title: "Vaches sacrées et temples", desc: "Ne touche jamais une vache. Chaussures retirées dans tout temple, cuir parfois interdit.", emoji: "🐄", level: "info" },

  // Sénégal
  { id: "s-sn1", country: "senegal", title: "Faux guides 'amis de la France'", desc: "À Dakar et Saint-Louis, refuse poliment ('non merci, ça va'). Insistance fréquente mais sans danger.", emoji: "🧭", level: "info" },
  { id: "s-sn2", country: "senegal", title: "Cars rapides : exotique mais bondé", desc: "Pittoresque mais risqué (vitesse, pickpockets). Préfère Yango/taxi pour les longues distances.", emoji: "🚐", level: "warn" },
  { id: "s-sn3", country: "senegal", title: "Paludisme : prophylaxie recommandée", desc: "Consulte avant départ. Anti-moustiques DEET 30%+ obligatoire le soir.", emoji: "🦟", level: "warn" },
  { id: "s-sn4", country: "senegal", title: "Eau du robinet = bouteille", desc: "Bois Kirène ou Cristaline locale. Évite glaçons hors hôtels.", emoji: "💧", level: "info" },
  { id: "s-sn5", country: "senegal", title: "Photos de personnes : demande avant", desc: "Surtout marabouts, femmes voilées. 'Photo, s'il te plaît ?' avec sourire.", emoji: "📸", level: "info" },

  // Espagne
  { id: "s-es1", country: "spain", title: "Pickpockets à Barcelone (Rambla, métro L3)", desc: "Spécialistes ultra rapides. Sac devant toi, téléphone JAMAIS sur la table en terrasse.", emoji: "🎒", level: "warn" },
  { id: "s-es2", country: "spain", title: "Faux pétitions / faux sourds", desc: "Distraction pour piquer ton portefeuille. Ignore et continue.", emoji: "📋", level: "warn" },
  { id: "s-es3", country: "spain", title: "Distributeur : carte avalée 'arnaque'", desc: "Si carte coincée, n'écoute personne qui 'aide'. Bloque immédiatement via ton app banque.", emoji: "💳", level: "warn" },
  { id: "s-es4", country: "spain", title: "Restos touristiques 'menu del día' piégés", desc: "Près de la Sagrada Família/Sol : addition gonflée. Vérifie carte affichée + prix avant.", emoji: "🍽️", level: "info" },
  { id: "s-es5", country: "spain", title: "Plages : objets jamais sans surveillance", desc: "Vols éclair pendant la baignade. Sacoche étanche dans l'eau ou laisse tout à l'hôtel.", emoji: "🏖️", level: "warn" },
];

export type ChecklistItem = { id: string; country: string; label: string; cat: string };
export const CHECKLIST: ChecklistItem[] = [
  // Thaïlande
  { id: "ck-th1", country: "thailand", label: "Acheter une eSIM (Airalo)", cat: "Connectivité" },
  { id: "ck-th2", country: "thailand", label: "Installer Grab + LINE MAN + Bolt", cat: "Transport" },
  { id: "ck-th3", country: "thailand", label: "Installer Agoda + 12Go", cat: "Réservations" },
  { id: "ck-th4", country: "thailand", label: "Télécharger Google Translate (pack thaï offline)", cat: "Traduction" },
  { id: "ck-th5", country: "thailand", label: "Carte sans frais (Wise / Revolut)", cat: "Argent" },
  { id: "ck-th6", country: "thailand", label: "Photocopie du passeport (location scooter)", cat: "Papiers" },
  { id: "ck-th7", country: "thailand", label: "Permis de conduire international", cat: "Papiers" },
  { id: "ck-th8", country: "thailand", label: "Assurance voyage (scooter inclus)", cat: "Sécurité" },
  { id: "ck-th9", country: "thailand", label: "Adaptateur prise (type A/B/C)", cat: "Équipement" },
  { id: "ck-th10", country: "thailand", label: "Tenue couvrante pour les temples", cat: "Équipement" },
  { id: "ck-th11", country: "thailand", label: "Remplir le TDAC (arrival card)", cat: "Papiers" },

  // Algérie
  { id: "ck-dz1", country: "algeria", label: "Visa Algérie (~3 semaines délai)", cat: "Papiers" },
  { id: "ck-dz2", country: "algeria", label: "Passeport valide 6 mois mini", cat: "Papiers" },
  { id: "ck-dz3", country: "algeria", label: "Réserver hôtel (justificatif visa)", cat: "Papiers" },
  { id: "ck-dz4", country: "algeria", label: "Prévoir CASH EUR (à changer sur place)", cat: "Argent" },
  { id: "ck-dz5", country: "algeria", label: "Installer Yassir + Heetch", cat: "Transport" },
  { id: "ck-dz6", country: "algeria", label: "Maps.me + cartes offline", cat: "Navigation" },
  { id: "ck-dz7", country: "algeria", label: "Photocopies passeport + visa", cat: "Papiers" },
  { id: "ck-dz8", country: "algeria", label: "Adaptateur type C/E (220V)", cat: "Équipement" },
  { id: "ck-dz9", country: "algeria", label: "Tenue couvrante (mosquées + zones rurales)", cat: "Équipement" },
  { id: "ck-dz10", country: "algeria", label: "Autorisation Sud si Sahara", cat: "Papiers" },
  { id: "ck-dz11", country: "algeria", label: "Assurance voyage incluant Algérie", cat: "Sécurité" },
  { id: "ck-dz12", country: "algeria", label: "Numéros utiles : Ambassade + 17 (police)", cat: "Sécurité" },

  // Maroc
  { id: "ck-ma1", country: "morocco", label: "eSIM Inwi/Orange ou SIM locale", cat: "Connectivité" },
  { id: "ck-ma2", country: "morocco", label: "Installer inDrive + Careem", cat: "Transport" },
  { id: "ck-ma3", country: "morocco", label: "Cash MAD (change à l'arrivée)", cat: "Argent" },
  { id: "ck-ma4", country: "morocco", label: "Carte sans frais (Wise/Revolut)", cat: "Argent" },
  { id: "ck-ma5", country: "morocco", label: "Tenue couvrante (médina, mosquées)", cat: "Équipement" },

  // Turquie
  { id: "ck-tr1", country: "turkey", label: "eSIM Airalo (Turkcell perf)", cat: "Connectivité" },
  { id: "ck-tr2", country: "turkey", label: "Istanbulkart à l'aéroport", cat: "Transport" },
  { id: "ck-tr3", country: "turkey", label: "Installer BiTaksi", cat: "Transport" },

  // Indonésie
  { id: "ck-id1", country: "indonesia", label: "VOA / e-VOA en ligne", cat: "Papiers" },
  { id: "ck-id2", country: "indonesia", label: "Permis international (scooter)", cat: "Papiers" },
  { id: "ck-id3", country: "indonesia", label: "Installer Gojek + Grab", cat: "Transport" },
  { id: "ck-id4", country: "indonesia", label: "eSIM Airalo", cat: "Connectivité" },

  // Vietnam
  { id: "ck-vn1", country: "vietnam", label: "e-visa Vietnam (3 jours délai)", cat: "Papiers" },
  { id: "ck-vn2", country: "vietnam", label: "Installer Grab + Be", cat: "Transport" },
  { id: "ck-vn3", country: "vietnam", label: "SIM Viettel à l'aéroport", cat: "Connectivité" },

  // Égypte
  { id: "ck-eg1", country: "egypt", label: "Visa à l'arrivée (25 USD cash)", cat: "Papiers" },
  { id: "ck-eg2", country: "egypt", label: "Installer Uber", cat: "Transport" },
  { id: "ck-eg3", country: "egypt", label: "Petits billets EGP (bakchich)", cat: "Argent" },

  // Maroc - enrichissement
  { id: "ck-ma6", country: "morocco", label: "Adaptateur prise type C/E (220V)", cat: "Équipement" },
  { id: "ck-ma7", country: "morocco", label: "Assurance voyage + scooter", cat: "Sécurité" },
  { id: "ck-ma8", country: "morocco", label: "Booking + Riad réservés à l'avance", cat: "Réservations" },
  { id: "ck-ma9", country: "morocco", label: "App ONCF (trains)", cat: "Transport" },

  // Turquie - enrichissement
  { id: "ck-tr4", country: "turkey", label: "Vignette douane si voiture perso", cat: "Papiers" },
  { id: "ck-tr5", country: "turkey", label: "Assurance hammam/ballons Cappadoce", cat: "Sécurité" },
  { id: "ck-tr6", country: "turkey", label: "Adaptateur type F (220V)", cat: "Équipement" },
  { id: "ck-tr7", country: "turkey", label: "Réserver vol ballon 1 mois avant", cat: "Réservations" },

  // Indonésie - enrichissement
  { id: "ck-id5", country: "indonesia", label: "Vaccin typhoïde + hépatite A", cat: "Santé" },
  { id: "ck-id6", country: "indonesia", label: "Anti-moustiques DEET 30%+", cat: "Santé" },
  { id: "ck-id7", country: "indonesia", label: "Médicaments tourista (Smecta)", cat: "Santé" },
  { id: "ck-id8", country: "indonesia", label: "Sarong (temples balinais)", cat: "Équipement" },
  { id: "ck-id9", country: "indonesia", label: "Adaptateur type C/F (230V)", cat: "Équipement" },

  // Vietnam - enrichissement
  { id: "ck-vn4", country: "vietnam", label: "Vaccins hépatite A + typhoïde", cat: "Santé" },
  { id: "ck-vn5", country: "vietnam", label: "K-way + chaussures sèches (mousson)", cat: "Équipement" },
  { id: "ck-vn6", country: "vietnam", label: "Adaptateur type A/C (220V)", cat: "Équipement" },
  { id: "ck-vn7", country: "vietnam", label: "Tenue pour pagodes (couvrante)", cat: "Équipement" },

  // Égypte - enrichissement
  { id: "ck-eg4", country: "egypt", label: "Photos passeport (visa à l'arrivée)", cat: "Papiers" },
  { id: "ck-eg5", country: "egypt", label: "Vaccins hépatite A + typhoïde", cat: "Santé" },
  { id: "ck-eg6", country: "egypt", label: "Lunettes soleil + chapeau (sites)", cat: "Équipement" },
  { id: "ck-eg7", country: "egypt", label: "Adaptateur type C/F (220V)", cat: "Équipement" },
  { id: "ck-eg8", country: "egypt", label: "Tenue couvrante + foulard", cat: "Équipement" },


  // Tunisie
  { id: "ck-tn1", country: "tunisia", label: "Passeport valide 3 mois après retour", cat: "Papiers" },
  { id: "ck-tn2", country: "tunisia", label: "SIM Ooredoo/Orange à l'aéroport", cat: "Connectivité" },
  { id: "ck-tn3", country: "tunisia", label: "Installer Bolt + Glovo", cat: "Transport" },
  { id: "ck-tn4", country: "tunisia", label: "Cash EUR à changer sur place", cat: "Argent" },
  { id: "ck-tn5", country: "tunisia", label: "Adaptateur type C/E (230V)", cat: "Équipement" },
  { id: "ck-tn6", country: "tunisia", label: "Tenue couvrante (médinas, mosquées)", cat: "Équipement" },

  // Inde
  { id: "ck-in1", country: "india", label: "e-visa Inde (5 jours délai)", cat: "Papiers" },
  { id: "ck-in2", country: "india", label: "Vaccins typhoïde + hépatite A + rage", cat: "Santé" },
  { id: "ck-in3", country: "india", label: "Prophylaxie palu (selon région/saison)", cat: "Santé" },
  { id: "ck-in4", country: "india", label: "Installer Uber + Ola + Zomato", cat: "Transport" },
  { id: "ck-in5", country: "india", label: "SIM Airtel/Jio avec passeport", cat: "Connectivité" },
  { id: "ck-in6", country: "india", label: "Cash INR (change à l'aéroport)", cat: "Argent" },
  { id: "ck-in7", country: "india", label: "Médicaments tourista + probiotiques", cat: "Santé" },
  { id: "ck-in8", country: "india", label: "Tenue couvrante (temples, monuments)", cat: "Équipement" },
  { id: "ck-in9", country: "india", label: "Adaptateur type C/D/M (230V)", cat: "Équipement" },

  // Sénégal
  { id: "ck-sn1", country: "senegal", label: "Vaccin fièvre jaune obligatoire", cat: "Santé" },
  { id: "ck-sn2", country: "senegal", label: "Prophylaxie paludisme", cat: "Santé" },
  { id: "ck-sn3", country: "senegal", label: "Anti-moustiques DEET 30%+", cat: "Santé" },
  { id: "ck-sn4", country: "senegal", label: "Installer Yango + Heetch", cat: "Transport" },
  { id: "ck-sn5", country: "senegal", label: "SIM Orange/Free à l'aéroport", cat: "Connectivité" },
  { id: "ck-sn6", country: "senegal", label: "Cash XOF (change à l'arrivée)", cat: "Argent" },
  { id: "ck-sn7", country: "senegal", label: "Adaptateur type C/E (230V)", cat: "Équipement" },

  // Espagne
  { id: "ck-es1", country: "spain", label: "Carte d'identité ou passeport (UE)", cat: "Papiers" },
  { id: "ck-es2", country: "spain", label: "Carte européenne d'assurance maladie", cat: "Santé" },
  { id: "ck-es3", country: "spain", label: "eSIM Airalo / forfait UE free roaming", cat: "Connectivité" },
  { id: "ck-es4", country: "spain", label: "Installer Cabify + Free Now + ElTenedor", cat: "Transport" },
  { id: "ck-es5", country: "spain", label: "Sacoche anti-vol (Barcelone)", cat: "Équipement" },
];

export type Law = {
  id: string;
  country: string;
  emoji: string;
  title: string;
  level: "critique" | "important" | "bon-à-savoir";
  category: "Drogues" | "Royauté/État" | "Religion" | "Tenue" | "Alcool" | "LGBT" | "Photo" | "Conduite" | "Argent" | "Mœurs";
  description: string;
  penalty?: string;
  tip?: string;
};

export const LAWS: Law[] = [
  // ============ THAÏLANDE ============
  { id: "law-th1", country: "thailand", emoji: "👑", title: "Lèse-majesté : ne JAMAIS critiquer la famille royale", level: "critique", category: "Royauté/État",
    description: "Article 112 : insulter, diffamer ou menacer le roi, la reine, l'héritier ou le régent est un crime. Même un post Facebook, un billet abîmé (la photo du roi est dessus) ou marcher sur un billet compte.",
    penalty: "3 à 15 ans de prison par chef d'accusation",
    tip: "Ne plaisante jamais sur la royauté, même entre amis. Lève-toi pour l'hymne royal (18h dans les gares/parcs)." },
  { id: "law-th2", country: "thailand", emoji: "🚬", title: "Drogues : tolérance zéro (sauf cannabis encadré)", level: "critique", category: "Drogues",
    description: "Cocaïne, ecstasy, MDMA, kétamine, méthamphétamine = peine de mort possible pour trafic, longues peines pour possession. Le cannabis est dépénalisé mais réglementé (interdit en public, <20 ans, femmes enceintes).",
    penalty: "Jusqu'à la peine de mort pour trafic",
    tip: "Refuse tout produit offert dans un bar/Full Moon Party. Les contrôles ciblent les touristes." },
  { id: "law-th3", country: "thailand", emoji: "🚭", title: "Cigarette électronique = INTERDITE", level: "critique", category: "Mœurs",
    description: "Vapoter, vendre ou même importer une e-cig/vape est illégal depuis 2014. Contrôles aéroport fréquents.",
    penalty: "Confiscation + amende lourde + jusqu'à 10 ans",
    tip: "Laisse ta vape à la maison. Sérieusement." },
  { id: "law-th4", country: "thailand", emoji: "🛕", title: "Respect strict des temples", level: "important", category: "Religion",
    description: "Épaules et genoux couverts, chaussures retirées, ne pointe pas les pieds vers un Bouddha, ne touche pas un moine si tu es une femme.",
    tip: "Garde un paréo léger dans ton sac." },
  { id: "law-th5", country: "thailand", emoji: "🍺", title: "Alcool : horaires stricts", level: "important", category: "Alcool",
    description: "Vente uniquement 11h-14h et 17h-minuit. Interdit les jours de fêtes bouddhistes et la veille d'élections. Pas d'alcool dans les temples ni dans certains parcs.",
    tip: "Fais tes stocks avant 14h pour l'apéro plage." },

  // ============ ALGÉRIE ============
  { id: "law-dz1", country: "algeria", emoji: "📸", title: "Photos interdites : militaire, police, infrastructures", level: "critique", category: "Photo",
    description: "Photographier un poste de police, un militaire, un aéroport, un pont, un barrage ou un palais présidentiel = soupçon d'espionnage. Très sérieux.",
    penalty: "Garde à vue, confiscation matériel, jusqu'à plusieurs années",
    tip: "Demande TOUJOURS avant. Dans le doute, range l'appareil." },
  { id: "law-dz2", country: "algeria", emoji: "🚬", title: "Drogues : très lourdes peines", level: "critique", category: "Drogues",
    description: "Possession, consommation ou trafic = prison ferme. Cannabis inclus, malgré la production locale.",
    penalty: "2 à 20 ans + amendes lourdes" },
  { id: "law-dz3", country: "algeria", emoji: "🍺", title: "Alcool : vente très restreinte", level: "important", category: "Alcool",
    description: "Vente interdite le vendredi, jours fériés et tout le Ramadan. Pas d'alcool en public. Manger/boire en public pendant le Ramadan peut entraîner une arrestation.",
    tip: "Hôtels et restos classés peuvent servir. Discrétion." },
  { id: "law-dz4", country: "algeria", emoji: "🏳️‍🌈", title: "Homosexualité : criminalisée", level: "critique", category: "LGBT",
    description: "Article 338 du code pénal. Toute relation entre personnes de même sexe est interdite. Affichage public à éviter absolument.",
    penalty: "2 mois à 2 ans + amende" },
  { id: "law-dz5", country: "algeria", emoji: "👗", title: "Tenue : couvrante, surtout pour les femmes", level: "important", category: "Tenue",
    description: "Pas obligatoire de se voiler mais épaules, décolleté et jambes couverts hors plages/hôtels. Évite shorts courts en ville.",
    tip: "Un foulard léger dans le sac est utile pour les mosquées." },
  { id: "law-dz6", country: "algeria", emoji: "💱", title: "Change au noir : illégal mais omniprésent", level: "important", category: "Argent",
    description: "Le change parallèle (Square Port Saïd, Alger) offre 2x le taux officiel mais c'est illégal. Risque d'arnaque ou de contrôle.",
    tip: "Petits montants, change recommandé via hôtel ou agence officielle pour la sécurité." },
  { id: "law-dz7", country: "algeria", emoji: "🚗", title: "Conduite : ceinture, alcool zéro", level: "bon-à-savoir", category: "Conduite",
    description: "Alcoolémie 0,00. Ceinture obligatoire avant + arrière. Permis international requis.",
    tip: "Routes sahariennes : escorte parfois obligatoire selon zones." },

  // ============ MAROC ============
  { id: "law-ma1", country: "morocco", emoji: "🚬", title: "Cannabis (kif) : illégal malgré la culture", level: "critique", category: "Drogues",
    description: "Achat/consommation reste un délit pour les touristes. Rif = zone à risque, vendeurs liés à la police parfois.",
    penalty: "Amende lourde, prison ferme possible" },
  { id: "law-ma2", country: "morocco", emoji: "🏳️‍🌈", title: "Homosexualité : article 489 — interdite", level: "critique", category: "LGBT",
    description: "Relations entre personnes de même sexe punies. Discrétion totale exigée en public.",
    penalty: "6 mois à 3 ans + amende" },
  { id: "law-ma3", country: "morocco", emoji: "🕌", title: "Mosquées : interdites aux non-musulmans", level: "important", category: "Religion",
    description: "Sauf exceptions (Hassan II à Casablanca). Ne pas entrer sans autorisation.",
    tip: "Tenue couvrante près des lieux de culte." },
  { id: "law-ma4", country: "morocco", emoji: "💑", title: "Cohabitation non-mariés", level: "bon-à-savoir", category: "Mœurs",
    description: "Officiellement interdite pour les Marocains. Tolérée pour touristes étrangers en hôtel. Riads peuvent demander preuves.",
    tip: "Réserve un hôtel classé pour éviter les questions." },
  { id: "law-ma5", country: "morocco", emoji: "🌙", title: "Ramadan : manger en public mal vu", level: "important", category: "Religion",
    description: "Pas illégal pour les étrangers mais très mal perçu. Cafés/restos fermés le jour dans les petites villes.",
    tip: "Mange à l'hôtel ou discrètement." },

  // ============ TURQUIE ============
  { id: "law-tr1", country: "turkey", emoji: "🇹🇷", title: "Insulter Atatürk ou le drapeau = délit", level: "critique", category: "Royauté/État",
    description: "Loi 5816 : protège la mémoire d'Atatürk. Ne déchire pas un billet, ne pose pas un pied sur un drapeau, pas de blague.",
    penalty: "1 à 3 ans de prison" },
  { id: "law-tr2", country: "turkey", emoji: "🏺", title: "Antiquités : exportation interdite", level: "critique", category: "Mœurs",
    description: "Sortir une pièce archéologique, même un caillou romain trouvé au sol = trafic de biens culturels.",
    penalty: "5 à 12 ans de prison",
    tip: "N'achète qu'avec certificat officiel." },
  { id: "law-tr3", country: "turkey", emoji: "🚬", title: "Drogues : tolérance zéro", level: "critique", category: "Drogues",
    description: "Cannabis inclus. Contrôles fréquents à Istanbul (Taksim, festivals).",
    penalty: "2 à 5 ans minimum" },
  { id: "law-tr4", country: "turkey", emoji: "🕌", title: "Mosquées : règles strictes", level: "important", category: "Religion",
    description: "Femmes : foulard + épaules/genoux couverts. Hommes : pantalon long. Pas de visite pendant la prière.",
    tip: "Foulards prêtés à l'entrée de la Mosquée Bleue." },

  // ============ INDONÉSIE ============
  { id: "law-id1", country: "indonesia", emoji: "🚬", title: "Drogues : peine de mort à Bali", level: "critique", category: "Drogues",
    description: "Trafic = peloton d'exécution (cas réels). Possession = des années de prison à Kerobokan. Contrôles aéroport Denpasar systématiques.",
    penalty: "Jusqu'à la peine de mort",
    tip: "Ne porte JAMAIS un sac pour quelqu'un d'autre." },
  { id: "law-id2", country: "indonesia", emoji: "💑", title: "Sexe hors mariage : nouveau code pénal", level: "important", category: "Mœurs",
    description: "Depuis 2026, le sexe hors mariage est un délit (plainte de famille requise). Risque réel surtout pour couples non mariés en homestay.",
    penalty: "Jusqu'à 1 an de prison",
    tip: "Réserve hôtels classés, plus tolérants envers touristes." },
  { id: "law-id3", country: "indonesia", emoji: "🛕", title: "Temples balinais : sarong obligatoire", level: "important", category: "Religion",
    description: "Sarong + ceinture fournis à l'entrée. Femmes en règles ne peuvent pas entrer (règle religieuse).",
    tip: "Respecte les offrandes au sol — ne marche pas dessus." },
  { id: "law-id4", country: "indonesia", emoji: "🛵", title: "Scooter : permis international + casque", level: "important", category: "Conduite",
    description: "Sans permis valide, ton assurance ne couvre RIEN en cas d'accident. Contrôles fréquents à Bali, amende 250k IDR sur place.",
    tip: "Le permis A est requis. Le bakchich tente — refuse poliment et demande le poste." },
  { id: "law-id5", country: "indonesia", emoji: "🏳️‍🌈", title: "Aceh : charia stricte", level: "critique", category: "LGBT",
    description: "Province d'Aceh applique la charia : alcool, jeux d'argent, relations hors mariage et homosexualité punis de coups de bâton publics.",
    tip: "Évite Aceh si concerné. Ailleurs, tolérance variable." },

  // ============ VIETNAM ============
  { id: "law-vn1", country: "vietnam", emoji: "🇻🇳", title: "Critiquer le Parti = délit", level: "critique", category: "Royauté/État",
    description: "Posts politiques, drapeau VN du sud, propagande anti-État = arrestation. Loi cybersécurité 2019 surveille les réseaux.",
    penalty: "Plusieurs années de prison" },
  { id: "law-vn2", country: "vietnam", emoji: "🚬", title: "Drogues : sévérité extrême", level: "critique", category: "Drogues",
    description: "Possession >600g héroïne = peine de mort. Cannabis = prison ferme.",
    penalty: "Jusqu'à la peine de mort" },
  { id: "law-vn3", country: "vietnam", emoji: "📸", title: "Photos militaires/frontières interdites", level: "important", category: "Photo",
    description: "Bases militaires, frontière chinoise/cambodgienne, aéroports.",
    tip: "Demande avant de photographier des personnes en uniforme." },
  { id: "law-vn4", country: "vietnam", emoji: "🛂", title: "Garde TOUJOURS ton passeport sur toi", level: "important", category: "Mœurs",
    description: "Contrôles d'identité possibles. L'hôtel doit déclarer ta présence à la police locale.",
    tip: "Photo copie + original dans 2 endroits différents." },

  // ============ ÉGYPTE ============
  { id: "law-eg1", country: "egypt", emoji: "📸", title: "Photos militaires/ponts interdites", level: "critique", category: "Photo",
    description: "Soldats, postes police, ponts du Nil, aéroports, métro du Caire. Risque arrestation immédiate.",
    penalty: "Garde à vue, possible procès espionnage" },
  { id: "law-eg2", country: "egypt", emoji: "🏳️‍🌈", title: "LGBT : pas illégal mais traqué via 'débauche'", level: "critique", category: "LGBT",
    description: "Police utilise Grindr/Tinder pour piéger. Loi sur la débauche utilisée comme prétexte.",
    penalty: "Jusqu'à 3 ans",
    tip: "Évite les apps de rencontre sur place." },
  { id: "law-eg3", country: "egypt", emoji: "🏺", title: "Antiquités : exportation = prison", level: "critique", category: "Mœurs",
    description: "Même un fragment ramassé à Saqqarah. Scanners aéroport détectent la pierre ancienne.",
    penalty: "5 ans minimum + amende énorme" },
  { id: "law-eg4", country: "egypt", emoji: "👗", title: "Tenue couvrante hors resorts", level: "important", category: "Tenue",
    description: "Le Caire, Louxor, Alexandrie : épaules + genoux couverts. Maillot ok uniquement à Hurghada/Sharm.",
    tip: "Foulard utile pour mosquées et soleil." },
  { id: "law-eg5", country: "egypt", emoji: "💊", title: "Médicaments : Tramadol = drogue", level: "critique", category: "Drogues",
    description: "Tramadol, codéine, opiacés = saisie + arrestation à l'aéroport. Ordonnance traduite obligatoire.",
    tip: "Voyage avec ordonnance + boîte d'origine." },

  // ============ TUNISIE ============
  { id: "law-tn1", country: "tunisia", emoji: "🚬", title: "Drogues : tolérance zéro (loi 52)", level: "critique", category: "Drogues",
    description: "Cannabis (zatla) inclus. La loi 52 prévoit 1 an ferme minimum pour simple consommation (assouplie en 2017 mais restrictions fortes).",
    penalty: "1 à 5 ans + amende lourde",
    tip: "Refuse toute proposition, même 'discrète'." },
  { id: "law-tn2", country: "tunisia", emoji: "🏳️‍🌈", title: "Homosexualité criminalisée (art. 230)", level: "critique", category: "LGBT",
    description: "Relations entre personnes de même sexe interdites. Tests anaux encore pratiqués lors d'arrestations.",
    penalty: "Jusqu'à 3 ans",
    tip: "Discrétion totale en public." },
  { id: "law-tn3", country: "tunisia", emoji: "📸", title: "Photos militaires/officielles interdites", level: "important", category: "Photo",
    description: "Bâtiments officiels, militaires, ports, aéroport Tunis-Carthage. Demande avant pour personnes en uniforme.",
    penalty: "Garde à vue, confiscation matériel" },
  { id: "law-tn4", country: "tunisia", emoji: "🌙", title: "Ramadan : manger en public mal vu", level: "important", category: "Religion",
    description: "Pas illégal pour étrangers mais cafés/restos fermés en journée hors zones touristiques. Discrétion bienvenue.",
    tip: "Mange à l'hôtel ou dans les zones balnéaires." },
  { id: "law-tn5", country: "tunisia", emoji: "👗", title: "Tenue : couvrante hors plages/resorts", level: "bon-à-savoir", category: "Tenue",
    description: "Pas obligatoire de se voiler. Maillot OK à la plage et au resort, pas en ville. Évite short ultra court en médina.",
    tip: "Foulard léger pour les mosquées (Zitouna, Kairouan)." },

  // ============ INDE ============
  { id: "law-in1", country: "india", emoji: "🚬", title: "Drogues : NDPS Act, peines très lourdes", level: "critique", category: "Drogues",
    description: "Cannabis, MDMA, cocaïne : 10 à 20 ans pour 'quantité commerciale'. Goa et Mumbai très surveillés.",
    penalty: "10 à 20 ans + amende",
    tip: "Le bhang (lait à base de cannabis) toléré uniquement lors de Holi et dans certains états." },
  { id: "law-in2", country: "india", emoji: "🐄", title: "Abattage de vaches interdit dans plusieurs États", level: "important", category: "Religion",
    description: "Bœuf interdit ou très restreint au Gujarat, Maharashtra, UP, etc. Lynchages de 'cow vigilantes' déjà recensés.",
    tip: "Évite de cuisiner ou rapporter du bœuf dans ces États." },
  { id: "law-in3", country: "india", emoji: "🛕", title: "Temples : règles strictes", level: "important", category: "Religion",
    description: "Chaussures retirées partout. Cuir parfois interdit (ceinture, sac). Photos souvent interdites à l'intérieur.",
    tip: "Suis les locaux, fais une donation symbolique." },
  { id: "law-in4", country: "india", emoji: "🤝", title: "Démonstrations d'affection en public", level: "bon-à-savoir", category: "Mœurs",
    description: "Article 294 : actes 'obscènes' en public punis. Bisous langoureux ou plus risquent une amende.",
    penalty: "Amende, parfois 3 mois max",
    tip: "Tenir la main = ok partout, plus = privé." },
  { id: "law-in5", country: "india", emoji: "📸", title: "Photos militaires/aéroport/pont interdites", level: "critique", category: "Photo",
    description: "Bases militaires, aéroports, ponts stratégiques, frontières (Pakistan, Chine). Drones quasi systématiquement interdits sans permis.",
    penalty: "Confiscation matériel, arrestation possible" },
  { id: "law-in6", country: "india", emoji: "🍺", title: "Alcool : règles selon l'État", level: "important", category: "Alcool",
    description: "Gujarat, Bihar, Nagaland, Mizoram, Lakshadweep = totalement sec (dry states). Permis touristique requis au Gujarat.",
    tip: "Vérifie l'âge légal local (18-25 selon État)." },

  // ============ SÉNÉGAL ============
  { id: "law-sn1", country: "senegal", emoji: "🏳️‍🌈", title: "Homosexualité : article 319 — interdite", level: "critique", category: "LGBT",
    description: "Actes 'contre nature' criminalisés. Société très conservatrice, agressions signalées.",
    penalty: "1 à 5 ans + amende",
    tip: "Discrétion absolue, évite les apps de rencontre sur place." },
  { id: "law-sn2", country: "senegal", emoji: "🚬", title: "Drogues : tolérance zéro", level: "critique", category: "Drogues",
    description: "Yamba (cannabis) inclus. Trafic ou possession = prison ferme.",
    penalty: "2 à 10 ans + amende" },
  { id: "law-sn3", country: "senegal", emoji: "📸", title: "Photos officielles : demande l'autorisation", level: "important", category: "Photo",
    description: "Présidence, militaires, aéroport, ponts (notamment ponts de Saint-Louis). Marabouts : demande toujours.",
    tip: "Un sourire et 'photo s'il vous plaît' = souvent oui." },
  { id: "law-sn4", country: "senegal", emoji: "🕌", title: "Lieux saints (Touba, Tivaouane)", level: "important", category: "Religion",
    description: "À Touba : alcool, tabac, tenues légères strictement interdits. Femmes voile recommandé.",
    tip: "Renseigne-toi avant de visiter une ville sainte mouride/tijane." },
  { id: "law-sn5", country: "senegal", emoji: "💑", title: "Pudeur en public", level: "bon-à-savoir", category: "Mœurs",
    description: "Pays musulman tolérant mais effusions très mal vues hors plages/resorts. Tenue couvrante en dehors de Dakar centre.",
    tip: "Adapte-toi au quartier (médina vs Almadies)." },

  // ============ ESPAGNE ============
  { id: "law-es1", country: "spain", emoji: "🚬", title: "Cannabis : usage privé toléré, public puni", level: "important", category: "Drogues",
    description: "Fumer/posséder en public = amende administrative (601 à 30 000€). Trafic = prison. 'Cannabis clubs' réservés aux membres résidents.",
    penalty: "Amende 601€ minimum en public",
    tip: "Aucune tolérance dans la rue, même à Barcelone." },
  { id: "law-es2", country: "spain", emoji: "🍺", title: "Alcool dans la rue (botellón) interdit", level: "bon-à-savoir", category: "Alcool",
    description: "Boire en pleine rue = amende (jusqu'à 3 000€ selon ville). Plages : interdit la nuit dans la plupart des communes.",
    tip: "Reste en terrasse ou bar." },
  { id: "law-es3", country: "spain", emoji: "👙", title: "Maillot uniquement à la plage", level: "bon-à-savoir", category: "Tenue",
    description: "Barcelone, Palma : amende pour torse nu / bikini hors plage et promenade.",
    penalty: "Jusqu'à 300€",
    tip: "T-shirt obligatoire dès que tu quittes le sable." },
  { id: "law-es4", country: "spain", emoji: "📸", title: "Police nationale : photos limitées", level: "bon-à-savoir", category: "Photo",
    description: "Loi 'mordaza' : photographier des forces de l'ordre en intervention peut être sanctionné si diffusion juge 'risque'.",
    tip: "Filme tes vacances sans cibler les agents." },
  { id: "law-es5", country: "spain", emoji: "🚗", title: "Conduite : alcoolémie 0,5 g/L (0,3 jeunes)", level: "important", category: "Conduite",
    description: "Limites strictes. Radars partout. Amendes lourdes + retrait permis immédiat possible.",
    tip: "Permis UE OK. Hors UE : permis international." },
];
