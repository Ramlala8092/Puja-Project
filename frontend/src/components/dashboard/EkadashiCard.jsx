import Card from "./Card";
import { dashboardText } from "../../data/dashboardText";
import { useEvents } from "../../hooks/usePanchang";
import { daysBetween, formatDate } from "../../utils/date";

export default function EkadashiCard({ language, date }) {
  const t = dashboardText[language];
  const { data: events = [], loading } = useEvents();
  const list = events.filter((item) => item.type === "ekadashi" && item.date >= date);
  const [next] = list;
  const days = next ? daysBetween(date, next.date) : 0;

  return (
    <Card title={t.nextEkadashi} to="/dashboard/ekadashi" linkLabel={t.viewAll}>
      {!next ? (
        <p className="text-sm text-slate-600">{loading ? t.loading : t.nothingUpcoming}</p>
      ) : (
        <>
          <p className="text-2xl font-black text-orange-600">{next.name[language]}</p>
          <p className="mt-2 text-sm font-semibold text-navy">
            {formatDate(next.date, language, { weekday: "long", day: "numeric", month: "long" })}
          </p>
          <p className="mt-3 inline-block rounded-full bg-orange-50 px-3 py-1 text-xs font-black text-orange-700">
            {days === 0 ? t.today : days === 1 ? t.tomorrow : `${days} ${t.daysLeft}`}
          </p>
        </>
      )}
    </Card>
  );
}
