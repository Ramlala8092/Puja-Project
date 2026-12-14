import { Link } from "react-router-dom";
import Card from "./Card";
import { dashboardText } from "../../data/dashboardText";
import { pujaData } from "../../data/pujaData";
import { weekdayPujas } from "../../data/religiousData";
import { weekday } from "../../utils/date";

export default function DailyPuja({ language, date }) {
  const t = dashboardText[language];
  const today = weekdayPujas[weekday(date)];
  const puja = pujaData.find((item) => item.id === today.pujaId);

  return (
    <Card title={t.todaysPuja}>
      <p className="text-2xl font-black text-orange-600">{today.deity[language]}</p>
      <p className="mt-2 text-sm text-slate-600">
        {puja ? puja.title[language] : t.noGuide}
      </p>
      <Link
        to={puja ? `/puja/${puja.id}` : "/#pujas"}
        className="mt-4 inline-block rounded-xl bg-orange-600 px-4 py-2.5 text-sm font-bold text-white shadow-lg shadow-orange-200 hover:bg-orange-700"
      >
        {puja ? t.viewVidhi : t.browse}
      </Link>
      <p className="mt-3 text-xs text-slate-500">{t.notMandatory}</p>
    </Card>
  );
}
