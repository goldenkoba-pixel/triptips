import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "app.triptips.mobile",
  appName: "TripTips",
  webDir: "dist",
  server: {
    // Pour pointer l'APK vers ton site déployé (mode "wrapper") :
    url: "https://triptips.lovable.app",
    cleartext: false,
  },
  android: {
    backgroundColor: "#ff7a5c",
  },
  ios: {
    backgroundColor: "#ff7a5c",
  },
};

export default config;
