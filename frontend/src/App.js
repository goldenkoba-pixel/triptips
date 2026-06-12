import "@/App.css";
import { BrowserRouter, Routes, Route, Navigate, Outlet, useLocation } from "react-router-dom";
import { Toaster } from "sonner";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { TripProvider } from "./context/TripContext";
import { LanguageProvider } from "./context/LanguageContext";
import { BottomNav } from "./components/BottomNav";
import AuthCallback from "./pages/AuthCallback";
import Login from "./pages/Login";
import Home from "./pages/Home";
import Explore from "./pages/Explore";
import Phrases from "./pages/Phrases";
import ChatAI from "./pages/ChatAI";
import Profile from "./pages/Profile";
import MapPage from "./pages/MapPage";
import Challenges from "./pages/Challenges";

const Splash = () => (
  <div className="min-h-screen max-w-md mx-auto bg-gradient-to-br from-rose-400 to-orange-400 flex flex-col items-center justify-center gap-3">
    <span className="text-5xl animate-bounce">🌴</span>
    <p className="text-white font-display text-2xl font-semibold">TripTips</p>
  </div>
);

const ProtectedLayout = () => {
  const { user, loading } = useAuth();
  if (loading) return <Splash />;
  if (!user) return <Navigate to="/login" replace />;
  return (
    <div className="max-w-md mx-auto min-h-screen bg-[#FBF5E9] shadow-2xl relative">
      <Outlet />
      <BottomNav />
    </div>
  );
};

const PublicLogin = () => {
  const { user, loading } = useAuth();
  if (loading) return <Splash />;
  if (user) return <Navigate to="/" replace />;
  return <Login />;
};

function AppRouter() {
  const location = useLocation();
  // Process OAuth session_id synchronously during render (before any auth check)
  if (location.hash?.includes("session_id=")) {
    return <AuthCallback />;
  }
  return (
    <Routes>
      <Route path="/login" element={<PublicLogin />} />
      <Route element={<ProtectedLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/phrases" element={<Phrases />} />
        <Route path="/chat" element={<ChatAI />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/map" element={<MapPage />} />
        <Route path="/challenges" element={<Challenges />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <LanguageProvider>
          <TripProvider>
            <AppRouter />
            <Toaster position="top-center" richColors />
          </TripProvider>
        </LanguageProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
