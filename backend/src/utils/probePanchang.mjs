import * as Astro from "../services/panchang/astro.js";
import { sunTimes } from "../services/panchang/astro.js";

const cases = [
  { date: new Date("2026-03-19T00:23:00Z"), lat: 25.3176, lon: 82.9739, label: "Varanasi sunrise 19 Mar 2026" },
  { date: new Date("2026-07-04T06:00:00Z"), lat: 25.3176, lon: 82.9739, label: "Varanasi 4 Jul 2026" },
  { date: new Date("2026-11-08T01:00:00Z"), lat: 28.6139, lon: 77.209, label: "Delhi 8 Nov 2026" },
  { date: new Date("2026-01-15T12:00:00Z"), lat: 51.5074, lon: -0.1278, label: "London 15 Jan 2026" },
  { date: new Date("2026-05-20T20:00:00Z"), lat: -33.8688, lon: 151.2093, label: "Sydney 21 May 2026" },
];

for (const c of cases) {
  const numeric = Astro.ascendantNumeric(c.date, c.lat, c.lon);
  const closed = Astro.ascendantLongitude(c.date, c.lat, c.lon);
  const sun = Astro.siderealSunLongitude(c.date);
  console.log(c.label, {
    numeric: Number(numeric?.toFixed(3)),
    closed: Number(closed.toFixed(3)),
    diff: Number((((closed - numeric + 540) % 360) - 180).toFixed(3)),
    sunSidereal: Number(sun.toFixed(3)),
    closedSidereal: Number(((closed - Astro.lahiriAyanamsa(c.date) + 360) % 360).toFixed(3)),
  });
}

const v = sunTimes({ lat: 25.3176, lon: 82.9739, tz: "Asia/Kolkata" }, "2026-03-19");
console.log("sunrise", v.sunrise?.toISOString(), "sunset", v.sunset?.toISOString());

for (const dateKey of ["2026-03-19", "2026-11-08", "2026-03-03", "2026-09-04"]) {
  const t = sunTimes({ lat: 25.3176, lon: 82.9739, tz: "Asia/Kolkata" }, dateKey);
  const tithi = Astro.tithiInfo(t.sunrise);
  const nak = Astro.nakshatraInfo(t.sunrise);
  const month = Astro.lunarMonthInfo(t.sunrise);
  console.log(dateKey, {
    tithi: `${tithi.paksha} ${tithi.name.en}`,
    month: month?.name.en,
    adhika: month?.isAdhika,
    nakshatra: nak.name.en,
    yoga: Astro.yogaInfo(t.sunrise).name.en,
    karana: Astro.karanaInfo(t.sunrise).name.en,
    ayanamsa: Number(Astro.lahiriAyanamsa(t.sunrise).toFixed(4)),
  });
}
