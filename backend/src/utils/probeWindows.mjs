import * as Astro from "../services/panchang/astro.js";
import { sunTimes } from "../services/panchang/astro.js";

const city = { lat: 25.3176, lon: 82.9739, tz: "Asia/Kolkata" };

function show(dateKey) {
  const { sunrise, sunset } = sunTimes(city, dateKey);
  const dayLen = (sunset - sunrise) / 60000;
  const moments = {
    sunrise,
    midday: new Date(sunrise.getTime() + dayLen * 60000 * 0.5),
    aparahna: new Date(sunset.getTime() - 2.4 * 3600000),
    pradosh: new Date(sunset.getTime() + 24 * 60000),
    pradoshEnd: new Date(sunset.getTime() + 72 * 60000),
    nishita: new Date(sunset.getTime() + (24 * 60 - dayLen) * 60000 * 0.5),
  };
  const fmt = (d) => new Intl.DateTimeFormat("en-GB", { timeZone: city.tz, hour: "2-digit", minute: "2-digit", hour12: false }).format(d);
  const out = {};
  for (const [k, m] of Object.entries(moments)) {
    const t = Astro.tithiInfo(m);
    out[k] = `${t.paksha}-${t.name.en} @${fmt(m)}`;
  }
  const month = Astro.lunarMonthInfo(sunrise);
  console.log(dateKey, "month:", month?.name.en, out);
}

for (const d of ["2026-03-01", "2026-03-02", "2026-03-03", "2026-03-04", "2026-05-15", "2026-05-16", "2026-05-17", "2026-10-19", "2026-10-20", "2026-10-21"]) {
  show(d);
}
