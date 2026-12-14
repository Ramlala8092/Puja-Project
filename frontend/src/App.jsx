import { useEffect, useState } from "react";
import { Navigate, Outlet, Route, Routes, useLocation, useNavigate, useParams } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import DashboardLayout from "./layouts/DashboardLayout";
import Home from "./views/Home";
import PujaDetail from "./views/PujaDetails";
import Dashboard from "./views/Dashboard";
import HinduCalendar from "./views/calendar/HinduCalendar";
import EkadashiCalendar from "./views/calendar/EkadashiCalendar";
import VratCalendar from "./views/calendar/VratCalendar";
import FestivalCalendar from "./views/calendar/FestivalCalendar";
import Panchang from "./views/calendar/Panchang";
import DailyRashifal from "./views/calendar/DailyRashifal";
import { pujaData } from "./data/pujaData";

const calendarPages = {
  calendar: HinduCalendar,
  ekadashi: EkadashiCalendar,
  vrat: VratCalendar,
  festivals: FestivalCalendar,
  panchang: Panchang,
  rashifal: DailyRashifal,
};

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}

function PujaRoute({ language, unlockedPujas, onUnlock }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const puja = pujaData.find((item) => item.id === id);

  if (!puja) return <Navigate to="/" replace />;

  return (
    <PujaDetail
      key={puja.id}
      puja={puja}
      language={language}
      isUnlocked={unlockedPujas.includes(puja.id)}
      onUnlock={() => onUnlock(puja.id)}
      onBack={() => navigate("/#pujas")}
    />
  );
}

export default function App() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [language, setLanguage] = useState("en");

  const [user, setUser] = useState(null);

  const [unlockedPujas, setUnlockedPujas] = useState([
    // Example:
    // "lakshmi-puja"
  ]);

  const [query, setQuery] = useState("");

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const search = (value) => {
    setQuery(value);
    if (value && pathname !== "/") navigate("/#pujas");
  };

  const login = () => {
    setUser({
      name: "Ramlala",
      email: "user@example.com",
      avatar: "R",
    });
  };

  const logout = () => {
    setUser(null);
  };

  const unlockPuja = (pujaId) => {
    setUnlockedPujas((previous) => {
      if (previous.includes(pujaId)) {
        return previous;
      }

      return [...previous, pujaId];
    });
  };

  const account = { language, setLanguage, user, onLogin: login, onLogout: logout };

  const mainLayout = (
    <div className="min-h-screen bg-[#fffaf0] text-slate-800">
      <Navbar
        {...account}
        onHome={() => {
          setQuery("");
          navigate("/");
          window.scrollTo(0, 0);
        }}
        query={query}
        onSearch={search}
      />
      <Outlet />
      <Footer language={language} />
    </div>
  );

  return (
    <>
      <ScrollManager />
      <Routes>
        <Route element={mainLayout}>
          <Route
            path="/"
            element={
              <Home
                language={language}
                onOpenPuja={(puja) => navigate(`/puja/${puja.id}`)}
                query={query}
              />
            }
          />
          <Route
            path="/puja/:id"
            element={<PujaRoute language={language} unlockedPujas={unlockedPujas} onUnlock={unlockPuja} />}
          />
        </Route>

        <Route path="/dashboard" element={<DashboardLayout {...account} onSearch={setQuery} />}>
          <Route index element={<Dashboard language={language} user={user} />} />
          {Object.entries(calendarPages).map(([path, Page]) => (
            <Route key={path} path={path} element={<Page key={path} language={language} />} />
          ))}
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}
