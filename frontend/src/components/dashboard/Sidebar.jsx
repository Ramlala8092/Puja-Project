import { Link, NavLink } from "react-router-dom";
import { dashboardText } from "../../data/dashboardText";

const links = [
  ["/dashboard", "dashboard", "🏠"],
  ["/dashboard/panchang", "panchang", "📜"],
  ["/dashboard/calendar", "calendar", "📅"],
  ["/dashboard/ekadashi", "ekadashi", "🌙"],
  ["/dashboard/vrat", "vrat", "🙏"],
  ["/dashboard/festivals", "festivals", "🎉"],
  ["/dashboard/rashifal", "rashifal", "✨"],
];

const itemClass = "flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-bold";

export default function Sidebar({ language, onNavigate }) {
  const t = dashboardText[language];

  return (
    <div className="flex h-full flex-col overflow-y-auto bg-navy p-4 text-white">
      <Link to="/" onClick={onNavigate} className="mb-6 flex items-center gap-3 px-2">
        <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-orange-600 text-xl">🪔</span>
        <span className="text-xl font-black">Puja<span className="text-orange-400">Guide</span></span>
      </Link>
      <nav className="space-y-1">
        {links.map(([to, key, icon]) => (
          <NavLink
            key={to}
            to={to}
            end
            onClick={onNavigate}
            className={({ isActive }) =>
              `${itemClass} ${isActive ? "bg-orange-600 text-white" : "text-slate-300 hover:bg-white/10"}`
            }
          >
            <span aria-hidden="true">{icon}</span>
            {t[key]}
          </NavLink>
        ))}
      </nav>
      <div className="mt-4 space-y-1 border-t border-white/10 pt-4">
        <Link to="/#pujas" onClick={onNavigate} className={`${itemClass} text-slate-300 hover:bg-white/10`}>
          <span aria-hidden="true">🪷</span>{t.allPujas}
        </Link>
        <Link to="/" onClick={onNavigate} className={`${itemClass} text-slate-300 hover:bg-white/10`}>
          <span aria-hidden="true">↩</span>{t.home}
        </Link>
      </div>
    </div>
  );
}
