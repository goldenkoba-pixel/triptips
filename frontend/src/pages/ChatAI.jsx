import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Send, RotateCcw, Sparkles } from "lucide-react";
import { API, api } from "../lib/api";
import { track } from "../lib/track";
import { useTrip } from "../context/TripContext";
import { useLang } from "../context/LanguageContext";
import { Seo } from "../components/Seo";

const newSessionId = () => `chat_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;

export default function ChatAI() {
  const { country, city, profile } = useTrip();
  const { lang, t } = useLang();
  const [sessionId, setSessionId] = useState(() => {
    const saved = localStorage.getItem("triptips_chat_session");
    if (saved) return saved;
    const id = newSessionId();
    localStorage.setItem("triptips_chat_session", id);
    return id;
  });
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [streaming, setStreaming] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    api.get(`/chat/history/${sessionId}`).then((res) => setMessages(res.data)).catch(() => {});
  }, [sessionId]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, streaming]);

  const sendMessage = async (text) => {
    const content = (text || input).trim();
    if (!content || streaming) return;
    setInput("");
    setMessages((m) => [...m, { role: "user", content }, { role: "assistant", content: "" }]);
    setStreaming(true);
    track("chat_message_sent");

    try {
      const res = await fetch(`${API}/chat`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          session_id: sessionId,
          message: content,
          country: country?.name || "",
          city: city || "",
          profile: profile ? t("profiles")[profile]?.name : "",
          language: lang,
        }),
      });
      if (!res.ok || !res.body) throw new Error("stream failed");

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";
      let acc = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        const parts = buffer.split("\n\n");
        buffer = parts.pop();
        for (const part of parts) {
          if (!part.startsWith("data: ")) continue;
          const data = part.slice(6);
          if (data === "[DONE]") continue;
          if (data === "[ERROR]") throw new Error("llm error");
          acc += data.replaceAll("<|nl|>", "\n");
          setMessages((m) => {
            const copy = [...m];
            copy[copy.length - 1] = { role: "assistant", content: acc };
            return copy;
          });
        }
      }
    } catch {
      setMessages((m) => {
        const copy = [...m];
        copy[copy.length - 1] = { role: "assistant", content: t("chatError") };
        return copy;
      });
    } finally {
      setStreaming(false);
    }
  };

  const resetChat = () => {
    const id = newSessionId();
    localStorage.setItem("triptips_chat_session", id);
    setSessionId(id);
    setMessages([]);
  };

  return (
    <div className="flex flex-col h-screen pb-20">
      <Seo
        title={country ? `TripAI — Assistant voyage IA ${country.name}` : "TripAI — Assistant voyage IA"}
        description="Pose tes questions voyage à TripAI : budget par jour, arnaques à éviter, itinéraires, plats à goûter, phrases locales. Réponses instantanées par IA."
        keywords="assistant voyage IA, chatbot voyage, IA voyage, conseils voyage personnalisés, itinéraire IA"
      />
      <header className="bg-gradient-to-br from-rose-400 to-orange-400 text-white px-6 pt-10 pb-6 rounded-b-[32px] flex-shrink-0">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-display text-3xl font-semibold flex items-center gap-2">
              TripAI <Sparkles size={20} />
            </h1>
            <p className="text-white/90 text-xs mt-1" data-testid="chat-context">
              {country
                ? `${t("chatExpert")} ${country.flag} ${country.name}${city ? ` · ${city}` : ""}`
                : t("chatSub")}
            </p>
          </div>
          <button
            data-testid="chat-reset-btn"
            onClick={resetChat}
            className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/30 transition-colors"
            aria-label="Nouvelle conversation"
          >
            <RotateCcw size={16} />
          </button>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto px-5 py-4 space-y-3" data-testid="chat-messages">
        {messages.length === 0 && (
          <div className="mt-6">
            <div className="text-center mb-6">
              <span className="text-4xl">🤖🌴</span>
              <p className="font-display text-xl font-semibold text-[#16282E] mt-2">{t("chatHello")}</p>
              <p className="text-sm text-[#16282E]/60 mt-1 px-4">{t("chatIntro")}</p>
            </div>
            <div className="space-y-2">
              {t("suggestions").map((s, idx) => (
                <button
                  key={s}
                  data-testid={`chat-suggestion-${idx}`}
                  onClick={() => sendMessage(s)}
                  className="w-full bg-white rounded-2xl px-4 py-3 text-left text-sm font-medium text-[#16282E]/80 border border-[#16282E]/8 shadow-sm hover:-translate-y-0.5 transition-transform"
                >
                  💬 {s}
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((m, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[85%] rounded-3xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
                m.role === "user"
                  ? "bg-gradient-to-r from-rose-400 to-orange-400 text-white rounded-br-lg"
                  : "bg-white text-[#16282E] border border-[#16282E]/5 shadow-sm rounded-bl-lg"
              }`}
            >
              {m.content || (
                <span className="inline-flex gap-1 items-center py-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-400 animate-bounce" />
                  <span className="w-1.5 h-1.5 rounded-full bg-orange-400 animate-bounce [animation-delay:120ms]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-400 animate-bounce [animation-delay:240ms]" />
                </span>
              )}
            </div>
          </motion.div>
        ))}
        <div ref={bottomRef} />
      </div>

      <div className="px-5 pb-3 flex-shrink-0">
        <div className="flex items-center gap-2 bg-white rounded-full border border-[#16282E]/10 shadow-md pl-5 pr-1.5 py-1.5">
          <input
            data-testid="chat-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            placeholder={t("chatPlaceholder")}
            className="flex-1 bg-transparent outline-none text-sm text-[#16282E] placeholder:text-[#16282E]/40"
          />
          <button
            data-testid="chat-send-btn"
            onClick={() => sendMessage()}
            disabled={streaming || !input.trim()}
            className="w-10 h-10 rounded-full bg-gradient-to-r from-rose-400 to-orange-400 text-white flex items-center justify-center disabled:opacity-40 hover:scale-105 transition-transform"
            aria-label="Envoyer"
          >
            <Send size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
