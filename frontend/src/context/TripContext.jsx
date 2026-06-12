import { createContext, useContext, useState, useEffect } from "react";

const TripContext = createContext(null);
const STORAGE_KEY = "triptips_selection";

export const TripProvider = ({ children }) => {
  const [selection, setSelection] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(selection));
  }, [selection]);

  const setCountry = (country) =>
    setSelection((s) => ({ ...s, country, city: null }));
  const setCity = (city) => setSelection((s) => ({ ...s, city }));
  const setProfile = (profile) => setSelection((s) => ({ ...s, profile }));

  return (
    <TripContext.Provider value={{ ...selection, setCountry, setCity, setProfile }}>
      {children}
    </TripContext.Provider>
  );
};

export const useTrip = () => useContext(TripContext);
