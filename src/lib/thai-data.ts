export type City = {
  slug: string;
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
  {
    slug: "bangkok",
    name: "Bangkok",
    emoji: "🛺",
    tagline: "Capitale frénétique",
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
      apps: ["Grab", "Bolt", "Line", "Google Translate"],
    },
  },
  {
    slug: "chiang-mai",
    name: "Chiang Mai",
    emoji: "🏯",
    tagline: "Cœur du Nord",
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
      apps: ["Grab", "Bolt", "Line", "Maps.me"],
    },
  },
  {
    slug: "phuket",
    name: "Phuket",
    emoji: "🌴",
    tagline: "Île reine",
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
    slug: "krabi",
    name: "Krabi",
    emoji: "🪨",
    tagline: "Karsts & lagons",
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
    slug: "koh-samui",
    name: "Koh Samui",
    emoji: "🥥",
    tagline: "Île chill",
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
    slug: "pattaya",
    name: "Pattaya",
    emoji: "🌅",
    tagline: "Côte est festive",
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
];

export type Category =
  | "budget" | "food" | "transport" | "massage" | "activites" | "cafes" | "shopping" | "securite";

export const CATEGORIES: { id: Category; label: string; emoji: string }[] = [
  { id: "budget", label: "Petit budget", emoji: "💸" },
  { id: "food", label: "Food", emoji: "🍜" },
  { id: "transport", label: "Transport", emoji: "🛵" },
  { id: "massage", label: "Massage", emoji: "💆" },
  { id: "activites", label: "Activités", emoji: "🏝️" },
  { id: "cafes", label: "Cafés", emoji: "☕" },
  { id: "shopping", label: "Shopping", emoji: "🛍️" },
  { id: "securite", label: "Sécurité", emoji: "🛡️" },
];

export type Profile = "budget" | "foodie" | "chill" | "aventure" | "couple";

export const PROFILES: { id: Profile; label: string; emoji: string; desc: string; cats: Category[] }[] = [
  { id: "budget", label: "Petit budget", emoji: "💸", desc: "Maximum d'expériences, minimum de baht", cats: ["budget", "food", "transport"] },
  { id: "foodie", label: "Foodie", emoji: "🍜", desc: "Manger comme un local", cats: ["food", "cafes"] },
  { id: "chill", label: "Chill", emoji: "🧘", desc: "Massage, cafés, plages calmes", cats: ["massage", "cafes"] },
  { id: "aventure", label: "Aventure", emoji: "🏝️", desc: "Activités, îles, sensations", cats: ["activites"] },
  { id: "couple", label: "En couple", emoji: "💞", desc: "Romance, cafés, spots sunset", cats: ["cafes", "massage", "activites"] },
];

export type Tag = "budget" | "local" | "safe" | "incontournable" | "trap";

export const TAG_STYLES: Record<Tag, { label: string; color: string; emoji: string }> = {
  budget: { label: "Budget", color: "var(--color-palm)", emoji: "💸" },
  local: { label: "Local", color: "var(--color-jungle)", emoji: "🇹🇭" },
  safe: { label: "Safe", color: "var(--color-lagoon)", emoji: "🛡️" },
  incontournable: { label: "Incontournable", color: "var(--color-coral)", emoji: "⭐" },
  trap: { label: "Tourist trap", color: "var(--color-destructive)", emoji: "⚠️" },
};

export type Tip = {
  id: string;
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
  // Bangkok
  { id: "bk1", city: "bangkok", category: "food", title: "Pad Thai légendaire de Thip Samai", area: "Phra Nakhon", price: "80–150฿", emoji: "🍜", rating: 4.7, tags: ["incontournable", "local"], localTip: "Viens avant 18h pour éviter 1h d'attente. Demande la version œuf enveloppé." },
  { id: "bk2", city: "bangkok", category: "transport", title: "MRT + BTS plutôt que taxi", area: "Tout BKK", price: "16–60฿", emoji: "🚇", rating: 4.9, tags: ["budget", "safe"], localTip: "Rabbit Card pour le BTS, économise des heures dans le trafic." },
  { id: "bk3", city: "bangkok", category: "massage", title: "Wat Pho - école royale de massage", area: "Old City", price: "480฿/h", emoji: "💆", rating: 4.6, tags: ["incontournable", "safe"], localTip: "Réserve à l'accueil, pas via les rabatteurs. Massage thaï traditionnel pur." },
  { id: "bk4", city: "bangkok", category: "cafes", title: "Factory Coffee", area: "Phaya Thai", price: "120฿", emoji: "☕", rating: 4.5, tags: ["local"], localTip: "Champions baristas. Goûte le filtre de la semaine." },
  { id: "bk5", city: "bangkok", category: "shopping", title: "Chatuchak Weekend Market", area: "Chatuchak", price: "Libre", emoji: "🛍️", rating: 4.7, tags: ["incontournable", "budget"], localTip: "Viens à 9h le samedi, négocie -30%, garde l'eau sur toi." },
  { id: "bk6", city: "bangkok", category: "activites", title: "Tour en bateau sur les klongs", area: "Thonburi", price: "150฿", emoji: "🛶", rating: 4.4, tags: ["budget", "local"], localTip: "Bateau public depuis Tha Chang, dix fois moins cher que les tours touristiques." },
  { id: "bk7", city: "bangkok", category: "budget", title: "Dorm à Khao San", area: "Banglamphu", price: "250฿/nuit", emoji: "🛏️", rating: 4.0, tags: ["budget"], localTip: "Évite le bruit en prenant une rue derrière, type Rambuttri." },
  { id: "bk8", city: "bangkok", category: "securite", title: "Tuk-tuk à 20฿ – tour gemmes", area: "Old City", price: "—", emoji: "🛺", rating: 1.5, tags: ["trap"], localTip: "Classique arnaque : 20฿ pour 'voir la ville' = tournée de boutiques à commission. Refuse." },

  // Chiang Mai
  { id: "cm1", city: "chiang-mai", category: "activites", title: "Sanctuaire éthique d'éléphants", area: "Mae Taeng", price: "2500฿", emoji: "🐘", rating: 4.9, tags: ["incontournable", "safe"], localTip: "Choisis un sanctuaire sans balade sur le dos. Elephant Nature Park = référence." },
  { id: "cm2", city: "chiang-mai", category: "food", title: "Khao Soi Khun Yai", area: "Old City", price: "60฿", emoji: "🍲", rating: 4.8, tags: ["local", "budget", "incontournable"], localTip: "Ouvre seulement le midi. Ferme dès rupture, viens avant 13h." },
  { id: "cm3", city: "chiang-mai", category: "cafes", title: "Graph Café", area: "Old City", price: "150฿", emoji: "☕", rating: 4.6, tags: ["local"], localTip: "Tout petit, ambiance speakeasy. Goûte le signature Graph One." },
  { id: "cm4", city: "chiang-mai", category: "massage", title: "Lila Thai Massage", area: "Old City", price: "300฿/h", emoji: "💆", rating: 4.7, tags: ["safe", "local"], localTip: "Massage par d'anciennes détenues réinsérées. Excellent et solidaire." },
  { id: "cm5", city: "chiang-mai", category: "budget", title: "Sunday Walking Street", area: "Tha Phae", price: "Libre", emoji: "🎨", rating: 4.6, tags: ["budget", "incontournable"], localTip: "Dîne pour 100฿, artisanat local, viens à 17h avant la foule." },
  { id: "cm6", city: "chiang-mai", category: "transport", title: "Songthaew rouge", area: "Tout CNX", price: "30฿", emoji: "🛻", rating: 4.4, tags: ["budget", "local"], localTip: "Fixe le prix avant. 30฿ intra muros, 50฿ pour Nimman." },

  // Phuket
  { id: "ph1", city: "phuket", category: "activites", title: "Îles Phi Phi en speedboat", area: "Chalong Pier", price: "1500฿", emoji: "🚤", rating: 4.5, tags: ["incontournable"], localTip: "Pars à 7h pour éviter la foule à Maya Bay." },
  { id: "ph2", city: "phuket", category: "food", title: "Marché de Chillva", area: "Phuket Town", price: "100฿", emoji: "🌮", rating: 4.6, tags: ["local", "budget"], localTip: "Ouvert jeu-sam soir. Street food + concerts gratuits." },
  { id: "ph3", city: "phuket", category: "cafes", title: "Campus Coffee Roasters", area: "Phuket Town", price: "130฿", emoji: "☕", rating: 4.5, tags: ["local"], localTip: "Vieille shophouse rénovée, wifi rapide pour digital nomads." },
  { id: "ph4", city: "phuket", category: "securite", title: "Mafia taxi de Patong", area: "Patong", price: "—", emoji: "🚕", rating: 1.2, tags: ["trap"], localTip: "Refusent le compteur, 5x le prix. Prends Bolt à 100m de la zone touristique." },
  { id: "ph5", city: "phuket", category: "budget", title: "Plage de Freedom Beach", area: "Patong", price: "200฿ bateau", emoji: "🏝️", rating: 4.7, tags: ["budget", "safe"], localTip: "Accès bateau depuis Patong. Beaucoup plus calme que Patong." },

  // Krabi
  { id: "kr1", city: "krabi", category: "activites", title: "4 îles en longtail boat", area: "Ao Nang", price: "400฿", emoji: "⛵", rating: 4.7, tags: ["incontournable", "budget"], localTip: "Préfère le longtail au speedboat: plus authentique, plus chill." },
  { id: "kr2", city: "krabi", category: "activites", title: "Escalade à Railay", area: "Railay Beach", price: "1000฿", emoji: "🧗", rating: 4.8, tags: ["incontournable", "safe"], localTip: "Real Rocks et King Climbers sont les écoles fiables." },
  { id: "kr3", city: "krabi", category: "food", title: "Krabi Night Market", area: "Krabi Town", price: "60฿", emoji: "🍢", rating: 4.5, tags: ["local", "budget"], localTip: "Vendredi-dimanche. Goûte le roti banane à la fin." },
  { id: "kr4", city: "krabi", category: "transport", title: "Ferry Krabi → Phi Phi", area: "Klong Jilad", price: "450฿", emoji: "⛴️", rating: 4.3, tags: ["safe"], localTip: "Achète sur place le jour J, moins cher qu'en ligne." },

  // Koh Samui
  { id: "ks1", city: "koh-samui", category: "cafes", title: "Coco Tam's", area: "Bophut", price: "200฿", emoji: "🥥", rating: 4.6, tags: ["incontournable"], localTip: "Coussins sur la plage, sunset cocktails. Viens à 17h30." },
  { id: "ks2", city: "koh-samui", category: "activites", title: "Ang Thong Marine Park", area: "Nathon", price: "1800฿", emoji: "🐠", rating: 4.7, tags: ["incontournable"], localTip: "Kayak + snorkel dans 42 îles. Préfère un petit groupe." },
  { id: "ks3", city: "koh-samui", category: "food", title: "Fisherman's Village Night Market", area: "Bophut", price: "120฿", emoji: "🐟", rating: 4.6, tags: ["local"], localTip: "Vendredi soir. Fruits de mer grillés au poids." },
  { id: "ks4", city: "koh-samui", category: "massage", title: "Tamarind Springs Forest Spa", area: "Lamai", price: "1500฿", emoji: "🌿", rating: 4.8, tags: ["safe"], localTip: "Hammam à la vapeur dans la jungle. Réserve 2 jours avant." },
  { id: "ks5", city: "koh-samui", category: "securite", title: "Full Moon Party - règles", area: "Koh Phangan", price: "100฿ entrée", emoji: "🌕", rating: 4.0, tags: ["safe"], localTip: "Pas de pieds nus (verre cassé), garde un œil sur ton verre." },

  // Pattaya
  { id: "pt1", city: "pattaya", category: "activites", title: "Sanctuary of Truth", area: "Naklua", price: "500฿", emoji: "🛕", rating: 4.7, tags: ["incontournable"], localTip: "Temple en bois sculpté, hallucinant. Viens en fin d'après-midi (lumière)." },
  { id: "pt2", city: "pattaya", category: "activites", title: "Koh Larn (Coral Island)", area: "Bali Hai Pier", price: "30฿ ferry", emoji: "🏝️", rating: 4.5, tags: ["budget", "incontournable"], localTip: "Ferry public 30฿ aller-retour, évite les speedboats 'gratuits' (= scams)." },
  { id: "pt3", city: "pattaya", category: "food", title: "Lan Pho Naklua Market", area: "Naklua", price: "80฿", emoji: "🐟", rating: 4.6, tags: ["local", "budget"], localTip: "Marché aux poissons local le matin. Fruits de mer ultra frais." },
  { id: "pt4", city: "pattaya", category: "cafes", title: "Café des Amis", area: "Pratumnak", price: "180฿", emoji: "☕", rating: 4.7, tags: ["local"], localTip: "Café français caché dans la colline. Pâtisseries authentiques." },
  { id: "pt5", city: "pattaya", category: "transport", title: "Songthaew bleu (baht bus)", area: "Beach Rd / 2nd Rd", price: "10฿", emoji: "🛻", rating: 4.4, tags: ["budget", "local"], localTip: "Boucle Beach Rd ↔ 2nd Rd à 10฿. Ne demande PAS le prix, paie en descendant." },
  { id: "pt6", city: "pattaya", category: "securite", title: "Bars 'lady drink' & addition", area: "Walking Street", price: "—", emoji: "⚠️", rating: 1.5, tags: ["trap"], localTip: "Vérifie chaque consommation sur l'addition. Demande le menu prix avant." },
  { id: "pt7", city: "pattaya", category: "massage", title: "Let's Relax Spa", area: "Central Festival", price: "1200฿", emoji: "💆", rating: 4.8, tags: ["safe", "incontournable"], localTip: "Chaîne fiable, ambiance premium pour un prix moyen. Réserve la veille." },
];

export type UsefulApp = {
  name: string;
  emoji: string;
  desc: string;
  category?: string;
};

export const USEFUL_APPS: UsefulApp[] = [
  { name: "Grab", emoji: "🚖", desc: "Taxi, scooter & livraison food. Le Uber d'Asie. Pratique partout.", category: "Transport" },
  { name: "LINE MAN", emoji: "🛵", desc: "Concurrent direct de Grab, souvent moins cher (taxi, food, courses). 100% local thaï.", category: "Transport" },
  { name: "Bolt", emoji: "⚡", desc: "Alternative à Grab, souvent moins cher à Bangkok & Phuket.", category: "Transport" },
  { name: "Agoda", emoji: "🏨", desc: "Réservation hôtels, leader local avec meilleurs prix Asie.", category: "Hébergement" },
  { name: "12Go Asia", emoji: "🚌", desc: "Trains, bus, ferries, vols intérieurs en 1 appli.", category: "Transport" },
  { name: "TAGTHAi", emoji: "🎫", desc: "Pass officiel pour temples, transports et attractions thaïs.", category: "Tourisme" },
  { name: "Line", emoji: "💬", desc: "WhatsApp local. Indispensable pour réservations & contacts.", category: "Communication" },
  { name: "Google Translate", emoji: "🌐", desc: "Mode caméra pour menus en thaï. Pack offline à télécharger.", category: "Traduction" },
  { name: "Airalo", emoji: "📶", desc: "eSIM data en 2 minutes. 7 jours / 5GB pour ~10€.", category: "Connectivité" },
  { name: "Foodpanda", emoji: "🐼", desc: "Livraison food alternative à Grab Food.", category: "Food" },
  { name: "XE Currency", emoji: "💱", desc: "Conversion baht en temps réel, offline.", category: "Argent" },
  { name: "Maps.me", emoji: "🗺️", desc: "Cartes offline détaillées, sentiers de rando inclus.", category: "Navigation" },
  { name: "Wise", emoji: "💳", desc: "Carte sans frais pour retirer en baht et payer.", category: "Argent" },
];

export type Challenge = {
  id: string;
  title: string;
  desc: string;
  emoji: string;
  points: number;
};

export const CHALLENGES: Challenge[] = [
  { id: "c1", title: "Goûte 5 street foods", desc: "Pad thai, som tam, mango sticky rice, satay, khao soi.", emoji: "🍜", points: 50 },
  { id: "c2", title: "Apprends 10 mots de thaï", desc: "Sawasdee, khop khun, aroy, mai phet, chai...", emoji: "🗣️", points: 30 },
  { id: "c3", title: "Visite 3 temples", desc: "Wat Pho, Wat Arun, Doi Suthep ou autres.", emoji: "🛕", points: 40 },
  { id: "c4", title: "Prends un tuk-tuk (négocié)", desc: "Fixe le prix avant. Expérience obligatoire.", emoji: "🛺", points: 20 },
  { id: "c5", title: "Massage thaï traditionnel", desc: "Pas un spa, le vrai massage avec étirements.", emoji: "💆", points: 30 },
  { id: "c6", title: "Sunset sur une plage", desc: "Phuket, Krabi, Samui... choisis ton spot.", emoji: "🌅", points: 25 },
  { id: "c7", title: "Marché de nuit", desc: "Chatuchak, Chillva, Krabi NM, Fisherman's Village.", emoji: "🌃", points: 25 },
  { id: "c8", title: "Cours de cuisine thaï", desc: "Apprends 4 plats traditionnels.", emoji: "👨‍🍳", points: 60 },
  { id: "c9", title: "Évite une arnaque classique", desc: "Tuk-tuk 20฿, gemmes, Grand Palace 'fermé'.", emoji: "🛡️", points: 35 },
  { id: "c10", title: "Transport local (songthaew)", desc: "Prends un songthaew ou un bus de quartier.", emoji: "🛻", points: 20 },
  { id: "c11", title: "Réserve un massage spa", desc: "1h dans un vrai spa, pas un attrape-touriste.", emoji: "🌿", points: 30 },
  { id: "c12", title: "Île en longtail boat", desc: "Phi Phi, Railay, Ang Thong ou autre.", emoji: "⛵", points: 45 },
];

export type Badge = {
  id: string;
  title: string;
  desc: string;
  emoji: string;
  threshold: number; // points needed
  color: string;
};

export const BADGES: Badge[] = [
  { id: "b1", title: "Sawasdee", desc: "Premier pas en Thaïlande", emoji: "🙏", threshold: 20, color: "var(--color-gold)" },
  { id: "b2", title: "Foodie thaï", desc: "Tu as goûté la vraie cuisine", emoji: "🍜", threshold: 80, color: "var(--color-coral)" },
  { id: "b3", title: "Voyageur malin", desc: "Tu évites les pièges comme un pro", emoji: "🦊", threshold: 130, color: "var(--color-palm)" },
  { id: "b4", title: "Explorateur d'îles", desc: "L'eau turquoise n'a plus de secret", emoji: "🏝️", threshold: 200, color: "var(--color-lagoon)" },
  { id: "b5", title: "Esprit zen", desc: "Massage & temples maîtrisés", emoji: "🧘", threshold: 280, color: "var(--color-jungle)" },
  { id: "b6", title: "Maître ThaiTips", desc: "Tu connais la Thaïlande mieux que ton voisin", emoji: "👑", threshold: 380, color: "var(--color-sunset)" },
];

export type SafetyTip = {
  id: string;
  title: string;
  desc: string;
  emoji: string;
  level: "info" | "warn" | "danger";
};

export const SAFETY_TIPS: SafetyTip[] = [
  { id: "s1", title: "Arnaque du tuk-tuk à 20฿", desc: "Si on te propose un tour de la ville à 20฿, c'est une tournée de boutiques à commission. Refuse.", emoji: "🛺", level: "warn" },
  { id: "s2", title: "Grand Palace fermé... non.", desc: "On te dira qu'il est fermé pour t'emmener ailleurs. Vérifie toi-même à l'entrée officielle.", emoji: "🏯", level: "warn" },
  { id: "s3", title: "Scooter & caution passeport", desc: "Ne laisse JAMAIS ton passeport. Une copie suffit. Filme l'état du scooter avant.", emoji: "🛵", level: "danger" },
  { id: "s4", title: "Taxi avec compteur (meter)", desc: "Exige le compteur. Sinon descends. À l'aéroport, file aux taxis officiels en bas.", emoji: "🚕", level: "info" },
  { id: "s5", title: "Eau du robinet = non", desc: "Bois en bouteille ou filtrée. Glaçons en restaurant = ok (industriels).", emoji: "💧", level: "info" },
  { id: "s6", title: "ATM frais cachés", desc: "220฿ par retrait par les banques thaïes. Préfère Wise, Revolut ou changer du cash.", emoji: "🏧", level: "warn" },
  { id: "s7", title: "Lèse-majesté", desc: "Ne critique JAMAIS la famille royale. Loi très stricte, jusqu'à 15 ans de prison.", emoji: "👑", level: "danger" },
  { id: "s8", title: "Méduses & oursins", desc: "Mai-octobre côte est. Vinaigre dans pharmacie, ne pisse pas dessus (mythe).", emoji: "🪼", level: "warn" },
];

export type ChecklistItem = { id: string; label: string; cat: string };
export const CHECKLIST: ChecklistItem[] = [
  { id: "ck1", label: "Acheter une eSIM (Airalo)", cat: "Connectivité" },
  { id: "ck2", label: "Installer Grab + LINE MAN + Bolt", cat: "Transport" },
  { id: "ck3", label: "Installer Agoda + 12Go", cat: "Réservations" },
  { id: "ck4", label: "Télécharger Google Translate (pack thaï offline)", cat: "Traduction" },
  { id: "ck5", label: "Carte sans frais (Wise / Revolut)", cat: "Argent" },
  { id: "ck6", label: "Photocopie du passeport (location scooter)", cat: "Papiers" },
  { id: "ck7", label: "Permis de conduire international", cat: "Papiers" },
  { id: "ck8", label: "Assurance voyage (scooter inclus)", cat: "Sécurité" },
  { id: "ck9", label: "Adaptateur prise (type A/B/C)", cat: "Équipement" },
  { id: "ck10", label: "Tenue couvrante pour les temples", cat: "Équipement" },
  { id: "ck11", label: "Remplir le TDAC (Thailand Digital Arrival Card)", cat: "Papiers" },
];
