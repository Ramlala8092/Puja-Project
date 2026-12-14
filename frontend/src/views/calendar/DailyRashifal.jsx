import { dashboardText } from "../../data/dashboardText";
import { rashifal } from "../../data/rashifalData";
import { formatDate, todayISO } from "../../utils/date";

export default function DailyRashifal({ language }) {
  const t = dashboardText[language];

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-black text-navy">{t.dailyRashifal}</h1>
        <p className="text-sm font-semibold text-slate-600">
          {formatDate(todayISO(), language, { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
        </p>
      </div>
      <p className="rounded-2xl border border-amber-200 bg-amber-50 p-3 text-sm font-bold text-amber-900">{t.illustrative}</p>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {rashifal.map((sign) => (
          <article key={sign.id} className="rounded-3xl border border-orange-100 bg-white p-5 shadow-sm">
            <div className="flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-navy text-2xl text-orange-300">{sign.symbol}</span>
              <h2 className="font-black text-navy">{sign.name[language]}</h2>
            </div>
            <p className="mt-3 text-sm leading-6 text-slate-700">{sign.text[language]}</p>
            <p className="mt-3 text-xs font-bold text-orange-700">
              {t.luckyNumber}: {sign.number} · {t.luckyColour}: {sign.colour[language]}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}
