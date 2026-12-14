import { useSearchParams } from "react-router-dom";
import DayDetails from "../../components/calendar/DayDetails";
import { dashboardText } from "../../data/dashboardText";
import { addDays, isISODate, todayISO } from "../../utils/date";

const button = "rounded-xl border border-orange-100 bg-white px-3 py-2 text-sm font-bold text-navy hover:bg-orange-50";

export default function Panchang({ language }) {
  const t = dashboardText[language];
  const [params, setParams] = useSearchParams();
  const date = isISODate(params.get("date")) ? params.get("date") : todayISO();
  const select = (next) => setParams({ date: next }, { replace: true });

  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <h1 className="text-2xl font-black text-navy">{t.panchang}</h1>
      <div className="flex flex-wrap items-center gap-2">
        <button type="button" onClick={() => select(addDays(date, -1))} aria-label={t.prevDay} className={button}>‹</button>
        <input
          type="date"
          value={date}
          onChange={(event) => event.target.value && select(event.target.value)}
          aria-label={t.chooseDate}
          className={button}
        />
        <button type="button" onClick={() => select(addDays(date, 1))} aria-label={t.nextDay} className={button}>›</button>
        <button type="button" onClick={() => select(todayISO())} className={button}>{t.today}</button>
      </div>
      <DayDetails date={date} language={language} />
    </div>
  );
}
