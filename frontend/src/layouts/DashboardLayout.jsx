import { useEffect, useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../components/dashboard/Sidebar";
import DashboardNavbar from "../components/dashboard/DashboardNavbar";
import { dashboardText } from "../data/dashboardText";

export default function DashboardLayout({ language, ...navbarProps }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const close = () => setMenuOpen(false);

  useEffect(() => {
    const onKey = (event) => event.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="min-h-screen bg-cream text-slate-800">
      <aside className="fixed inset-y-0 left-0 hidden w-64 lg:block">
        <Sidebar language={language} />
      </aside>

      {menuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            aria-label={dashboardText[language].closeMenu}
            onClick={close}
            className="absolute inset-0 bg-black/50"
          />
          <aside className="relative h-full w-64">
            <Sidebar language={language} onNavigate={close} />
          </aside>
        </div>
      )}

      <div className="lg:pl-64">
        <DashboardNavbar language={language} {...navbarProps} onOpenMenu={() => setMenuOpen(true)} />
        <main className="mx-auto max-w-6xl p-4 sm:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
