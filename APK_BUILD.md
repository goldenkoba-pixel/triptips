# 📱 Générer l'APK Android — TripTips

Ton projet est déjà préconfiguré avec **Capacitor** (`capacitor.config.ts`).
L'APK pointe vers ton site déployé `https://triptips.lovable.app` — toute mise à jour du site est instantanément reflétée dans l'app.

## ⚙️ Prérequis (à installer une seule fois sur ton PC)

1. **Node.js 20+** : https://nodejs.org
2. **Android Studio** : https://developer.android.com/studio
   → Pendant l'install, coche bien "Android SDK" + "Android Virtual Device"
3. **JDK 17** (fourni avec Android Studio en général)

## 🚀 Étapes (~10 min la première fois)

### 1. Récupérer le code

Dans Lovable, clique sur **GitHub → Connect to GitHub**, puis clone le repo sur ton PC :

```bash
git clone <ton-repo>
cd triptips
npm install
```

### 2. Installer Capacitor + plateforme Android

```bash
npm install @capacitor/core @capacitor/cli @capacitor/android
npx cap add android
```

### 3. Builder le web + sync vers Android

```bash
npm run build
npx cap sync android
```

### 4. Ouvrir dans Android Studio

```bash
npx cap open android
```

Dans Android Studio :
- Attends que Gradle finisse de sync (1-2 min)
- Menu **Build → Build Bundle(s) / APK(s) → Build APK(s)**
- L'APK est généré dans `android/app/build/outputs/apk/debug/app-debug.apk`

### 5. Installer sur ton téléphone

- Branche ton téléphone Android en USB (mode développeur activé)
- Dans Android Studio, clique sur ▶️ **Run** → choisis ton appareil
- OU copie le fichier `.apk` sur ton téléphone et installe-le manuellement (autorise "sources inconnues")

## 🔁 Mises à jour de l'app

Comme l'APK est un wrapper qui charge `https://triptips.lovable.app`, tu n'as **rien à re-générer** quand tu modifies l'app dans Lovable. L'utilisateur voit la nouvelle version dès qu'il rouvre l'app.

## 🏪 Publication sur le Play Store (optionnel)

1. Génère un APK signé : **Build → Generate Signed Bundle / APK → Android App Bundle (.aab)**
2. Crée un compte développeur Play Console (25 USD à vie)
3. Upload le `.aab`, ajoute screenshots, description, icône → publie

## 💡 Astuce icône

Place ton icône (1024×1024 PNG) puis utilise [Image Asset Studio dans Android Studio](https://developer.android.com/studio/write/image-asset-studio) pour générer toutes les tailles automatiquement.
