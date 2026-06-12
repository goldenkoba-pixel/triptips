import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Sparkles, ArrowRight, Map, Trophy } from "lucide-react";
import { api, PROFILES } from "../lib/api";
import { track } from "../lib/track";
import { useTrip } from "../context/TripContext";
import { useAuth } from "../context/AuthContext";
import { useLang } from "../context/LanguageContext";
import { Seo } from "../components/Seo";

const SectionTitle = ({ children }) => (
  <h2 className="font-display text-2xl font-semibold text-[#16282E] mb-3 px-6">{children}</h2>
);

export default function Home() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { lang, t, toggleLang } = useLang();
  const { country, city, profile, setCountry, setCity, setProfile } = useTrip();
  const [countries, setCountries] = useState([]);
  const [cities, setCities] = useState([]);

  useEffect(() => {
    api.get("/countries").then((res) => setCountries(res.data)).catch(() => {});
  }, []);

  useEffect(() => {
    if (!country?.slug) {
      setCities([]);
      return;
    }
    api.get(`/countries/${country.slug}`).then((res) => setCities(res.data.cities || [])).catch(() => {});
  }, [country?.slug]);

  const firstName = user?.name?.split(" ")[0] || "voyageur";

  const selectCountry = (c) => {
    setCountry(c);
    track("country_selected", c.slug);
  };

  const selectCity = (name) => {
    const next = city === name ? null : name;
    setCity(next);
    if (next) track("city_selected", next);
  };

  return (
    <div className="pb-28">
      <Seo
        title={country ? `Bons plans ${country.name} ${country.flag}` : "Bons plans voyage, arnaques & phrases locales"}
        description={
          country
            ? `Bons plans, arnaques à éviter, règles locales et phrases utiles en ${country.name} : ${cities.map((v) => v.name).join(", ")}. Monnaie : ${country.currency} (${country.currency_code}).`
            : "Choisis ton pays parmi 21 destinations (Thaïlande, Japon, Maroc, Mexique…), ta ville et ton style de voyage — découvre les vrais bons plans locaux."
        }
        keywords={
          country
            ? `${country.name}, voyage ${country.name}, bons plans ${country.name}, arnaques ${country.name}, phrases ${country.language}, ${cities.map((v) => v.name).join(", ")}`
            : undefined
        }
      />
      {/* Hero */}
      <motion.header
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-br from-rose-400 to-orange-400 text-white px-6 pt-10 pb-10 rounded-b-[40px] relative overflow-hidden"
      >
        <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-white/10" />
        <div className="flex items-center justify-between relative z-10">
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur rounded-full px-3.5 py-1 mb-4">
            <Sparkles size={14} />
            <span className="text-xs font-semibold">{t("hello")} {firstName} !</span>
          </div>
          <button
            data-testid="lang-toggle"
            onClick={toggleLang}
            className="bg-white/20 backdrop-blur rounded-full px-3 py-1.5 text-xs font-bold hover:bg-white/30 transition-colors"
          >
            {lang === "fr" ? "🇬🇧 EN" : "🇫🇷 FR"}
          </button>
        </div>
        <h1 className="font-display text-5xl font-semibold tracking-tight">TripTips</h1>
        <p className="font-display italic text-xl mt-1.5">
          {country ? `${country.flag} ${country.tagline}` : t("chooseAdventure")}
        </p>
        <p className="text-white/90 text-sm mt-2 max-w-xs">{t("heroSub")}</p>
      </motion.header>

      {/* 1. Pays */}
      <section className="mt-8">
        <SectionTitle>{t("sectionCountry")}</SectionTitle>
        <div className="flex gap-3 overflow-x-auto no-scrollbar px-6 pb-2" data-testid="country-list">
          {countries.map((c) => (
            <button
              key={c.slug}
              data-testid={`country-card-${c.slug}`}
              onClick={() => selectCountry(c)}
              className={`flex-shrink-0 w-28 bg-white rounded-[24px] p-4 text-center border-2 transition-all hover:-translate-y-1 ${
                country?.slug === c.slug
                  ? "border-rose-400 shadow-md shadow-rose-200/60"
                  : "border-[#16282E]/5 shadow-sm"
              }`}
            >
              <span className="text-3xl">{c.flag}</span>
              <p className="font-bold text-sm mt-1.5 text-[#16282E] leading-tight">{c.name}</p>
              <p className="text-xs text-[#16282E]/55 mt-0.5">{c.currency}</p>
            </button>
          ))}
        </div>
      </section>

      {/* 2. Ville */}
      <section className="mt-7">
        <SectionTitle>{t("sectionCity")}</SectionTitle>
        {cities.length === 0 ? (
          <p className="px-6 text-sm text-[#16282E]/50">{t("chooseCountryFirst")}</p>
        ) : (
          <div className="flex gap-3 overflow-x-auto no-scrollbar px-6 pb-2" data-testid="city-list">
            {cities.map((v) => (
              <button
                key={v.name}
                data-testid={`city-card-${v.name}`}
                onClick={() => selectCity(v.name)}
                className={`flex-shrink-0 w-32 bg-white rounded-[24px] p-4 text-center border-2 transition-all hover:-translate-y-1 ${
                  city === v.name
                    ? "border-rose-400 shadow-md shadow-rose-200/60"
                    : "border-[#16282E]/5 shadow-sm"
                }`}
              >
                <span className="w-12 h-12 mx-auto rounded-full bg-gradient-to-br from-rose-100 to-orange-100 flex items-center justify-center text-2xl">
                  {v.emoji}
                </span>
                <p className="font-bold text-sm mt-2 text-[#16282E] leading-tight">{v.name}</p>
                <p className="text-[11px] text-[#16282E]/55 mt-0.5 leading-tight">{v.tagline}</p>
              </button>
            ))}
          </div>
        )}
      </section>

      {/* 3. Profil */}
      <section className="mt-7">
        <SectionTitle>{t("sectionProfile")}</SectionTitle>
        <div className="grid grid-cols-2 gap-3 px-6" data-testid="profile-list">
          {PROFILES.map((p, i) => {
            const label = t("profiles")[p.id];
            return (
              <button
                key={p.id}
                data-testid={`profile-card-${p.id}`}
                onClick={() => setProfile(profile === p.id ? null : p.id)}
                className={`bg-white rounded-[24px] p-4 text-left border-2 transition-all hover:-translate-y-1 ${
                  i === 4 ? "col-span-2" : ""
                } ${
                  profile === p.id
                    ? "border-rose-400 shadow-md shadow-rose-200/60"
                    : "border-[#16282E]/5 shadow-sm"
                }`}
              >
                <span className="text-2xl">{p.emoji}</span>
                <p className="font-bold text-sm mt-1.5 text-[#16282E]">{label.name}</p>
                <p className="text-xs text-[#16282E]/55 mt-0.5 leading-snug">{label.desc}</p>
              </button>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <div className="px-6 mt-8">
        <button
          data-testid="see-tips-btn"
          onClick={() => navigate("/explore")}
          disabled={!country}
          className="w-full rounded-full bg-gradient-to-r from-rose-400 to-orange-400 text-white font-bold py-4 px-8 shadow-lg shadow-rose-300/40 hover:-translate-y-1 transition-transform disabled:opacity-50 disabled:hover:translate-y-0 flex items-center justify-center gap-2"
        >
          {t("seeTips")} <ArrowRight size={18} />
        </button>
        <p className="text-center text-xs text-[#16282E]/50 mt-3">{t("tipHint")}</p>
      </div>

      {/* Raccourcis */}
      <section className="mt-8">
        <SectionTitle>{t("shortcuts")}</SectionTitle>
        <div className="grid grid-cols-2 gap-3 px-6">
          <Link
            to="/map"
            data-testid="shortcut-map"
            className="bg-white rounded-[24px] p-4 border border-[#16282E]/5 shadow-sm hover:-translate-y-1 transition-transform"
          >
            <span className="w-10 h-10 rounded-full bg-gradient-to-br from-rose-100 to-orange-100 flex items-center justify-center">
              <Map size={19} className="text-rose-500" />
            </span>
            <p className="font-bold text-sm mt-2 text-[#16282E]">🗺️ {t("mapCard")}</p>
            <p className="text-xs text-[#16282E]/55 mt-0.5">{t("mapCardSub")}</p>
          </Link>
          <Link
            to="/challenges"
            data-testid="shortcut-challenges"
            className="bg-white rounded-[24px] p-4 border border-[#16282E]/5 shadow-sm hover:-translate-y-1 transition-transform"
          >
            <span className="w-10 h-10 rounded-full bg-gradient-to-br from-rose-100 to-orange-100 flex items-center justify-center">
              <Trophy size={19} className="text-rose-500" />
            </span>
            <p className="font-bold text-sm mt-2 text-[#16282E]">🏆 {t("challengesCard")}</p>
            <p className="text-xs text-[#16282E]/55 mt-0.5">{t("challengesCardSub")}</p>
          </Link>
        </div>
      </section>
    </div>
  );
}
