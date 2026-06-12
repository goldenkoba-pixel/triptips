import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { api } from "../lib/api";
import { track } from "../lib/track";
import { useTrip } from "../context/TripContext";
import { useLang } from "../context/LanguageContext";
import { Seo } from "../components/Seo";

export default function Explore() {
  const { country, city, profile } = useTrip();
  const { t } = useLang();
  const [tab, setTab] = useState("");
  const [tips, setTips] = useState([]);
  const [topCities, setTopCities] = useState([]);
  const [loading, setLoading] = useState(false);

  const TABS = [
    { id: "", label: t("tabAll") },
    { id: "bon_plan", label: t("tabDeals") },
    { id: "arnaque", label: t("tabScams") },
    { id: "regle", label: t("tabRules") },
  ];

  const TYPE_STYLE = {
    bon_plan: { badge: t("badgeDeal"), cls: "bg-emerald-100 text-emerald-700" },
    arnaque: { badge: t("badgeScam"), cls: "bg-red-100 text-red-600" },
    regle: { badge: t("badgeRule"), cls: "bg-sky-100 text-sky-700" },
  };

  useEffect(() => {
    api.get("/cities/top").then((res) => setTopCities(res.data)).catch(() => {});
  }, []);

  useEffect(() => {
    if (country?.slug) track("tips_viewed", country.slug);
  }, [country?.slug]);

  useEffect(() => {
    if (!country?.slug) return;
    setLoading(true);
    const params = {};
    if (tab) params.type = tab;
    if (city) params.city = city;
    if (profile) params.profile = profile;
    api
      .get(`/countries/${country.slug}/tips`, { params })
      .then((res) => setTips(res.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [country?.slug, city, profile, tab]);

  const selectTab = (id) => {
    setTab(id);
    if (id === "arnaque" && country?.slug) track("scam_tab_viewed", country.slug);
  };

  const profileName = profile ? t("profiles")[profile]?.name : null;

  return (
    <div className="pb-28">
      <Seo
        title={country ? `Bons plans & arnaques ${country.name} ${country.flag}` : "Explorer les plus grandes villes du monde"}
        description={
          country
            ? `${tips.length} conseils en ${country.name}${city ? ` à ${city}` : ""} : bons plans locaux, arnaques à éviter et règles culturelles. Plus les plus grandes villes du monde : Tokyo, Delhi, Shanghai, São Paulo…`
            : "Les plus grandes villes du monde (Tokyo, Delhi, Shanghai, New York, Le Caire, Mexico…) et tous les bons plans voyage par pays."
        }
        keywords={
          country
            ? `bons plans ${country.name}, arnaques ${country.name}, règles locales ${country.name}${city ? `, ${city}` : ""}, plus grandes villes du monde`
            : "plus grandes villes du monde, Tokyo, Delhi, Shanghai, New York, mégalopoles, bons plans voyage"
        }
      />
      <header className="bg-gradient-to-br from-rose-400 to-orange-400 text-white px-6 pt-10 pb-8 rounded-b-[40px]">
        <h1 className="font-display text-4xl font-semibold">{t("exploreTitle")}</h1>
        <p className="text-white/90 text-sm mt-1.5" data-testid="explore-context">
          {country
            ? `${country.flag} ${country.name}${city ? ` · ${city}` : ""}${profileName ? ` · ${profileName}` : ""}`
            : t("exploreEmpty")}
        </p>
      </header>

      {/* Top villes du monde */}
      <section className="mt-7">
        <h2 className="font-display text-2xl font-semibold text-[#16282E] mb-3 px-6">{t("topCities")}</h2>
        <div className="flex gap-3 overflow-x-auto no-scrollbar px-6 pb-2" data-testid="top-cities-list">
          {topCities.map((v) => (
            <div
              key={v.id}
              data-testid={`top-city-${v.name}`}
              className="flex-shrink-0 w-36 bg-white rounded-[24px] p-4 border border-[#16282E]/5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <span className="text-2xl">{v.emoji}</span>
                <span className="text-lg">{v.country_flag}</span>
              </div>
              <p className="font-bold text-sm mt-2 text-[#16282E]">{v.name}</p>
              <p className="text-[11px] text-[#16282E]/55 leading-tight">{v.tagline}</p>
              <p className="text-[11px] font-bold text-rose-500 mt-1.5">
                {v.population_m} {t("inhabitants")}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Tips */}
      <section className="mt-7 px-6">
        <h2 className="font-display text-2xl font-semibold text-[#16282E] mb-3">
          {country ? `${t("plansIn")} ${country.name}` : t("yourPlans")}
        </h2>

        {!country ? (
          <Link
            to="/"
            data-testid="explore-go-home"
            className="block bg-white rounded-[24px] p-6 text-center border border-dashed border-rose-300 text-sm text-[#16282E]/60"
          >
            {t("goHomePrompt")}
          </Link>
        ) : (
          <>
            <div className="flex gap-2 overflow-x-auto no-scrollbar mb-4" data-testid="tips-tabs">
              {TABS.map((tb) => (
                <button
                  key={tb.id}
                  data-testid={`tips-tab-${tb.id || "all"}`}
                  onClick={() => selectTab(tb.id)}
                  className={`flex-shrink-0 rounded-full px-4 py-2 text-xs font-bold transition-colors ${
                    tab === tb.id
                      ? "bg-gradient-to-r from-rose-400 to-orange-400 text-white shadow"
                      : "bg-white text-[#16282E]/70 border border-[#16282E]/10"
                  }`}
                >
                  {tb.label}
                </button>
              ))}
            </div>

            {loading ? (
              <p className="text-sm text-[#16282E]/50 py-6 text-center">{t("loading")}</p>
            ) : (
              <div className="space-y-3" data-testid="tips-list">
                {tips.map((tip, i) => {
                  const style = TYPE_STYLE[tip.type];
                  return (
                    <motion.div
                      key={tip.id}
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.04 }}
                      data-testid={`tip-card-${tip.id}`}
                      className="bg-white rounded-[24px] p-5 border border-[#16282E]/5 shadow-sm"
                    >
                      <div className="flex items-start gap-3">
                        <span className="text-2xl">{tip.emoji}</span>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className={`text-[10px] font-bold uppercase tracking-wide rounded-full px-2.5 py-0.5 ${style.cls}`}>
                              {style.badge}
                            </span>
                            {tip.city && (
                              <span className="text-[10px] font-semibold text-[#16282E]/50">📍 {tip.city}</span>
                            )}
                          </div>
                          <h3 className="font-bold text-[15px] text-[#16282E] mt-1.5">{tip.title}</h3>
                          <p className="text-[13px] text-[#16282E]/65 mt-1 leading-relaxed">{tip.description}</p>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
                {tips.length === 0 && (
                  <p className="text-sm text-[#16282E]/50 py-6 text-center">{t("noPlans")}</p>
                )}
              </div>
            )}
          </>
        )}
      </section>
    </div>
  );
}
