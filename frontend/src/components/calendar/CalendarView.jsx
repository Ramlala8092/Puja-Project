import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import DayDetails from "./DayDetails";
import EventList from "./EventList";
import MonthGrid from "./MonthGrid";
import { eventTypes } from "./eventTypes";
import { dashboardText } from "../../data/dashboardText";
import { useDays, useEvents } from "../../hooks/usePanchang";
import { addMonths, formatDate, isISODate, todayISO } from "../../utils/date";

const button = "rounded-xl border border-orange-100 bg-white px-3 py-2 text-sm font-bold text-navy hover:bg-orange-50";

// Shared by the Hindu, Ekadashi, Vrat and Festival calendars; `types` picks the events.
export default function CalendarView({ language, title, types }) {
  const t = dashboardText[language];
  const today = todayISO();
  const [params, setParams] = useSearchParams();
  const [filter, setFilter] = useState("all");

  const selected = isISODate(params.get("date")) ? params.get("date") : today;
  const view = params.get("view") === "year" ? "year" : "month";
  const month = selected.slice(0, 7);
  const year = selected.slice(0, 4);
  const isYear = view === "year";

  const { data: days, error } = useDays(isYear ? `${year}-01-01` : `${month}-01`, isYear ? `${year}-12-31` : `${month}-31`);
  const { data: allEvents = [], loading } = useEvents();

  const events = allEvents.filter((item) => types.includes(item.type) && (filter === "all" || item.type === filter));
  const listed = events.filter((item) => item.date.startsWith(isYear ? year : month));

  const update = (date, nextView = view) => setParams({ date, view: nextView }, { replace: true });
  const move = (step) => {
    const next = addMonths(month, isYear ? step * 12 : step);
    update(next === today.slice(0, 7) ? today : `${next}-01`);
  };

  const grid = { language, days, events, selected, today, onSelect: (date) => update(date) };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-black text-navy">{title}</h1>
        <div className="flex rounded-xl border border-orange-100 bg-white p-1">
          {["month", "year"].map((name) => (
            <button
              key={name}
              type="button"
              onClick={() => update(selected, name)}
              aria-pressed={view === name}
              className={`rounded-lg px-3 py-1.5 text-sm font-bold ${view === name ? "bg-orange-600 text-white" : "text-slate-600"}`}
            >
              {t[`${name}View`]}
            </button>
          ))}
        </div>
      </div>

      {types.length > 1 && (
        <div className="flex flex-wrap gap-2">
          {["all", ...types].map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => setFilter(type)}
              aria-pressed={filter === type}
              className={`flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-bold ${
                filter === type ? "border-navy bg-navy text-white" : "border-orange-100 bg-white text-navy"
              }`}
            >
              {type !== "all" && <span className={`h-2 w-2 rounded-full ${eventTypes[type].dot}`} />}
              {type === "all" ? t.all : t[eventTypes[type].label]}
            </button>
          ))}
        </div>
      )}

      {error && <p role="alert" className="text-sm text-rose-700">{t.loadError}</p>}

      <div className="grid items-start gap-4 xl:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
          <section className="min-w-0 rounded-3xl border border-orange-100 bg-white p-3 shadow-sm sm:p-5">
            <div className="mb-3 flex items-center justify-between gap-2">
              <button type="button" onClick={() => move(-1)} aria-label={isYear ? t.prevYear : t.prevMonth} className={button}>‹</button>
              <span className="text-center font-black text-navy">
                {isYear ? year : formatDate(`${month}-01`, language, { month: "long", year: "numeric" })}
              </span>
              <div className="flex gap-2">
                <button type="button" onClick={() => update(today)} className={button}>{t.today}</button>
                <button type="button" onClick={() => move(1)} aria-label={isYear ? t.nextYear : t.nextMonth} className={button}>›</button>
              </div>
            </div>

            {isYear ? (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-2">
                {Array.from({ length: 12 }, (_, i) => `${year}-${String(i + 1).padStart(2, "0")}`).map((item) => (
                  <div key={item} className="rounded-2xl bg-cream p-2">
                    <button type="button" data-month={item} onClick={() => update(`${item}-01`, "month")} className="w-full py-1 font-black text-orange-700 hover:underline">
                      {formatDate(`${item}-01`, language, { month: "long" })}
                    </button>
                    <MonthGrid month={item} {...grid} compact />
                  </div>
                ))}
              </div>
            ) : (
              <MonthGrid month={month} {...grid} />
            )}
            <p className="mt-3 text-xs text-slate-500">{t.covers}</p>
          </section>

          {/* Under the grid on phones, beside it on wide screens. */}
          <div className="min-w-0 xl:col-start-2 xl:row-span-2 xl:row-start-1">
            <DayDetails date={selected} language={language} />
          </div>

          <section className="min-w-0 rounded-3xl border border-orange-100 bg-white p-5 shadow-sm xl:col-start-1">
            <h2 className="mb-2 font-black text-navy">{isYear ? t.inThisYear : t.inThisMonth}</h2>
            {loading ? (
              <p className="text-sm text-slate-600">{t.loading}</p>
            ) : listed.length === 0 ? (
              <p className="text-sm text-slate-600">{t.nothingUpcoming}</p>
            ) : (
              <EventList events={listed} language={language} onSelect={(date) => update(date)} />
            )}
          </section>
      </div>
    </div>
  );
}
