import { useNavigate, Link } from "react-router-dom";
import { LogOut, MapPin, Trophy, ChevronRight } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useTrip } from "../context/TripContext";
import { useLang } from "../context/LanguageContext";
import { Seo } from "../components/Seo";

export default function Profile() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { country, city, profile } = useTrip();
  const { lang, t, toggleLang } = useLang();
  const profileInfo = profile ? t("profiles")[profile] : null;
  const profileEmoji = { budget: "💸", foodie: "🍜", chill: "🧘", aventure: "🏝️", couple: "💞" }[profile];

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  return (
    <div className="pb-28">
      <Seo title="Mon profil" description="Ton profil TripTips : voyage en cours, badges et préférences." />
      <header className="bg-gradient-to-br from-rose-400 to-orange-400 text-white px-6 pt-10 pb-14 rounded-b-[40px] text-center relative">
        <button
          data-testid="lang-toggle-profile"
          onClick={toggleLang}
          className="absolute top-6 right-6 bg-white/20 backdrop-blur rounded-full px-3 py-1.5 text-xs font-bold hover:bg-white/30 transition-colors"
        >
          {lang === "fr" ? "🇬🇧 EN" : "🇫🇷 FR"}
        </button>
        <img
          src={user?.picture || "https://api.dicebear.com/9.x/thumbs/svg?seed=trip"}
          alt={user?.name}
          referrerPolicy="no-referrer"
          className="w-20 h-20 rounded-full border-4 border-white/40 mx-auto object-cover"
          data-testid="profile-avatar"
        />
        <h1 className="font-display text-3xl font-semibold mt-3" data-testid="profile-name">
          {user?.name}
        </h1>
        <p className="text-white/85 text-sm" data-testid="profile-email">{user?.email}</p>
      </header>

      <div className="px-6 -mt-6 space-y-4">
        <div className="bg-white rounded-[24px] p-5 border border-[#16282E]/5 shadow-sm" data-testid="profile-trip-summary">
          <h2 className="font-display text-xl font-semibold text-[#16282E] flex items-center gap-2">
            <MapPin size={17} className="text-rose-400" /> {t("profileTrip")}
          </h2>
          <div className="mt-3 space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-[#16282E]/55">{t("labelCountry")}</span>
              <span className="font-bold text-[#16282E]">
                {country ? `${country.flag} ${country.name}` : "—"}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#16282E]/55">{t("labelCity")}</span>
              <span className="font-bold text-[#16282E]">{city || "—"}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#16282E]/55">{t("labelStyle")}</span>
              <span className="font-bold text-[#16282E]">
                {profileInfo ? `${profileEmoji} ${profileInfo.name}` : "—"}
              </span>
            </div>
          </div>
        </div>

        <Link
          to="/challenges"
          data-testid="profile-challenges-link"
          className="bg-white rounded-[24px] p-5 border border-[#16282E]/5 shadow-sm flex items-center gap-3 hover:-translate-y-0.5 transition-transform"
        >
          <span className="w-10 h-10 rounded-full bg-gradient-to-br from-rose-100 to-orange-100 flex items-center justify-center">
            <Trophy size={19} className="text-rose-500" />
          </span>
          <div className="flex-1">
            <p className="font-bold text-sm text-[#16282E]">🏆 {t("myBadges")}</p>
            <p className="text-xs text-[#16282E]/55">{t("myBadgesSub")}</p>
          </div>
          <ChevronRight size={18} className="text-[#16282E]/40" />
        </Link>

        <div className="bg-white rounded-[24px] p-5 border border-[#16282E]/5 shadow-sm">
          <h2 className="font-display text-xl font-semibold text-[#16282E]">{t("about")}</h2>
          <p className="text-[13px] text-[#16282E]/60 mt-2 leading-relaxed">{t("aboutText")}</p>
        </div>

        <button
          data-testid="logout-btn"
          onClick={handleLogout}
          className="w-full rounded-full bg-white border border-red-200 text-red-500 font-bold py-3.5 px-8 flex items-center justify-center gap-2 hover:bg-red-50 transition-colors"
        >
          <LogOut size={17} /> {t("logout")}
        </button>
      </div>
    </div>
  );
}
