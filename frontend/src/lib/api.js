import axios from "axios";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
export const API = `${BACKEND_URL}/api`;

export const api = axios.create({
  baseURL: API,
  withCredentials: true,
});

export const PROFILES = [
  { id: "budget", emoji: "💸", name: "Petit budget", desc: "Maximum d'expériences, minimum de dépense" },
  { id: "foodie", emoji: "🍜", name: "Foodie", desc: "Manger comme un local" },
  { id: "chill", emoji: "🧘", name: "Chill", desc: "Massage, cafés, plages calmes" },
  { id: "aventure", emoji: "🏝️", name: "Aventure", desc: "Activités, îles, sensations" },
  { id: "couple", emoji: "💞", name: "En couple", desc: "Romance, cafés, spots sunset" },
];
