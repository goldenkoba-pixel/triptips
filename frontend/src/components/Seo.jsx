import { useEffect } from "react";

const DEFAULT_TITLE = "TripTips 🌴 — Bons plans voyage";

const setMeta = (key, content, attr = "name") => {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
};

/**
 * Lightweight per-page SEO: dynamic <title>, meta description,
 * keyword injection and Open Graph sync. Renders nothing.
 */
export const Seo = ({ title, description, keywords }) => {
  useEffect(() => {
    const fullTitle = title ? `${title} | TripTips 🌴` : DEFAULT_TITLE;
    document.title = fullTitle;
    setMeta("og:title", fullTitle, "property");
    if (description) {
      setMeta("description", description);
      setMeta("og:description", description, "property");
      setMeta("twitter:description", description);
    }
    if (keywords) setMeta("keywords", keywords);
  }, [title, description, keywords]);
  return null;
};
