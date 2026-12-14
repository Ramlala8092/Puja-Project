import { Link } from "react-router-dom";
import { eventTypes } from "./eventTypes";
import { dashboardText } from "../../data/dashboardText";
import { pujaData } from "../../data/pujaData";
import { weekdayPujas } from "../../data/religiousData";
import { useDays, useEvents } from "../../hooks/usePanchang";
import { panchangInfo } from "../../services/panchangService";
import { formatDate, weekday } from "../../utils/date";

// Everything known about one date. Missing values are shown as unavailable, never guessed.
export default function DayDetails({ date, language }) {
  const t = dashboardText[language];
  const { data: days, loading, error } = useDays(date);
  const { data: events = [] } = useEvents();

  const day = days?.[date];
  const times = day?.timings;
  const dayEvents = events.filter((item) => item.date === date);
  const deity = weekdayPujas[weekday(date)];
  const puja = pujaData.find((item) => item.id === deity.pujaId);

  const fields = [
    ["tithiShort", times?.tithiEnds?.[language] ?? day?.tithi[language]],
    ["paksha", day?.paksha[language]],
    ["month", day?.purnimantaMonth[language]],
    ["amantaMonth", day?.amantaMonth[language]],
    ["nakshatra", times?.nakshatraEnds?.[language] ?? day?.nakshatra[language]],
    ["yoga", times?.yoga[language]],
    ["karana", times?.karana[language]],
    ["sunrise", times?.sunrise],
    ["sunset", times?.sunset],
    ["moonrise", times?.moonrise],
    ["moonset", times?.moonset],
    ["rahuKaal", times?.rahuKaal],
    ["abhijit", times?.abhijit],
    ["brahma", times?.brahma],
  ];

  return (
    <section aria-live="polite" data-testid="day-details" className="rounded-3xl border border-orange-100 bg-white p-5 shadow-sm sm:p-6">
      <h2 className="text-lg font-black text-navy">
        {formatDate(date, language, { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
      </h2>

      <h3 className="mt-4 text-xs font-black uppercase tracking-wider text-orange-700">{t.observances}</h3>
      {dayEvents.length === 0 ? (
        <p className="mt-2 text-sm text-slate-600">{day ? t.noEvents : t.noData}</p>
      ) : (
        <ul className="mt-2 flex flex-wrap gap-2">
          {dayEvents.map((item) => (
            <li key={item.name.en} className={`rounded-full px-3 py-1 text-sm font-bold ${eventTypes[item.type].badge}`}>
              {item.name[language]}
            </li>
          ))}
        </ul>
      )}

      {error && <p role="alert" className="mt-4 text-sm text-rose-700">{t.loadError}</p>}
      {loading ? (
        <p className="mt-4 text-sm text-slate-600">{t.loading}</p>
      ) : (
        <dl className="mt-4 grid grid-cols-2 gap-2">
          {fields.map(([key, value]) => (
            <div key={key} className="rounded-2xl bg-cream p-3">
              <dt className="text-[11px] font-bold uppercase tracking-wider text-orange-700">{t[key]}</dt>
              <dd className={`mt-1 text-sm ${value ? "font-bold text-navy" : "text-slate-400"}`}>{value ?? t.notAvailable}</dd>
            </div>
          ))}
        </dl>
      )}

      <div className="mt-4 rounded-2xl border border-orange-100 p-3 text-sm">
        <p className="text-[11px] font-bold uppercase tracking-wider text-orange-700">{t.weekdayPuja}</p>
        <p className="mt-1 font-bold text-navy">{deity.deity[language]}</p>
        {puja && (
          <Link to={`/puja/${puja.id}`} className="mt-1 inline-block font-bold text-orange-700 hover:underline">
            {t.viewGuide}: {puja.title[language]} →
          </Link>
        )}
      </div>

      <p className="mt-3 text-xs text-slate-500">
        {t.atSunrise} {t.sample} {panchangInfo.location[language]}; {t.notLive}
      </p>
    </section>
  );
}
