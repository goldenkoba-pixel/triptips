import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import fr from "./locales/fr.json";
import en from "./locales/en.json";

const STORAGE_KEY = "triptip-lang";
let initialized = false;
let clientDetected = false;

export function initI18n() {
  if (!initialized) {
    initialized = true;
    i18n.use(initReactI18next).init({
      resources: {
        fr: { translation: fr },
        en: { translation: en },
      },
      lng: "fr", // deterministic initial language for SSR & first client render
      fallbackLng: "fr",
      supportedLngs: ["fr", "en"],
      interpolation: { escapeValue: false },
    });
  }
  return i18n;
}

/**
 * Run only on the client, AFTER hydration, to switch to the user's preferred
 * language without causing an SSR/client text mismatch.
 */
export function detectClientLanguage() {
  if (clientDetected || typeof window === "undefined") return;
  clientDetected = true;

  let lang: string | null = null;
  try {
    lang = window.localStorage.getItem(STORAGE_KEY);
  } catch {
    // ignore
  }
  if (!lang) {
    const nav = window.navigator.language || "fr";
    lang = nav.toLowerCase().startsWith("en") ? "en" : "fr";
  }
  if (lang !== i18n.resolvedLanguage) {
    void i18n.changeLanguage(lang);
  }

  // Persist any future language changes
  i18n.on("languageChanged", (lng) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, lng);
    } catch {
      // ignore
    }
  });
}

export default i18n;
