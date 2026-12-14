import { Link } from "react-router-dom";

export default function Card({ title, to, linkLabel, children, className = "" }) {
  return (
    <section className={`min-w-0 rounded-3xl border border-orange-100 bg-white p-5 shadow-sm sm:p-6 ${className}`}>
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 className="text-lg font-black text-navy">{title}</h2>
        {to && (
          <Link to={to} className="shrink-0 text-xs font-bold text-orange-700 hover:underline">
            {linkLabel} →
          </Link>
        )}
      </div>
      {children}
    </section>
  );
}
