import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Trophy } from "lucide-react";
import { api } from "../lib/api";
import { useLang } from "../context/LanguageContext";
import { Seo } from "../components/Seo";

export default function Challenges() {
  const { lang, t } = useLang();
  const [challenges, setChallenges] = useState([]);

  useEffect(() => {
    api.get("/challenges").then((res) => setChallenges(res.data)).catch(() => {});
  }, []);

  const unlockedCount = challenges.filter((c) => c.unlocked).length;

  return (
    <div className="pb-28">
      <Seo
        title="Défis & badges de voyageur"
        description="Gagne des trophées en explorant : Globe-trotteur, Polyglotte, Anti-arnaque, Cartographe… 11 défis de voyage à débloquer sur TripTips."
        keywords="défis voyage, badges voyage, gamification voyage, trophées voyageur"
      />
      <header className="bg-gradient-to-br from-rose-400 to-orange-400 text-white px-6 pt-10 pb-8 rounded-b-[40px]">
        <h1 className="font-display text-4xl font-semibold flex items-center gap-2">
          {t("challengesTitle")} <Trophy size={26} />
        </h1>
        <p className="text-white/90 text-sm mt-1.5" data-testid="badges-count">
          🏆 {unlockedCount}/{challenges.length} {t("badgesUnlocked")}
        </p>
      </header>

      <div className="grid grid-cols-2 gap-3 px-6 mt-6" data-testid="challenges-list">
        {challenges.map((c, i) => {
          const name = lang === "en" ? c.name_en : c.name;
          const desc = lang === "en" ? c.desc_en : c.desc;
          const pct = Math.round((c.progress / c.target) * 100);
          return (
            <motion.div
              key={c.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
              data-testid={`challenge-card-${c.id}`}
              className={`rounded-[24px] p-4 border transition-all ${
                c.unlocked
                  ? "bg-gradient-to-br from-rose-400 to-orange-400 text-white border-transparent shadow-lg shadow-rose-200/60"
                  : "bg-white text-[#16282E] border-[#16282E]/5 shadow-sm"
              }`}
            >
              <span className={`text-3xl ${c.unlocked ? "" : "grayscale opacity-60"}`}>{c.emoji}</span>
              <p className="font-bold text-sm mt-2 leading-tight">{name}</p>
              <p className={`text-[11px] mt-1 leading-snug ${c.unlocked ? "text-white/85" : "text-[#16282E]/55"}`}>
                {desc}
              </p>
              {c.unlocked ? (
                <p className="text-[11px] font-bold mt-2.5">✓ {lang === "en" ? "Unlocked!" : "Débloqué !"}</p>
              ) : (
                <div className="mt-2.5">
                  <div className="h-1.5 rounded-full bg-[#16282E]/8 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-rose-400 to-orange-400 transition-all"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <p className="text-[10px] font-bold text-[#16282E]/45 mt-1">
                    {c.progress}/{c.target}
                  </p>
                </div>
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
