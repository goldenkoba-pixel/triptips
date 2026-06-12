import { useAuth } from "../context/AuthContext";
import { Seo } from "../components/Seo";

export default function Login() {
  const { login } = useAuth();

  return (
    <div className="min-h-screen w-full max-w-md mx-auto relative overflow-hidden bg-gradient-to-br from-rose-400 via-rose-400 to-orange-400 flex flex-col">
      <Seo
        title="Connexion"
        description="Connecte-toi avec Google et accède aux bons plans voyage, anti-arnaques, phrases locales et à TripAI, ton assistant voyage IA — 21 pays, les plus grandes villes du monde."
      />
      <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-white/10 blur-2xl" />
      <div className="absolute bottom-32 -left-16 w-48 h-48 rounded-full bg-orange-300/30 blur-2xl" />

      <div className="flex-1 flex flex-col justify-center px-8 relative z-10">
        <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur rounded-full px-4 py-1.5 w-fit mb-6">
          <span className="text-white text-sm font-semibold">✨ Hello voyageur !</span>
        </div>
        <h1 className="font-display text-6xl text-white font-semibold tracking-tight mb-3">
          TripTips <span className="inline-block">🌴</span>
        </h1>
        <p className="text-white/95 font-display italic text-2xl mb-2">
          Sourires, street food, plages
        </p>
        <p className="text-white/85 text-base leading-relaxed max-w-xs">
          Bons plans, anti-arnaques, phrases locales et un assistant IA — pour voyager comme un local.
        </p>

        <div className="mt-10 space-y-3">
          {[
            ["🌍", "21 pays & les plus grandes villes du monde"],
            ["🗣️", "Phrases types pour chaque pays"],
            ["🤖", "TripAI, ton assistant voyage personnel"],
            ["🛡️", "Anti-arnaques testés sur le terrain"],
          ].map(([emoji, text]) => (
            <div key={text} className="flex items-center gap-3 text-white/95">
              <span className="text-xl">{emoji}</span>
              <span className="text-sm font-medium">{text}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="px-8 pb-12 relative z-10">
        <button
          data-testid="google-login-btn"
          onClick={login}
          className="w-full bg-white rounded-full py-4 px-6 flex items-center justify-center gap-3 font-semibold text-[#16282E] shadow-xl hover:-translate-y-1 transition-transform"
        >
          <svg width="20" height="20" viewBox="0 0 24 24">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.27-4.74 3.27-8.1z" />
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
            <path fill="#FBBC05" d="M5.84 14.1A7.16 7.16 0 0 1 5.46 12c0-.73.13-1.43.38-2.1V7.06H2.18A10.97 10.97 0 0 0 1 12c0 1.77.43 3.45 1.18 4.94l3.66-2.84z" />
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.16-3.16C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
          </svg>
          Continuer avec Google
        </button>
        <p className="text-white/70 text-xs text-center mt-4">
          Connexion sécurisée — aucune carte requise
        </p>
      </div>
    </div>
  );
}
