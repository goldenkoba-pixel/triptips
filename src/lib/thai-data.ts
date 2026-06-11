export type City = {
  slug: string;
  name: string;
  emoji: string;
  tagline: string;
  vibe: string;
  gradient: string;
};

export const CITIES: City[] = [
  { slug: "bangkok", name: "Bangkok", emoji: "🛺", tagline: "Capitale frénétique", vibe: "Street food, marchés de nuit, temples dorés", gradient: "from-coral to-sunset" },
  { slug: "chiang-mai", name: "Chiang Mai", emoji: "🏯", tagline: "Cœur du Nord", vibe: "Montagnes, temples, cafés cool", gradient: "from-jungle to-teal" },
  { slug: "phuket", name: "Phuket", emoji: "🌴", tagline: "Île reine", vibe: "Plages, beach clubs, snorkeling", gradient: "from-teal to-accent" },
  { slug: "krabi", name: "Krabi", emoji: "🪨", tagline: "Karsts & lagons", vibe: "Bateaux longue-queue, falaises, Railay", gradient: "from-accent to-jungle" },
  { slug: "koh-samui", name: "Koh Samui", emoji: "🥥", tagline: "Île chill", vibe: "Plages dorées, cocos, full moon", gradient: "from-gold to-coral" },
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

export type Tip = {
  id: string;
  city: string;
  category: Category;
  title: string;
  area: string;
  price: string;
  emoji: string;
  localTip: string;
};

export const TIPS: Tip[] = [
  // Bangkok
  { id: "bk1", city: "bangkok", category: "food", title: "Pad Thai légendaire de Thip Samai", area: "Phra Nakhon", price: "80–150฿", emoji: "🍜", localTip: "Viens avant 18h pour éviter 1h d'attente. Demande la version œuf enveloppé." },
  { id: "bk2", city: "bangkok", category: "transport", title: "MRT + BRT plutôt que taxi", area: "Tout BKK", price: "16–60฿", emoji: "🚇", localTip: "Rabbit Card pour le BTS, économise des heures dans le trafic." },
  { id: "bk3", city: "bangkok", category: "massage", title: "Wat Pho - école royale de massage", area: "Old City", price: "480฿/h", emoji: "💆", localTip: "Réserve à l'accueil, pas via les rabatteurs. Massage thaï traditionnel pur." },
  { id: "bk4", city: "bangkok", category: "cafes", title: "Factory Coffee", area: "Phaya Thai", price: "120฿", emoji: "☕", localTip: "Champions baristas. Goûte le filtre de la semaine." },
  { id: "bk5", city: "bangkok", category: "shopping", title: "Chatuchak Weekend Market", area: "Chatuchak", price: "Libre", emoji: "🛍️", localTip: "Viens à 9h le samedi, négocie -30%, garde l'eau sur toi." },
  { id: "bk6", city: "bangkok", category: "activites", title: "Tour en bateau sur les klongs", area: "Thonburi", price: "150฿", emoji: "🛶", localTip: "Bateau public depuis Tha Chang, dix fois moins cher que les tours touristiques." },
  { id: "bk7", city: "bangkok", category: "budget", title: "Dorm à Khao San", area: "Banglamphu", price: "250฿/nuit", emoji: "🛏️", localTip: "Évite le bruit en prenant une rue derrière, type Rambuttri." },

  // Chiang Mai
  { id: "cm1", city: "chiang-mai", category: "activites", title: "Sanctuaire éthique d'éléphants", area: "Mae Taeng", price: "2500฿", emoji: "🐘", localTip: "Choisis un sanctuaire sans balade sur le dos. Elephant Nature Park = référence." },
  { id: "cm2", city: "chiang-mai", category: "food", title: "Khao Soi Khun Yai", area: "Old City", price: "60฿", emoji: "🍲", localTip: "Ouvre seulement le midi. Ferme dès rupture, viens avant 13h." },
  { id: "cm3", city: "chiang-mai", category: "cafes", title: "Graph Café", area: "Old City", price: "150฿", emoji: "☕", localTip: "Tout petit, ambiance speakeasy. Goûte le signature Graph One." },
  { id: "cm4", city: "chiang-mai", category: "massage", title: "Lila Thai Massage", area: "Old City", price: "300฿/h", emoji: "💆", localTip: "Massage par d'anciennes détenues réinsérées. Excellent et solidaire." },
  { id: "cm5", city: "chiang-mai", category: "budget", title: "Sunday Walking Street", area: "Tha Phae", price: "Libre", emoji: "🎨", localTip: "Dîne pour 100฿, artisanat local, viens à 17h avant la foule." },
  { id: "cm6", city: "chiang-mai", category: "transport", title: "Songthaew rouge", area: "Tout CNX", price: "30฿", emoji: "🛻", localTip: "Fixe le prix avant. 30฿ intra muros, 50฿ pour Nimman." },

  // Phuket
  { id: "ph1", city: "phuket", category: "activites", title: "Îles Phi Phi en speedboat", area: "Chalong Pier", price: "1500฿", emoji: "🚤", localTip: "Pars à 7h pour éviter la foule à Maya Bay." },
  { id: "ph2", city: "phuket", category: "food", title: "Marché de Chillva", area: "Phuket Town", price: "100฿", emoji: "🌮", localTip: "Ouvert jeu-sam soir. Street food + concerts gratuits." },
  { id: "ph3", city: "phuket", category: "cafes", title: "Campus Coffee Roasters", area: "Phuket Town", price: "130฿", emoji: "☕", localTip: "Vieille shophouse rénovée, wifi rapide pour digital nomads." },
  { id: "ph4", city: "phuket", category: "securite", title: "Évite les scooters sans permis", area: "Tout Phuket", price: "—", emoji: "🛡️", localTip: "Police contrôle énormément. Permis international + casque obligatoire." },
  { id: "ph5", city: "phuket", category: "budget", title: "Plage de Freedom Beach", area: "Patong", price: "200฿ bateau", emoji: "🏝️", localTip: "Accès bateau depuis Patong. Beaucoup plus calme que Patong." },

  // Krabi
  { id: "kr1", city: "krabi", category: "activites", title: "4 îles en longtail boat", area: "Ao Nang", price: "400฿", emoji: "⛵", localTip: "Préfère le longtail au speedboat: plus authentique, plus chill." },
  { id: "kr2", city: "krabi", category: "activites", title: "Escalade à Railay", area: "Railay Beach", price: "1000฿", emoji: "🧗", localTip: "Real Rocks et King Climbers sont les écoles fiables." },
  { id: "kr3", city: "krabi", category: "food", title: "Krabi Night Market", area: "Krabi Town", price: "60฿", emoji: "🍢", localTip: "Vendredi-dimanche. Goûte le roti banane à la fin." },
  { id: "kr4", city: "krabi", category: "transport", title: "Ferry Krabi → Phi Phi", area: "Klong Jilad", price: "450฿", emoji: "⛴️", localTip: "Achète sur place le jour J, moins cher qu'en ligne." },

  // Koh Samui
  { id: "ks1", city: "koh-samui", category: "cafes", title: "Coco Tam's", area: "Bophut", price: "200฿", emoji: "🥥", localTip: "Coussins sur la plage, sunset cocktails. Viens à 17h30." },
  { id: "ks2", city: "koh-samui", category: "activites", title: "Ang Thong Marine Park", area: "Nathon", price: "1800฿", emoji: "🐠", localTip: "Kayak + snorkel dans 42 îles. Préfère un petit groupe." },
  { id: "ks3", city: "koh-samui", category: "food", title: "Fisherman's Village Night Market", area: "Bophut", price: "120฿", emoji: "🐟", localTip: "Vendredi soir. Fruits de mer grillés au poids." },
  { id: "ks4", city: "koh-samui", category: "massage", title: "Tamarind Springs Forest Spa", area: "Lamai", price: "1500฿", emoji: "🌿", localTip: "Hammam à la vapeur dans la jungle. Réserve 2 jours avant." },
  { id: "ks5", city: "koh-samui", category: "securite", title: "Full Moon Party - règles", area: "Koh Phangan", price: "100฿ entrée", emoji: "🌕", localTip: "Pas de pieds nus (verre cassé), garde un œil sur ton verre." },
];

export type UsefulApp = {
  name: string;
  emoji: string;
  desc: string;
  category?: string;
};

export const USEFUL_APPS: UsefulApp[] = [
  { name: "Grab", emoji: "🚖", desc: "Taxi, scooter & livraison food. Le Uber d'Asie du SE.", category: "Transport" },
  { name: "Bolt", emoji: "⚡", desc: "Alternative à Grab, souvent moins cher à Bangkok.", category: "Transport" },
  { name: "Agoda", emoji: "🏨", desc: "Réservation hôtels, leader local avec meilleurs prix Asie.", category: "Hébergement" },
  { name: "12Go Asia", emoji: "🚌", desc: "Trains, bus, ferries, vols intérieurs en 1 appli.", category: "Transport" },
  { name: "Line", emoji: "💬", desc: "WhatsApp local. Indispensable pour réservations & contacts.", category: "Communication" },
  { name: "Google Translate", emoji: "🌐", desc: "Mode caméra pour menus en thaï. Télécharge le pack offline." },
  { name: "Airalo", emoji: "📶", desc: "eSIM data en 2 minutes. 7 jours / 5GB pour ~10€.", category: "Connectivité" },
  { name: "Foodpanda", emoji: "🐼", desc: "Livraison food alternative à Grab Food.", category: "Food" },
  { name: "XE Currency", emoji: "💱", desc: "Conversion baht en temps réel, offline.", category: "Argent" },
  { name: "Maps.me", emoji: "🗺️", desc: "Cartes offline détaillées, sentiers de rando inclus.", category: "Navigation" },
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
  { id: "c4", title: "Prends un tuk-tuk", desc: "Négocie le prix avant. Expérience obligatoire.", emoji: "🛺", points: 20 },
  { id: "c5", title: "Massage thaï traditionnel", desc: "Pas un spa, le vrai massage avec étirements.", emoji: "💆", points: 30 },
  { id: "c6", title: "Sunset sur une plage", desc: "Phuket, Krabi, Samui... choisis ton spot.", emoji: "🌅", points: 25 },
  { id: "c7", title: "Marché de nuit", desc: "Chatuchak, Chillva, Krabi NM, Fisherman's Village.", emoji: "🌃", points: 25 },
  { id: "c8", title: "Cours de cuisine thaï", desc: "Apprends 4 plats traditionnels.", emoji: "👨‍🍳", points: 60 },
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
