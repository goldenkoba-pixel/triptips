import { toast } from "sonner";
import { api } from "./api";

/** Fire-and-forget challenge event tracking. Shows a toast when a badge unlocks. */
export const track = async (event, value = null) => {
  try {
    const res = await api.post("/challenges/track", { event, value });
    const lang = localStorage.getItem("triptips_lang") || "fr";
    (res.data.unlocked || []).forEach((b) => {
      const name = lang === "en" ? b.name_en : b.name;
      const label = lang === "en" ? "Badge unlocked" : "Badge débloqué";
      toast.success(`🏆 ${label} : ${b.emoji} ${name}`);
    });
  } catch {
    // silent — tracking must never break the UX
  }
};
