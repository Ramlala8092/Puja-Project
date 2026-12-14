import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { dashboardText } from "../../data/dashboardText";

export default function DashboardNavbar({ language, setLanguage, user, onLogin, onLogout, onSearch, onOpenMenu }) {
  const t = dashboardText[language];
  const navigate = useNavigate();
  const [value, setValue] = useState("");

  const submit = (event) => {
    event.preventDefault();
    onSearch(value);
    navigate("/#pujas");
  };

  return (
    <header className="sticky top-0 z-30 flex flex-wrap items-center gap-3 border-b border-orange-100 bg-cream/95 px-4 py-3 backdrop-blur sm:px-6">
      <button
        type="button"
        onClick={onOpenMenu}
        aria-label={t.openMenu}
        className="rounded-xl border border-orange-100 bg-white px-3 py-2 text-lg text-navy lg:hidden"
      >
        ☰
      </button>

      <form onSubmit={submit} role="search" className="order-last w-full md:order-none md:w-auto md:max-w-md md:flex-1">
        <input
          type="search"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          placeholder={t.search}
          aria-label={t.search}
          className="w-full rounded-2xl border border-orange-100 bg-white px-4 py-2.5 text-sm outline-none focus:border-orange-400 focus:ring-4 focus:ring-orange-100"
        />
      </form>

      <div className="ml-auto flex rounded-xl border border-orange-100 bg-white p-1">
        {[["en", "En"], ["hi", "हि"]].map(([code, label]) => (
          <button
            key={code}
            type="button"
            onClick={() => setLanguage(code)}
            className={`rounded-lg px-2.5 py-1.5 text-xs font-bold ${language === code ? "bg-orange-600 text-white" : "text-slate-500"}`}
          >
            {label}
          </button>
        ))}
      </div>

      <button
        type="button"
        onClick={user ? onLogout : onLogin}
        className="rounded-xl bg-navy px-4 py-2.5 text-sm font-bold text-white hover:bg-orange-600"
      >
        {user ? t.logout : t.login}
      </button>
    </header>
  );
}
