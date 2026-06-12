# TripTips — Product Requirements Document

## Original problem statement
Rebuild and improve `https://triptips.lovable.app` with:
1. Same spirit and colors of the original app
2. AI chatbot
3. Biggest cities in the world
4. Typical/useful phrases for each country
5. Google Auth
6. Challenges/Badges system
7. Interactive Map (World default, zoom on country)
8. FR/EN Language toggle
9. Comprehensive SEO
10. Progressive Web App (PWA) for mobile installation

User language: French (fr-FR). All communication in French.

## Tech stack
- **Frontend**: React + Tailwind + shadcn/ui + react-leaflet + craco
- **Backend**: FastAPI (uvicorn, port 8001)
- **Database**: MongoDB (Emergent-managed)
- **AI**: Emergent LLM Key (streaming chat)
- **Auth**: Emergent-managed Google OAuth
- **PWA**: manifest.json + sw.js + icons

## What's been implemented
- [2026-02] Boilerplate replaced with custom React/FastAPI structure
- [2026-02] Google OAuth via Emergent
- [2026-02] DB seeded: 21 countries, major cities, phrases
- [2026-02] AI Chatbot streaming (`/api/chat/stream`)
- [2026-02] Interactive map (react-leaflet)
- [2026-02] Challenges & badges gamification
- [2026-02] FR/EN UI toggle
- [2026-02] SEO: robots.txt, sitemap.xml, meta tags, JSON-LD
- [2026-02] PWA: manifest, service worker, install-ready
- [2026-02] **Deployment readiness check passed** (`.gitignore` fix, scripts/update_seo_urls.sh)

## Roadmap

### P1 (next)
- "Install TripTips" banner for mobile web visitors
- Post-deployment SEO URL update (run `scripts/update_seo_urls.sh <prod_url>`)
- Submit sitemap to Google Search Console

### P2 (backlog)
- "Share tips/bons plans" community feature
- "Favorites/Favoris" saving system
- Full English translation of dynamic DB content

### P3 (deferred)
- Apple Sign-In (deferred, missing Apple Developer Account)
- OpenAI TTS audio for phrases (deferred by user)
- Native iOS/Android app (Mobile Agent / Expo)

## Key files
- Backend: `server.py`, `auth.py`, `chat.py`, `data_routes.py`, `challenges.py`, `seed.py`
- Frontend pages: `Home.jsx`, `Explore.jsx`, `Phrases.jsx`, `ChatAI.jsx`, `Profile.jsx`, `MapPage.jsx`, `Challenges.jsx`
- PWA: `public/sw.js`, `public/manifest.json`, `public/index.html`
- SEO: `public/sitemap.xml`, `public/robots.txt`
- Deployment: `DEPLOY_README.md`, `scripts/update_seo_urls.sh`

## Key endpoints
- `POST /api/auth/google`
- `POST /api/chat/stream`
- `GET /api/countries`
- `GET /api/challenges/progress`
- `POST /api/track`

## DB schema
- `users`: {email, name, provider, created_at, challenges_unlocked}
- `countries`: {id, name, name_en, emoji, color, tips, scams, rules}
- `cities`: {id, country_id, name, image, description}
- `phrases`: {country_id, local, translated, context}
