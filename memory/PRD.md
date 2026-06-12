# PRD — TripTips 🌴

## Problème original
Reconstruire et améliorer totalement l'application https://triptips.lovable.app dans cet espace de travail.
Exigences explicites de l'utilisateur :
1. Garder le même esprit et les mêmes couleurs (fond crème, dégradé corail/orange, vibe voyage fun, layout mobile avec bottom nav).
2. Ajouter un chatbot IA (choix utilisateur : clé universelle Emergent, GPT-5.5).
3. Ajouter les plus grandes villes du monde (choix utilisateur : 11 pays originaux + ~10 nouveaux grands pays).
4. Ajouter des phrases types pour chaque pays.
5. Connexion des utilisateurs via compte Google (Emergent-managed OAuth). Apple Sign-In demandé mais reporté (nécessite compte Apple Developer payant — informé l'utilisateur).

Langue : FRANÇAIS (toujours répondre en français à l'utilisateur).

## Architecture
- **Backend** FastAPI (port 8001, préfixe /api) + MongoDB (motor)
  - `server.py` : app, routers, seed au démarrage
  - `auth.py` : Emergent Google OAuth (POST /api/auth/session, GET /api/auth/me, POST /api/auth/logout), sessions 7 jours, cookie httpOnly
  - `chat.py` : POST /api/chat (SSE streaming, gpt-5.5 via emergentintegrations, historique multi-tours en DB `chat_messages`), GET/DELETE /api/chat/history/{session_id}
  - `data_routes.py` : GET /api/countries, /api/countries/{slug} (+villes), /{slug}/phrases, /{slug}/tips (filtres type/city/profile), /api/cities/top
  - `seed.py` + `seed_data.py` (11 pays originaux) + `seed_data2.py` (10 nouveaux) — version de seed dans collection `meta` (SEED_VERSION=1)
- **Frontend** React 19 + Tailwind + framer-motion + sonner
  - Layout phone-frame (max-w-md centré), bottom nav 5 onglets
  - Pages : Login (gradient corail + bouton Google), Home (pays→ville→profil→CTA), Explore (top villes monde + tips avec onglets), Phrases (chips pays + cartes par catégorie + copie), ChatAI (streaming SSE, suggestions, reset), Profile (infos + résumé voyage + logout)
  - `AuthContext` (skip /me si hash session_id), `TripContext` (sélection persistée localStorage), `AuthCallback` (échange session_id)
- **Design** : /app/design_guidelines.json — crème #FBF5E9, texte #16282E, gradient rose-400→orange-400, Cormorant Garamond (titres) + Plus Jakarta Sans (corps), cartes rounded-[24px]

## Données seedées (21 pays)
Thaïlande, Algérie, Maroc, Turquie, Indonésie, Vietnam, Égypte, Tunisie, Inde, Sénégal, Espagne, Japon, États-Unis, France, Brésil, Mexique, Chine, Italie, Royaume-Uni, Corée du Sud, Émirats.
Par pays : 4-6 villes (avec population, flag world_top pour les mégalopoles), 8 phrases (local + phonétique + français + catégorie), 6 tips (2 bons plans / 2 arnaques / 2 règles, tags profils).

## Implémenté (12/06/2026)
- ✅ MVP complet : auth Google, Home, Explore, Phrases, ChatAI streaming multi-tours, Profile
- ✅ Seed 21 pays / 110 villes (avec lat/lng) / 168 phrases / 126 tips
- ✅ Itération 2 : Défis & badges (11 défis, tracking d'événements, toasts de déblocage), Carte interactive react-leaflet (vue monde = grandes villes world_top, zoom pays via chips, popup → Explorer la ville), Toggle FR/EN (LanguageContext, UI chrome traduite, TripAI répond dans la langue choisie, persisté localStorage `triptips_lang`)
- ✅ Itération 3 : SEO complet — index.html lang=fr, meta description/keywords (21 pays + grandes villes + mots-clés voyage), Open Graph, Twitter Card, 2 blocs JSON-LD (WebApplication + ItemList des 21 pays), sitemap.xml, robots.txt, manifest.json PWA, composant `Seo.jsx` (titres + meta dynamiques par page et par pays sélectionné)
- ✅ Itération 4 : PWA installable — icônes générées (icon-192/512, maskable, apple-touch-icon, favicon — gradient corail + palmier 🌴), manifest complet (standalone, portrait, start_url=/), service worker `public/sw.js` (network-first navigation + stale-while-revalidate statiques, /api jamais mis en cache), enregistrement dans index.js, meta iOS (apple-mobile-web-app-*). Vérifié : SW enregistré, manifest 3 icônes, installation « Ajouter à l'écran d'accueil » opérationnelle.
- ℹ️ App mobile native : l'utilisateur a été orienté vers le Mobile Agent d'Emergent (Expo/React Native, nouveau projet, abonnement payant) ; en attendant la PWA couvre le besoin mobile.
- ✅ Testé : iteration_1.json + iteration_2.json — 100 % backend (21/21 pytest) + 100 % frontend ; SEO auto-testé (titres dynamiques vérifiés)
- Tests régression : `pytest /app/backend/tests/ -v`
- Note : sur la preview, /robots.txt est intercepté par le proxy de la plateforme (notre fichier sera servi tel quel en déploiement) ; sitemap.xml et manifest.json sont bien servis.

## Backlog priorisé
- **P1** : Apple Sign-In (refusé pour l'instant — pas de compte Apple Developer), audio TTS phrases (refusé par l'utilisateur), plus de tips par ville/profil
- **P2** : Pages TDAC/Apps utiles (app originale), partage de bons plans (WhatsApp/lien), favoris/sauvegarde de tips, traduction EN du contenu DB (tips/phrases — actuellement UI seule)
- **P3** : PWA installable (icônes), mode hors-ligne

## Notes techniques
- EMERGENT_LLM_KEY dans backend/.env ; chat = coûts réels en crédits
- Identifiants de test : /app/memory/test_credentials.md ; playbook auth : /app/auth_testing.md
- Code review (mineur, non bloquant) : 3 clients Mongo séparés (auth/chat/data), encodage SSE `<|nl|>` à durcir éventuellement
