import { cities, DEFAULT_CITY_ID, findCity } from "../utils/cities.js";
import { isValidDateKey, isValidMonthKey, todayKey } from "../utils/time.js";
import { ApiError, asyncHandler, sendSuccess } from "../utils/apiError.js";
import { cachedMonth, cachedPanchang } from "../services/panchang/cache.js";
import { getRangePanchang } from "../services/panchang/panchang.js";

/** Resolves the requested city, falling back to the user's saved location. */
export function resolveLocation(cityParam, user) {
  if (cityParam) {
    const city = findCity(cityParam);
    if (!city) throw ApiError.badRequest(`Unknown city "${cityParam}"`);
    return city;
  }

  if (user?.location?.lat && user?.location?.lon && user?.location?.tz) {
    return {
      id: user.location.cityId || "saved",
      name: user.location.name || "Saved location",
      state: "",
      country: "",
      lat: user.location.lat,
      lon: user.location.lon,
      tz: user.location.tz,
    };
  }

  return findCity(DEFAULT_CITY_ID);
}

export const listCities = asyncHandler(async (req, res) =>
  sendSuccess(res, {
    defaultCity: DEFAULT_CITY_ID,
    cities: cities.map((city) => ({
      id: city.id,
      name: city.name,
      state: city.state,
      country: city.country,
      lat: city.lat,
      lon: city.lon,
      tz: city.tz,
    })),
  }),
);

/** GET /api/panchang?date=YYYY-MM-DD&city=varanasi */
export const getPanchangHandler = asyncHandler(async (req, res) => {
  const location = resolveLocation(req.query.city, req.user);
  const dateKey = req.query.date || todayKey(location.tz);

  if (!isValidDateKey(dateKey)) {
    throw ApiError.badRequest("date must be in YYYY-MM-DD format");
  }

  const data = await cachedPanchang(dateKey, location);
  return sendSuccess(res, data);
});

/** GET /api/panchang/:date */
export const getPanchangByDate = asyncHandler(async (req, res) => {
  const location = resolveLocation(req.query.city, req.user);
  const { date } = req.params;

  if (!isValidDateKey(date)) {
    throw ApiError.badRequest("date must be in YYYY-MM-DD format");
  }

  const data = await cachedPanchang(date, location);
  return sendSuccess(res, data);
});

/** GET /api/panchang/month/:month (YYYY-MM) - calendar grid data. */
export const getMonthHandler = asyncHandler(async (req, res) => {
  const location = resolveLocation(req.query.city, req.user);
  const monthKey = req.params.month || req.query.month;

  if (!isValidMonthKey(monthKey)) {
    throw ApiError.badRequest("month must be in YYYY-MM format");
  }

  const days = await cachedMonth(monthKey, location);
  return sendSuccess(res, {
    month: monthKey,
    location: {
      id: location.id,
      name: location.name,
      lat: location.lat,
      lon: location.lon,
      tz: location.tz,
    },
    days,
  });
});

/** GET /api/panchang/range?start=YYYY-MM-DD&days=7 */
export const getRangeHandler = asyncHandler(async (req, res) => {
  const location = resolveLocation(req.query.city, req.user);
  const start = req.query.start || todayKey(location.tz);
  const days = Math.min(31, Math.max(1, Number(req.query.days) || 7));

  if (!isValidDateKey(start)) {
    throw ApiError.badRequest("start must be in YYYY-MM-DD format");
  }

  return sendSuccess(res, {
    location: { id: location.id, name: location.name, tz: location.tz },
    days: getRangePanchang(start, days, location),
  });
});
