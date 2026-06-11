import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { AppShell } from "@/components/AppShell";
import { CITIES, COUNTRIES, TIPS } from "@/lib/thai-data";
import { useSelectedCountry } from "@/lib/storage";
import { Chip, Scroller } from "./explore";

export const Route = createFileRoute("/map")({
  head: () => ({
    meta: [
      { title: "Carte — TripTips" },
      { name: "description", content: "Carte interactive par pays avec les villes et bons plans." },
    ],
  }),
  component: MapPage,
});

declare global {
  interface Window {
    google?: any;
    __thaiTipsInitMap?: () => void;
  }
}

const BROWSER_KEY = import.meta.env.VITE_LOVABLE_CONNECTOR_GOOGLE_MAPS_BROWSER_KEY as string | undefined;
const TRACKING_ID = import.meta.env.VITE_LOVABLE_CONNECTOR_GOOGLE_MAPS_TRACKING_ID as string | undefined;

function loadGoogleMaps(): Promise<void> {
  if (typeof window === "undefined") return Promise.reject(new Error("no window"));
  if (window.google?.maps) return Promise.resolve();
  if (!BROWSER_KEY) return Promise.reject(new Error("Missing Google Maps key"));

  return new Promise((resolve, reject) => {
    const existing = document.getElementById("google-maps-script") as HTMLScriptElement | null;
    if (existing) {
      existing.addEventListener("load", () => resolve());
      existing.addEventListener("error", () => reject(new Error("Maps load failed")));
      return;
    }
    window.__thaiTipsInitMap = () => resolve();
    const s = document.createElement("script");
    s.id = "google-maps-script";
    s.async = true;
    s.defer = true;
    const params = new URLSearchParams({
      key: BROWSER_KEY,
      loading: "async",
      callback: "__thaiTipsInitMap",
    });
    if (TRACKING_ID) params.set("channel", TRACKING_ID);
    s.src = `https://maps.googleapis.com/maps/api/js?${params.toString()}`;
    s.onerror = () => reject(new Error("Maps load failed"));
    document.head.appendChild(s);
  });
}

function MapPage() {
  const [country, setCountry] = useSelectedCountry();
  const currentCountry = COUNTRIES.find((c) => c.slug === country) ?? COUNTRIES[0];
  const cities = CITIES.filter((c) => c.country === country);

  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<any>(null);
  const markersRef = useRef<any[]>([]);
  const [selected, setSelected] = useState<string>(cities[0]?.slug ?? "");
  const [error, setError] = useState<string | null>(null);

  // Reset selected city when country changes
  useEffect(() => {
    if (cities[0]) setSelected(cities[0].slug);
  }, [country]);

  useEffect(() => {
    let cancelled = false;

    loadGoogleMaps()
      .then(() => {
        if (cancelled || !mapRef.current || !window.google) return;
        const { google } = window;

        // Clear previous markers
        markersRef.current.forEach((m) => m.setMap(null));
        markersRef.current = [];

        if (!mapInstanceRef.current) {
          mapInstanceRef.current = new google.maps.Map(mapRef.current, {
            center: { lat: currentCountry.lat, lng: currentCountry.lng },
            zoom: currentCountry.zoom,
            disableDefaultUI: true,
            zoomControl: true,
            gestureHandling: "greedy",
            styles: [
              { elementType: "geometry", stylers: [{ color: "#f5efe4" }] },
              { elementType: "labels.text.fill", stylers: [{ color: "#5b4636" }] },
              { elementType: "labels.text.stroke", stylers: [{ color: "#fdfaf3" }] },
              { featureType: "water", elementType: "geometry", stylers: [{ color: "#a6d8e0" }] },
              { featureType: "landscape.natural", elementType: "geometry", stylers: [{ color: "#e9e0c8" }] },
              { featureType: "poi.park", elementType: "geometry", stylers: [{ color: "#cfe3c6" }] },
              { featureType: "road", elementType: "geometry", stylers: [{ color: "#ffffff" }] },
              { featureType: "road.highway", elementType: "geometry", stylers: [{ color: "#f6c89f" }] },
              { featureType: "administrative", elementType: "geometry.stroke", stylers: [{ color: "#d6c5a7" }] },
              { featureType: "transit", stylers: [{ visibility: "off" }] },
            ],
          });
        } else {
          mapInstanceRef.current.setCenter({ lat: currentCountry.lat, lng: currentCountry.lng });
          mapInstanceRef.current.setZoom(currentCountry.zoom);
        }

        cities.forEach((city) => {
          const marker = new google.maps.Marker({
            position: { lat: city.lat, lng: city.lng },
            map: mapInstanceRef.current,
            title: city.name,
            label: { text: city.emoji, fontSize: "20px" },
            icon: {
              path: google.maps.SymbolPath.CIRCLE,
              scale: 18,
              fillColor: "#ff7a5c",
              fillOpacity: 0.95,
              strokeColor: "#ffffff",
              strokeWeight: 3,
            },
          });

          const count = TIPS.filter((t) => t.city === city.slug).length;
          const info = new google.maps.InfoWindow({
            content: `
              <div style="font-family:'Plus Jakarta Sans',sans-serif;min-width:160px;padding:2px 4px">
                <div style="font-weight:800;font-size:14px;color:#2c2418">${city.emoji} ${city.name}</div>
                <div style="font-size:11px;color:#7a6a52;margin-top:2px">${city.tagline}</div>
                <div style="font-size:11px;color:#ff7a5c;font-weight:700;margin-top:6px">${count} bons plans →</div>
              </div>`,
          });

          marker.addListener("click", () => {
            setSelected(city.slug);
            info.open({ map: mapInstanceRef.current, anchor: marker });
            mapInstanceRef.current.panTo({ lat: city.lat, lng: city.lng });
          });

          markersRef.current.push(marker);
        });
      })
      .catch((e) => {
        if (!cancelled) setError(e?.message ?? "Erreur");
      });

    return () => {
      cancelled = true;
    };
  }, [country]);

  const selectedCity = cities.find((c) => c.slug === selected) ?? cities[0];
  const tipCount = selectedCity ? TIPS.filter((t) => t.city === selectedCity.slug).length : 0;

  return (
    <AppShell>
      <header
        className="relative overflow-hidden rounded-b-[2rem] px-5 pb-5 pt-10 text-white"
        style={{ background: "linear-gradient(135deg, var(--color-lagoon), var(--color-teal))" }}
      >
        <Link to="/" className="relative inline-flex items-center gap-1 rounded-full bg-white/20 px-3 py-1.5 text-xs font-semibold backdrop-blur">
          <ArrowLeft className="h-3.5 w-3.5" /> Accueil
        </Link>
        <div className="relative mt-3 flex items-center gap-3">
          <div className="grid h-12 w-12 place-items-center rounded-2xl bg-white/20 text-2xl">🗺️</div>
          <div>
            <h1 className="text-2xl font-black leading-tight">Carte {currentCountry.name}</h1>
            <p className="text-xs opacity-90">{currentCountry.flag} Touche une ville pour ses bons plans</p>
          </div>
        </div>
      </header>

      <div className="px-5 pt-4">
        <Scroller>
          {COUNTRIES.map((c) => (
            <Chip key={c.slug} label={`${c.flag} ${c.name}`} active={country === c.slug} onClick={() => setCountry(c.slug)} />
          ))}
        </Scroller>
      </div>

      <div className="px-5 pt-3">
        <div ref={mapRef} className="overflow-hidden rounded-3xl border border-border bg-secondary shadow-sm" style={{ height: 380 }}>
          {error && (
            <div className="grid h-full place-items-center p-6 text-center">
              <div>
                <p className="text-sm font-semibold">Carte indisponible</p>
                <p className="mt-1 text-xs text-muted-foreground">{error}</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {cities.length > 0 && (
        <div className="px-5 pt-3">
          <div className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {cities.map((c) => {
              const active = c.slug === selected;
              return (
                <button
                  key={c.slug}
                  onClick={() => setSelected(c.slug)}
                  className="shrink-0 rounded-full border-2 px-3 py-1.5 text-xs font-bold transition-all"
                  style={{
                    borderColor: active ? "var(--color-coral)" : "var(--color-border)",
                    background: active ? "var(--color-coral)" : "var(--color-card)",
                    color: active ? "var(--color-coral-foreground)" : "var(--color-foreground)",
                  }}
                >
                  {c.emoji} {c.name}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {selectedCity && (
        <section className="px-5 pt-4">
          <Link
            to="/city/$slug"
            params={{ slug: selectedCity.slug }}
            className={`flex items-center gap-3 rounded-3xl border border-border bg-gradient-to-br ${selectedCity.gradient} p-4 text-white shadow-sm transition-transform active:scale-[0.98]`}
          >
            <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-white/20 text-3xl">{selectedCity.emoji}</div>
            <div className="min-w-0 flex-1">
              <h3 className="truncate text-base font-black">{selectedCity.name}</h3>
              <p className="truncate text-xs opacity-90">{selectedCity.vibe}</p>
              <p className="mt-0.5 text-[11px] font-bold opacity-95">
                {tipCount} bon{tipCount > 1 ? "s" : ""} plan{tipCount > 1 ? "s" : ""} · {selectedCity.budgetPerDay.mid}/j
              </p>
            </div>
            <ChevronRight className="h-5 w-5" />
          </Link>
        </section>
      )}
    </AppShell>
  );
}
