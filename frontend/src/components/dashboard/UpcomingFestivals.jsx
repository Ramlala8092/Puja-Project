import Card from "./Card";
import { dashboardText } from "../../data/dashboardText";
import { useEvents } from "../../hooks/usePanchang";
import { formatDate } from "../../utils/date";

export default function UpcomingFestivals({ language, date }) {
  const t = dashboardText[language];
  const { data: events = [], loading } = useEvents();
  const list = events.filter((item) => item.type === "festival" && item.date >= date);

  return (
    <Card title={t.upcoming} to="/dashboard/festivals" linkLabel={t.viewAll}>
      {list.length === 0 ? (
        <p className="text-sm text-slate-600">{loading ? t.loading : t.nothingUpcoming}</p>
      ) : (
        <ul className="space-y-3">
          {list.slice(0, 4).map((item) => (
            <li key={`${item.date}-${item.name.en}`} className="flex items-center gap-3">
              <span className="w-16 shrink-0 rounded-xl bg-navy py-2 text-center text-xs font-bold text-white">
                {formatDate(item.date, language, { day: "numeric", month: "short" })}
              </span>
              <span className="text-sm font-bold text-navy">{item.name[language]}</span>
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}
