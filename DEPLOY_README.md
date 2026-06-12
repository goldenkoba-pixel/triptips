# 🚀 TripTips — Guide de déploiement

## 1. Déploiement Emergent

1. Clique sur **Deploy** en haut à droite de l'interface Emergent.
2. Choisis ton sous-domaine (ex: `triptips`) → URL finale : `https://triptips.emergent.host`.
3. Attends la fin du build (~2-3 minutes).

## 2. Post-déploiement — Mise à jour SEO

Une fois l'URL de production connue, lance le script de mise à jour SEO :

```bash
chmod +x /app/scripts/update_seo_urls.sh
/app/scripts/update_seo_urls.sh https://triptips.emergent.host
```

Ce script met à jour :
- `/app/frontend/public/sitemap.xml`
- `/app/frontend/public/robots.txt`

Puis redéploie l'app pour appliquer les changements.

## 3. Indexation Google

1. Va sur [Google Search Console](https://search.google.com/search-console).
2. Ajoute la propriété : `https://triptips.emergent.host`.
3. Vérifie la propriété (méthode DNS ou balise HTML).
4. Soumets le sitemap : `https://triptips.emergent.host/sitemap.xml`.

## 4. PWA — Vérification post-déploiement

- Ouvre l'URL de prod sur mobile (Chrome Android ou Safari iOS).
- Vérifie l'apparition du bandeau **"Ajouter à l'écran d'accueil"**.
- Sur desktop Chrome, vérifie l'icône d'installation dans la barre d'adresse.
- Teste le mode hors-ligne (le Service Worker doit servir le cache).

## 5. Variables d'environnement

⚠️ Les `.env` sont auto-injectés par Emergent au déploiement. Vérifier :
- `backend/.env` : `MONGO_URL`, `DB_NAME`, `EMERGENT_LLM_KEY`
- `frontend/.env` : `REACT_APP_BACKEND_URL` (pointera vers le domaine de prod)
