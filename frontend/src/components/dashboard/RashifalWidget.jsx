import { useState } from "react";
import Card from "./Card";
import { dashboardText } from "../../data/dashboardText";
import { rashifal } from "../../data/rashifalData";

export default function RashifalWidget({ language }) {
  const t = dashboardText[language];
  const [selected, setSelected] = useState(rashifal[0].id);
  const sign = rashifal.find((item) => item.id === selected);

  return (
    <Card title={t.rashifal} to="/dashboard/rashifal" linkLabel={t.viewAll}>
      <p className="mb-2 text-xs font-bold text-slate-500">{t.chooseSign}</p>
      <div className="grid grid-cols-6 gap-2">
        {rashifal.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setSelected(item.id)}
            aria-pressed={item.id === selected}
            aria-label={item.name[language]}
            title={item.name[language]}
            className={`rounded-xl border py-2 ${
              item.id === selected
                ? "border-orange-600 bg-orange-600 text-white"
                : "border-orange-100 bg-cream text-navy hover:border-orange-400"
            }`}
          >
            <span className="block text-xl">{item.symbol}</span>
          </button>
        ))}
      </div>
      <div className="mt-4 rounded-2xl bg-cream p-4">
        <h3 className="font-black text-navy">{sign.name[language]}</h3>
        <p className="mt-1 text-sm leading-6 text-slate-700">{sign.text[language]}</p>
        <p className="mt-2 text-xs font-bold text-orange-700">
          {t.luckyNumber}: {sign.number} · {t.luckyColour}: {sign.colour[language]}
        </p>
      </div>
      <p className="mt-3 text-xs text-slate-500">{t.illustrative}</p>
    </Card>
  );
}
