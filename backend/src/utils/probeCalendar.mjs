import { findCity } from "../utils/cities.js";
import { getPanchang, getMonthPanchang } from "../services/panchang/panchang.js";

const city = findCity("varanasi");
const started = Date.now();

console.log("=== Full panchang ===");
const day = getPanchang("2026-03-19", city);
console.log(
  JSON.stringify(
    {
      date: day.date,
      weekday: day.weekday,
      hinduDate: day.hinduDate,
      tithi: { name: day.tithi.name, paksha: day.tithi.paksha, endsAt: day.tithi.endsAt?.display },
      nakshatra: { name: day.nakshatra.name, endsAt: day.nakshatra.endsAt?.display },
      yoga: day.yoga.name,
      karana: day.karana.name,
      sun: day.sun,
      moon: day.moon,
      rahu: day.muhurat.rahuKaal,
      abhijit: day.muhurat.abhijitMuhurat,
      brahma: day.muhurat.brahmaMuhurat,
      choghadiyaDay: day.choghadiya.day.map((c) => `${c.name.en} ${c.start.display}-${c.end.display}`),
      lagna: day.lagna,
      observances: day.observances.map((o) => `${o.type}:${o.slug}`),
    },
    null,
    2,
  ),
);

console.log("\n=== 2026 festival dates (Varanasi) ===");
for (let month = 1; month <= 12; month += 1) {
  const key = `2026-${String(month).padStart(2, "0")}`;
  const days = getMonthPanchang(key, city);
  for (const d of days) {
    for (const f of d.festivals) {
      console.log(`${d.date}  ${f.slug.padEnd(24)} ${f.name.en}`);
    }
  }
}

console.log("\n=== Ekadashi / Purnima / Amavasya 2026 ===");
for (let month = 1; month <= 12; month += 1) {
  const key = `2026-${String(month).padStart(2, "0")}`;
  const days = getMonthPanchang(key, city);
  for (const d of days) {
    for (const v of d.vrat) {
      if (["ekadashi", "purnima-vrat", "amavasya"].includes(v.slug)) {
        console.log(`${d.date}  ${v.slug.padEnd(14)} ${v.name.en}`);
      }
    }
  }
}

console.log(`\nElapsed: ${Date.now() - started} ms`);
