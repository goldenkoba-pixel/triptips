import { NavLink } from "react-router-dom";
import { Home, Compass, Languages, Sparkles, UserRound } from "lucide-react";
import { useLang } from "../context/LanguageContext";

export const BottomNav = () => {
  const { t } = useLang();
  const items = [
    { to: "/", label: t("navHome"), icon: Home, testId: "nav-home" },
    { to: "/explore", label: t("navExplore"), icon: Compass, testId: "nav-explore" },
    { to: "/phrases", label: t("navPhrases"), icon: Languages, testId: "nav-phrases" },
    { to: "/chat", label: t("navChat"), icon: Sparkles, testId: "nav-chat" },
    { to: "/profile", label: t("navProfile"), icon: UserRound, testId: "nav-profile" },
  ];

  return (
    <nav
      data-testid="bottom-nav"
      className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md z-[1100] bg-[#FBF5E9]/85 backdrop-blur-xl border-t border-[#16282E]/10"
    >
      <div className="flex justify-around items-center py-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]">
        {items.map(({ to, label, icon: Icon, testId }) => (
          <NavLink
            key={to}
            to={to}
            end={to === "/"}
            data-testid={testId}
            className={({ isActive }) =>
              `flex flex-col items-center gap-0.5 px-3 py-1 rounded-2xl transition-transform ${
                isActive ? "scale-105 text-rose-500" : "text-[#16282E]/55 hover:text-[#16282E]"
              }`
            }
          >
            {({ isActive }) => (
              <>
                <Icon size={21} strokeWidth={isActive ? 2.4 : 1.8} />
                <span className={`text-[10px] font-semibold ${isActive ? "text-rose-500" : ""}`}>
                  {label}
                </span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
};
