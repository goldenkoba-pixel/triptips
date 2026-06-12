import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { api } from "../lib/api";
import { track } from "../lib/track";
import { useTrip } from "../context/TripContext";
import { useLang } from "../context/LanguageContext";
import { Seo } from "../components/Seo";

const cityIcon = (emoji) =>
  L.divIcon({
    html: `<div class="map-pin">${emoji}</div>`,
    className: "",
    iconSize: [34, 34],
    iconAnchor: [17, 17],
    popupAnchor: [0, -16],
  });

const FitView = ({ cities, isCountry }) => {
  const map = useMap();
  useEffect(() => {
    if (isCountry && cities.length > 0) {
      map.fitBounds(L.latLngBounds(cities.map((c) => [c.lat, c.lng])), { padding: [40, 40], maxZoom: 7 });
    } else {
      map.setView([25, 10], 2);
    }
  }, [cities, isCountry, map]);
  return null;
};

export default function MapPage() {
  const navigate = useNavigate();
  const { country, setCountry, setCity } = useTrip();
  const { t } = useLang();
  const [allCities, setAllCities] = useState([]);
  const [countries, setCountries] = useState([]);
  const [filterSlug, setFilterSlug] = useState(country?.slug || "");

  useEffect(() => {
    api.get("/cities").then((res) => setAllCities(res.data.filter((c) => c.lat && c.lng))).catch(() => {});
    api.get("/countries").then((res) => setCountries(res.data)).catch(() => {});
    track("map_viewed");
  }, []);

  // World view: only the biggest world cities (avoids 110 overlapping pins).
  // Country view: all cities of the selected country.
  const visible = useMemo(
    () =>
      filterSlug
        ? allCities.filter((c) => c.country_slug === filterSlug)
        : allCities.filter((c) => c.world_top),
    [allCities, filterSlug]
  );

  const exploreCity = (cityDoc) => {
    const c = countries.find((x) => x.slug === cityDoc.country_slug);
    if (c) {
      setCountry(c);
      setCity(cityDoc.name);
      navigate("/explore");
    }
  };

  return (
    <div className="relative h-screen pb-16" data-testid="map-container">
      <Seo
        title="Carte interactive des plus grandes villes du monde"
        description="Explore la carte mondiale TripTips : Tokyo, Delhi, Shanghai, New York, Le Caire, Mexico, São Paulo… Zoome sur un pays pour découvrir ses villes et leurs bons plans."
        keywords="carte voyage interactive, plus grandes villes du monde, carte du monde voyage, mégalopoles"
      />
      {/* Country chips overlay */}
      <div className="absolute top-0 left-0 right-0 z-[1000] pt-4 px-4">
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1" data-testid="map-country-chips">
          <button
            data-testid="map-chip-world"
            onClick={() => setFilterSlug("")}
            className={`flex-shrink-0 rounded-full px-3.5 py-2 text-xs font-bold shadow-md transition-colors ${
              !filterSlug ? "bg-gradient-to-r from-rose-400 to-orange-400 text-white" : "bg-white text-[#16282E]/70"
            }`}
          >
            {t("world")}
          </button>
          {countries.map((c) => (
            <button
              key={c.slug}
              data-testid={`map-chip-${c.slug}`}
              onClick={() => setFilterSlug(c.slug)}
              className={`flex-shrink-0 rounded-full px-3.5 py-2 text-xs font-bold shadow-md transition-colors ${
                filterSlug === c.slug
                  ? "bg-gradient-to-r from-rose-400 to-orange-400 text-white"
                  : "bg-white text-[#16282E]/70"
              }`}
            >
              {c.flag} {c.name}
            </button>
          ))}
        </div>
      </div>

      <MapContainer
        center={[25, 10]}
        zoom={2}
        minZoom={2}
        maxBounds={[[-65, -180], [85, 180]]}
        maxBoundsViscosity={1.0}
        scrollWheelZoom
        className="h-full w-full"
        attributionControl={false}
        zoomControl={false}
      >
        <TileLayer url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png" />
        <FitView cities={visible} isCountry={!!filterSlug} />
        {visible.map((c) => (
          <Marker key={c.id} position={[c.lat, c.lng]} icon={cityIcon(c.emoji)}>
            <Popup>
              <div className="text-center min-w-[140px]">
                <p className="font-bold text-sm text-[#16282E]">
                  {c.country_flag} {c.name}
                </p>
                <p className="text-xs text-[#16282E]/60 mt-0.5">{c.tagline}</p>
                <p className="text-[11px] font-bold text-rose-500 mt-1">
                  {c.population_m} {t("inhabitants")}
                </p>
                <button
                  data-testid={`map-explore-${c.name}`}
                  onClick={() => exploreCity(c)}
                  className="mt-2 w-full rounded-full bg-gradient-to-r from-rose-400 to-orange-400 text-white text-xs font-bold py-2 px-3"
                >
                  {t("exploreCity")}
                </button>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
