# Plan — V2 communautaire bilingue

⚠️ **Avant de tout coder, une décision importante sur le périmètre EN** (voir section 1).

---

## 1. Périmètre de la traduction EN

L'app contient **2 niveaux** de texte :

**A. UI / chrome** (~400 strings) — boutons, menus, titres de section, labels  
→ ✅ **Je traduis 100% à la main**, dans des fichiers `fr.json` / `en.json`.

**B. Contenu des pays** (`src/lib/thai-data.ts`, ~1500 lignes) — bons plans, descriptions, arnaques, lois, applis locales  
→ Ici 3 options possibles :

| Option | Effort | Qualité EN | Recommandation |
|---|---|---|---|
| **B1.** Traduire TOUT le contenu à la main (FR+EN dans chaque objet) | 🔴 Énorme (1 tour entier rien que pour ça) | ⭐⭐⭐⭐⭐ | Si tu veux du sérieux |
| **B2.** Traduction auto via Lovable AI (à la demande quand un user EN ouvre une page) + cache en DB | 🟡 Moyen | ⭐⭐⭐⭐ (Gemini est très bon) | **✅ Recommandé** : élégant, coût ~zéro, ça scale |
| **B3.** Contenu reste FR uniquement pour V1, UI bilingue | 🟢 Rapide | ⭐⭐ (mixte) | Si tu veux livrer vite |

**👉 Je propose B2** : tu cliques sur 🇬🇧, l'app traduit la page automatiquement via Gemini la 1ère fois, met le résultat en cache (table `translations_cache`), et ensuite c'est instantané. Coût quasi nul, qualité pro.

**Dis-moi ton choix B1 / B2 / B3 avant que je code** (ou valide B2 si OK).

---

## 2. Architecture i18n (UI)

- Package : `react-i18next` + `i18next-browser-languagedetector`
- Fichiers : `src/i18n/locales/fr.json`, `src/i18n/locales/en.json`
- Détection : navigateur au 1er lancement → fallback FR
- Sélecteur 🇫🇷/🇬🇧 dans le header (AppShell), persisté en `localStorage`
- Toutes les chaînes UI extraites avec `t('key')`

## 3. Backend Lovable Cloud — Schéma DB

```text
profiles
├─ id (uuid, PK, FK→auth.users) 
├─ display_name (text)
├─ avatar_url (text)
└─ created_at (timestamptz)

user_roles
├─ id, user_id (FK→auth.users)
├─ role (enum: 'admin' | 'user')
└─ UNIQUE(user_id, role)

reviews (avis sur les bons plans)
├─ id, user_id (FK)
├─ country_slug, city_slug, tip_id (string keys vers thai-data.ts)
├─ rating (1..5)
├─ comment (text, max 500)
└─ created_at

scam_reports (signalements d'arnaques)
├─ id, user_id (FK)
├─ country_slug, city_slug
├─ title, description, severity ('low'|'med'|'high')
├─ status ('pending'|'approved'|'rejected')
├─ upvotes_count (int, dénormalisé)
└─ created_at

scam_upvotes (anti double-vote)
├─ user_id, scam_id, UNIQUE(user_id, scam_id)

translations_cache (pour option B2)
├─ source_text_hash, target_lang
├─ translated_text
└─ UNIQUE(hash, lang)
```

**RLS** :
- `profiles` : lecture publique, update self uniquement
- `reviews` : lecture publique, write = auth + `user_id = auth.uid()`
- `scam_reports` : lecture publique des `approved` uniquement, write auth, update = admin via `has_role()`
- `user_roles` : lecture self, écriture admin uniquement (via fonction security definer)

## 4. Authentification

- **Google** + **Apple** activés via Lovable Cloud managed (zéro config user)
- **Email/password DÉSACTIVÉ** (pas besoin)
- Page `/auth` minimaliste : 2 boutons "Continuer avec Google" / "Continuer avec Apple"
- Trigger DB auto-création du `profiles` au signup
- Toi (premier compte créé) → je te grant le rôle `admin` automatiquement

## 5. UI à ajouter

- **Header** : avatar user + sélecteur langue 🇫🇷/🇬🇧
- **TipCard** : étoiles moyennes + nombre d'avis, bouton "Voir les avis" (modale)
- **Page bon plan** : liste avis + formulaire "Laisser un avis" (étoiles + commentaire)
- **Page ville** : nouvelle section "🚨 Arnaques signalées par la communauté" sous les arnaques officielles, avec upvote
- **Bouton flottant** "Signaler une arnaque" sur les pages ville
- **Page admin** `/admin/moderation` (visible si rôle admin) : valider/rejeter les signalements pending

## 6. Détails techniques

- Server functions `createServerFn` pour : `submitReview`, `submitScamReport`, `upvoteScam`, `getTranslation` (cache + Lovable AI), `moderateScam`
- Server route `/api/public/...` : aucun pour cette V1 (pas de webhook nécessaire)
- Pas d'edge functions (TanStack server fns suffisent)
- Pas de Sign in with Apple sur Android/Windows → fallback Google (les 2 boutons sont toujours affichés)

---

## Ordre d'exécution (1 gros tour)

1. Setup i18n + traductions UI FR/EN + sélecteur langue
2. Migration DB (5 tables + RLS + GRANTs + trigger profiles)
3. Config auth Google + Apple, disable email
4. Page `/auth` + composant `<UserMenu />` dans le header
5. Server functions + intégration avis dans TipCard
6. Signalements d'arnaques dans pages ville
7. Page admin de modération
8. (Si B2 validé) Server fn de traduction auto du contenu pays

**ETA** : grosse session — tu vas voir beaucoup de fichiers créés. Confirme **B1, B2 ou B3** pour le contenu pays et je lance.
