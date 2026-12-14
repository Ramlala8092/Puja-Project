import DailyPuja from "../components/dashboard/DailyPuja";
import EkadashiCard from "../components/dashboard/EkadashiCard";
import HinduCalendarWidget from "../components/dashboard/HinduCalendarWidget";
import RashifalWidget from "../components/dashboard/RashifalWidget";
import TodayPanchang from "../components/dashboard/TodayPanchang";
import UpcomingFestivals from "../components/dashboard/UpcomingFestivals";
import { dashboardText } from "../data/dashboardText";
import { useDays } from "../hooks/usePanchang";
import { panchangInfo } from "../services/panchangService";
import { formatDate, todayISO } from "../utils/date";

export default function Dashboard({ language, user }) {
  const t = dashboardText[language];
  const date = todayISO();
  const props = { language, date };
  const { data: days, loading } = useDays(date);

  return (
    <div className="space-y-5">
      <section className="rounded-3xl bg-gradient-to-br from-orange-600 via-orange-500 to-amber-500 p-6 text-white shadow-xl shadow-orange-200 sm:p-8">
        <h1 className="text-2xl font-black sm:text-3xl">
          {t.welcome}, {user?.name ?? t.devotee} 🙏
        </h1>
        <p className="mt-2 font-semibold">
          {formatDate(date, language, { weekday: "long", day: "numeric", month: "long", year: "numeric" })} · {panchangInfo.location[language]}
        </p>
        <p className="mt-4 inline-block rounded-2xl bg-navy/80 px-4 py-2 text-sm font-bold">
          {t.tithi}: {days?.[date]?.tithi[language] ?? (loading ? t.loading : t.noData)}
        </p>
      </section>

      <div className="grid items-start gap-5 md:grid-cols-3">
        <DailyPuja {...props} />
        <EkadashiCard {...props} />
        <UpcomingFestivals {...props} />
      </div>
      <TodayPanchang {...props} />
      <div className="grid items-start gap-5 xl:grid-cols-2">
        <HinduCalendarWidget {...props} />
        <RashifalWidget {...props} />
      </div>
    </div>
  );
}
