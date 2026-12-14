import { useState } from "react";
import Card from "./Card";
import MonthGrid from "../calendar/MonthGrid";
import { dashboardText } from "../../data/dashboardText";
import { useDays, useEvents } from "../../hooks/usePanchang";
import { addMonths, formatDate } from "../../utils/date";

export default function HinduCalendarWidget({ language, date }) {
  const t = dashboardText[language];
  const [selected, setSelected] = useState(date);
  const month = selected.slice(0, 7);
  const { data: days } = useDays(`${month}-01`, `${month}-31`);
  const { data: events = [] } = useEvents();
  const selectedEvents = events.filter((item) => item.date === selected);
  const day = days?.[selected];

  const move = (step) => {
    const next = addMonths(month, step);
    setSelected(next === date.slice(0, 7) ? date : `${next}-01`);
  };

  const buttonClass = "rounded-lg border border-orange-100 px-3 py-1 font-bold text-navy hover:bg-orange-50";

  return (
    <Card title={t.calendar} to={`/dashboard/calendar?date=${selected}`} linkLabel={t.viewAll}>
      <div className="mb-3 flex items-center justify-between gap-2">
        <button type="button" onClick={() => move(-1)} aria-label={t.prevMonth} className={buttonClass}>‹</button>
        <span className="font-black text-navy">{formatDate(`${month}-01`, language, { month: "long", year: "numeric" })}</span>
        <div className="flex gap-2">
          <button type="button" onClick={() => setSelected(date)} className={`${buttonClass} text-xs`}>{t.today}</button>
          <button type="button" onClick={() => move(1)} aria-label={t.nextMonth} className={buttonClass}>›</button>
        </div>
      </div>

      <MonthGrid month={month} language={language} days={days} events={events} selected={selected} today={date} onSelect={setSelected} compact />

      <div className="mt-4 rounded-2xl bg-cream p-4 text-sm" aria-live="polite">
        <h3 className="font-black text-navy">{formatDate(selected, language)}</h3>
        {day && <p className="mt-1 text-slate-700">{day.paksha[language]} {day.tithi[language]} · {day.nakshatra[language]}</p>}
        {selectedEvents.map((item) => (
          <p key={item.name.en} className="mt-1 font-bold text-orange-700">{item.name[language]}</p>
        ))}
        {selectedEvents.length === 0 && <p className="mt-1 text-slate-600">{day ? t.noEvents : t.noData}</p>}
      </div>
      <p className="mt-3 text-xs text-slate-500">{t.covers}</p>
    </Card>
  );
}
