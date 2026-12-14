import { amantaMonths, dailyByMonth, purnimantaMonths, timingsByDate } from "../data/dailyData";
import { amavasyaName, monthNames, nakshatraHindi, pakshaNames, tithiNames } from "../data/panchangNames";
import { coverage, events, location } from "../data/religiousData";

const inCoverage = (date) => date >= coverage.from && date <= coverage.to;
const lunarMonth = (ranges, date) => monthNames[ranges.find(([, last]) => date <= last)[0]];

function readDay(date) {
  const month = dailyByMonth[date.slice(0, 7)];
  const entry = month?.days.split(",")[Number(date.slice(8)) - month.firstDay];
  if (!entry || !inCoverage(date)) return null;

  const [code, ...rest] = entry.split(" ");
  const nakshatra = rest.join(" ");
  const paksha = code[0];
  const number = Number(code.slice(1));

  return {
    date,
    tithi: paksha === "K" && number === 15 ? amavasyaName : tithiNames[number - 1],
    tithiNumber: number,
    pakshaCode: paksha,
    paksha: pakshaNames[paksha],
    nakshatra: { en: nakshatra, hi: nakshatraHindi[nakshatra] },
    purnimantaMonth: lunarMonth(purnimantaMonths, date),
    amantaMonth: lunarMonth(amantaMonths, date),
    timings: timingsByDate[date] ?? null,
  };
}

// A provider must implement: info, getDays(from, to), getEvents().
export const samplePanchangProvider = {
  info: { location, coverage, isSample: true },

  async getDays(from, to) {
    const days = {};
    const cursor = new Date(`${from}T00:00:00Z`);
    for (let date = from; date <= to; date = cursor.toISOString().slice(0, 10)) {
      const day = readDay(date);
      if (day) days[date] = day;
      cursor.setUTCDate(cursor.getUTCDate() + 1);
    }
    return days;
  },

  async getEvents() {
    return events;
  },
};
