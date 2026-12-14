import { eventTypes } from "./eventTypes";
import { formatDate, monthDays, weekday } from "../../utils/date";

// `compact` is the small version used in the year view.
export default function MonthGrid({ month, language, days, events, selected, today, onSelect, compact = false }) {
  const dates = monthDays(month);

  return (
    <div className="grid grid-cols-7 gap-1 text-center">
      {Array.from({ length: 7 }, (_, i) => (
        // 2023-01-01 was a Sunday.
        <span key={i} className="py-1 text-[10px] font-bold text-slate-500">
          {formatDate(`2023-01-0${i + 1}`, language, { weekday: compact ? "narrow" : "short" })}
        </span>
      ))}
      {Array.from({ length: weekday(dates[0]) }, (_, i) => <span key={`blank-${i}`} />)}
      {dates.map((date) => {
        const day = days?.[date];
        const list = events.filter((item) => item.date === date);
        const isSelected = date === selected;
        const short = day && (day.tithiNumber === 15 ? day.tithi[language] : `${day.paksha[language].slice(0, 2)} ${day.tithiNumber}`);

        return (
          <button
            key={date}
            type="button"
            data-date={date}
            onClick={() => onSelect(date)}
            aria-pressed={isSelected}
            aria-label={[formatDate(date, language), day?.tithi[language], ...list.map((item) => item.name[language])].filter(Boolean).join(", ")}
            className={`min-w-0 overflow-hidden rounded-lg border px-0.5 ${compact ? "py-1 text-xs" : "min-h-16 py-1.5 text-sm sm:min-h-20"} ${
              isSelected
                ? "border-orange-600 bg-orange-600 text-white"
                : date === today
                  ? "border-orange-400 bg-orange-100 text-navy"
                  : "border-transparent text-navy hover:bg-orange-50"
            }`}
          >
            <span className="block font-black">{Number(date.slice(8))}</span>
            {!compact && day && (
              <>
                <span className="block truncate text-[10px] xl:hidden">{short}</span>
                <span className="hidden truncate text-[10px] xl:block">{day.tithi[language]}</span>
              </>
            )}
            <span className="mt-0.5 flex h-1.5 justify-center gap-0.5">
              {list.slice(0, 3).map((item) => (
                <span
                  key={item.name.en}
                  className={`h-1.5 w-1.5 rounded-full ${eventTypes[item.type].dot} ${isSelected ? "ring-1 ring-white" : ""}`}
                />
              ))}
            </span>
          </button>
        );
      })}
    </div>
  );
}
