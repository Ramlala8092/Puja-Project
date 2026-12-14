import Card from "./Card";
import { dashboardText } from "../../data/dashboardText";
import { useDays } from "../../hooks/usePanchang";
import { panchangInfo } from "../../services/panchangService";

export default function TodayPanchang({ language, date }) {
  const t = dashboardText[language];
  const { data: days, loading, error } = useDays(date);
  const day = days?.[date];
  const times = day?.timings;

  return (
    <Card title={t.panchang} to="/dashboard/panchang" linkLabel={t.viewAll}>
      {!day ? (
        <p className="text-sm text-slate-600">{error ? t.loadError : loading ? t.loading : t.noData}</p>
      ) : (
        <>
          <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              ["tithiShort", day.tithi[language]],
              ["paksha", day.paksha[language]],
              ["month", day.purnimantaMonth[language]],
              ["nakshatra", day.nakshatra[language]],
              ["sunrise", times?.sunrise],
              ["sunset", times?.sunset],
              ["rahuKaal", times?.rahuKaal],
              ["abhijit", times?.abhijit],
            ].map(([key, value]) => (
              <div key={key} className="rounded-2xl bg-cream p-3">
                <dt className="text-[11px] font-bold uppercase tracking-wider text-orange-700">{t[key]}</dt>
                <dd className={`mt-1 text-sm ${value ? "font-bold text-navy" : "text-slate-400"}`}>{value ?? t.notAvailable}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-3 text-xs text-slate-500">
            {t.sample} {panchangInfo.location[language]}; {t.notLive}
          </p>
        </>
      )}
    </Card>
  );
}
