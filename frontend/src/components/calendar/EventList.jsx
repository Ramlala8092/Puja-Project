import { eventTypes } from "./eventTypes";
import { dashboardText } from "../../data/dashboardText";
import { formatDate } from "../../utils/date";

export default function EventList({ events, language, onSelect }) {
  const t = dashboardText[language];

  return (
    <ul className="divide-y divide-orange-100">
      {events.map((item) => (
        <li key={`${item.date}-${item.name.en}`}>
          <button
            type="button"
            onClick={() => onSelect(item.date)}
            className="flex w-full flex-wrap items-center gap-2 py-3 text-left hover:bg-orange-50"
          >
            <span className="w-24 shrink-0 text-xs font-bold text-slate-600">{formatDate(item.date, language)}</span>
            <span className="min-w-0 flex-1 text-sm font-bold text-navy">{item.name[language]}</span>
            <span className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${eventTypes[item.type].badge}`}>
              {t[eventTypes[item.type].label]}
            </span>
          </button>
        </li>
      ))}
    </ul>
  );
}
