#!/usr/bin/env bash
# ─────────────────────────────────────────────────────────────────────────────
# update_seo_urls.sh
#   Met à jour tous les fichiers SEO/PWA avec l'URL de production définitive
#   après le déploiement Emergent (ex: https://triptips.emergent.host).
#
# Usage:
#   ./scripts/update_seo_urls.sh https://triptips.emergent.host
# ─────────────────────────────────────────────────────────────────────────────
set -euo pipefail

if [ $# -ne 1 ]; then
  echo "Usage: $0 <PRODUCTION_URL>"
  echo "Exemple: $0 https://triptips.emergent.host"
  exit 1
fi

NEW_URL="${1%/}"   # retire le slash final si présent
OLD_PATTERN='https://[a-zA-Z0-9.-]*\(preview\.emergentagent\.com\|emergent\.host\|triptips\.app\)'

FILES=(
  "/app/frontend/public/sitemap.xml"
  "/app/frontend/public/robots.txt"
)

echo "🌐 Mise à jour des URLs SEO vers : $NEW_URL"
for f in "${FILES[@]}"; do
  if [ -f "$f" ]; then
    sed -i.bak -E "s|https://[a-zA-Z0-9.-]+\.(preview\.emergentagent\.com\|emergent\.host)|$NEW_URL|g" "$f"
    rm -f "$f.bak"
    echo "  ✓ $f"
  fi
done

echo "✅ Terminé. Vérifie sitemap.xml et robots.txt."
echo "ℹ️  Pense aussi à soumettre le sitemap sur Google Search Console :"
echo "   $NEW_URL/sitemap.xml"
