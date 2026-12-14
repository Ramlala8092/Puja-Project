import { Panchang } from "../../models/Panchang.js";
import { getMonthPanchang, getPanchang } from "./panchang.js";

const ENGINE = "astronomy-engine/VSOP87+ELP2000/lahiri";
const CACHE_DAYS = 120;

const locationKeyOf = (location) =>
  `${location.id}:${Number(location.lat).toFixed(3)}:${Number(location.lon).toFixed(3)}`;

function isFresh(doc) {
  if (!doc) return false;
  if (doc.engine?.source !== ENGINE) return false;
  return Date.now() - new Date(doc.computedAt).getTime() < CACHE_DAYS * 86400000;
}

async function store(dateKey, location, data) {
  try {
    await Panchang.findOneAndUpdate(
      { dateKey, locationKey: locationKeyOf(location) },
      {
        $set: {
          dateKey,
          locationKey: locationKeyOf(location),
          location: {
            cityId: location.id,
            name: location.name,
            lat: location.lat,
            lon: location.lon,
            tz: location.tz,
          },
          data,
          engine: {
            source: ENGINE,
            ayanamsaSystem: data.engine?.ayanamsa?.system,
            ayanamsaValue: data.engine?.ayanamsa?.value,
          },
          computedAt: new Date(),
        },
      },
      { upsert: true, setDefaultsOnInsert: true },
    );
  } catch (error) {
    // The cache is an optimisation only - never fail a request because of it.
    console.warn("[panchang] cache write failed:", error.message);
  }
}

/** Cached panchang for one date. */
export async function cachedPanchang(dateKey, location) {
  const key = locationKeyOf(location);
  const existing = await Panchang.findOne({ dateKey, locationKey: key }).lean();
  if (isFresh(existing)) return existing.data;

  const data = getPanchang(dateKey, location);
  if (!data.error) await store(dateKey, location, data);
  return data;
}

/** Cached panchang for a whole month (YYYY-MM). */
export async function cachedMonth(monthKey, location) {
  const [year, month] = monthKey.split("-").map(Number);
  const lastDay = new Date(Date.UTC(year, month, 0)).getUTCDate();
  const first = `${monthKey}-01`;
  const last = `${monthKey}-${String(lastDay).padStart(2, "0")}`;
  const key = locationKeyOf(location);

  const cached = await Panchang.find({
    locationKey: key,
    dateKey: { $gte: first, $lte: last },
  }).lean();

  const fresh = new Map(
    cached.filter(isFresh).map((doc) => [doc.dateKey, doc.data]),
  );

  if (fresh.size === lastDay) {
    return [...fresh.entries()].sort(([a], [b]) => a.localeCompare(b)).map(([, v]) => v);
  }

  const computed = getMonthPanchang(monthKey, location);
  await Promise.all(
    computed.filter((day) => !day.error && !fresh.has(day.date)).map((day) => store(day.date, location, day)),
  );

  return computed;
}
