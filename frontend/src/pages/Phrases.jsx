import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Copy, Check } from "lucide-react";
import { toast } from "sonner";
import { api } from "../lib/api";
import { track } from "../lib/track";
import { useTrip } from "../context/TripContext";
import { useLang } from "../context/LanguageContext";
import { Seo } from "../components/Seo";

const CATEGORY_ORDER = ["Salutations", "Politesse", "Achats", "Restaurant", "Transport", "Urgence"];
const CATEGORY_EMOJI = {
  Salutations: "👋", Politesse: "🙏", Achats: "🛍️", Restaurant: "🍽️", Transport: "🚌", Urgence: "🆘",
};

export default function Phrases() {
  const { country, setCountry } = useTrip();
  const { t } = useLang();
  const [countries, setCountries] = useState([]);
  const [phrases, setPhrases] = useState([]);
  const [copied, setCopied] = useState(null);

  useEffect(() => {
    api.get("/countries").then((res) => setCountries(res.data)).catch(() => {});
  }, []);

  useEffect(() => {
    if (!country?.slug) return;
    api.get(`/countries/${country.slug}/phrases`).then((res) => setPhrases(res.data)).catch(() => {});
  }, [country?.slug]);

  const copyPhrase = (p) => {
    navigator.clipboard?.writeText(p.local).catch(() => {});
    setCopied(p.id);
    toast.success(t("copied"));
    track("phrase_copied", p.id);
    setTimeout(() => setCopied(null), 1500);
  };

  const grouped = CATEGORY_ORDER.map((cat) => ({
    cat,
    items: phrases.filter((p) => p.category === cat),
  })).filter((g) => g.items.length > 0);

  return (
    <div className="pb-28">
      <Seo
        title={country ? `Phrases utiles en ${country.language} — ${country.name} ${country.flag}` : "Phrases utiles par pays"}
        description={
          country
            ? `${phrases.length} phrases indispensables en ${country.language} avec prononciation : bonjour, merci, combien ça coûte, au secours… Parle comme un local en ${country.name}.`
            : "Les phrases types indispensables (salutations, achats, restaurant, urgence) avec prononciation pour 21 pays : thaï, japonais, arabe, espagnol, vietnamien…"
        }
        keywords={
          country
            ? `phrases ${country.language}, parler ${country.language}, bonjour en ${country.language}, merci en ${country.language}, phrases voyage ${country.name}`
            : "phrases utiles voyage, phrases par pays, prononciation, vocabulaire voyage"
        }
      />
      <header className="bg-gradient-to-br from-rose-400 to-orange-400 text-white px-6 pt-10 pb-8 rounded-b-[40px]">
        <h1 className="font-display text-4xl font-semibold">{t("phrasesTitle")}</h1>
        <p className="text-white/90 text-sm mt-1.5">
          {country ? `${t("phrasesSub")} ${country.name} ${country.flag}` : t("phrasesChoose")}
        </p>
      </header>

      {/* Country chips */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar px-6 mt-6 pb-1" data-testid="phrases-country-chips">
        {countries.map((c) => (
          <button
            key={c.slug}
            data-testid={`phrases-chip-${c.slug}`}
            onClick={() => setCountry(c)}
            className={`flex-shrink-0 rounded-full px-3.5 py-2 text-xs font-bold flex items-center gap-1.5 transition-colors ${
              country?.slug === c.slug
                ? "bg-gradient-to-r from-rose-400 to-orange-400 text-white shadow"
                : "bg-white text-[#16282E]/70 border border-[#16282E]/10"
            }`}
          >
            <span className="text-base">{c.flag}</span> {c.name}
          </button>
        ))}
      </div>

      {!country ? (
        <p className="text-sm text-[#16282E]/50 text-center mt-10 px-6">{t("phrasesSelectPrompt")}</p>
      ) : (
        <div className="px-6 mt-6 space-y-6" data-testid="phrases-list">
          {grouped.map(({ cat, items }) => (
            <section key={cat}>
              <h2 className="font-display text-xl font-semibold text-[#16282E] mb-2.5">
                {CATEGORY_EMOJI[cat]} {cat}
              </h2>
              <div className="space-y-2.5">
                {items.map((p, i) => (
                  <motion.div
                    key={p.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.03 }}
                    data-testid={`phrase-card-${p.id}`}
                    className="bg-white rounded-[20px] p-4 border border-[#16282E]/5 shadow-sm flex items-center gap-3"
                  >
                    <div className="flex-1 min-w-0">
                      <p className="font-bold text-[15px] text-[#16282E] leading-snug">{p.local}</p>
                      <p className="text-xs text-rose-500 font-semibold mt-0.5 italic">🔊 {p.phonetic}</p>
                      <p className="text-[13px] text-[#16282E]/60 mt-0.5">{p.french}</p>
                    </div>
                    <button
                      data-testid={`phrase-copy-${p.id}`}
                      onClick={() => copyPhrase(p)}
                      className="flex-shrink-0 w-9 h-9 rounded-full bg-rose-50 text-rose-500 flex items-center justify-center hover:bg-rose-100 transition-colors"
                      aria-label="Copier la phrase"
                    >
                      {copied === p.id ? <Check size={15} /> : <Copy size={15} />}
                    </button>
                  </motion.div>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
