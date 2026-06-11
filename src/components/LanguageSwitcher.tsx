import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

export function LanguageSwitcher() {
  const { i18n } = useTranslation();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const current = i18n.resolvedLanguage ?? "fr";

  const toggle = () => {
    const next = current.startsWith("fr") ? "en" : "fr";
    void i18n.changeLanguage(next);
  };

  return (
    <button
      onClick={toggle}
      aria-label="Change language"
      className="grid h-9 min-w-[44px] place-items-center rounded-full bg-card px-2 text-sm font-bold shadow-sm transition-transform active:scale-95"
      style={{ color: "var(--color-foreground)" }}
      suppressHydrationWarning
    >
      <span suppressHydrationWarning>
        {!mounted ? "🌐" : current.startsWith("fr") ? "🇫🇷 FR" : "🇬🇧 EN"}
      </span>
    </button>
  );
}
