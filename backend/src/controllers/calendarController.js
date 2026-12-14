import { CalendarEvent } from "../models/CalendarEvent.js";
import { Festival } from "../models/Festival.js";
import { ApiError, asyncHandler, sendSuccess } from "../utils/apiError.js";
import {
  addDays,
  eachDay,
  isValidDateKey,
  isValidMonthKey,
  monthBounds,
  todayKey,
} from "../utils/time.js";
import { cachedMonth, cachedPanchang } from "../services/panchang/cache.js";
import { getMonthPanchang } from "../services/panchang/panchang.js";
import {
  applyFestivalContent,
  collectFromDays,
  loadFestivalContent,
} from "../services/calendar/festivalContent.js";
import { resolveLocation } from "./panchangController.js";

/** GET /api/calendar?month=YYYY-MM&city=... */
export const getCalendarMonth = asyncHandler(async (req, res) => {
  const location = resolveLocation(req.query.city, req.user);
  const monthKey = req.query.month || todayKey(location.tz).slice(0, 7);

  if (!isValidMonthKey(monthKey)) {
    throw ApiError.badRequest("month must be in YYYY-MM format");
  }

  const [days, contentMap] = await Promise.all([
    cachedMonth(monthKey, location),
    loadFestivalContent(),
  ]);

  const bounds = monthBounds(monthKey);
  const events = await CalendarEvent.find({
    isPublished: true,
    date: {
      $gte: new Date(`${bounds.first}T00:00:00.000Z`),
      $lte: new Date(`${bounds.last}T23:59:59.999Z`),
    },
  })
    .sort({ date: 1 })
    .lean();

  const decorated = days.map((day) => {
    if (day.error) return day;
    const observances = applyFestivalContent(day.observances, contentMap);
    return {
      ...day,
      observances,
      festivals: observances.filter((item) => item.type === "festival"),
      vrat: observances.filter((item) => item.type === "vrat"),
    };
  });

  return sendSuccess(res, {
    month: monthKey,
    location: {
      id: location.id,
      name: location.name,
      lat: location.lat,
      lon: location.lon,
      tz: location.tz,
    },
    days: decorated,
    events,
  });
});

/** GET /api/calendar/:date */
export const getCalendarDate = asyncHandler(async (req, res) => {
  const location = resolveLocation(req.query.city, req.user);
  const { date } = req.params;

  if (!isValidDateKey(date)) {
    throw ApiError.badRequest("date must be in YYYY-MM-DD format");
  }

  const [panchang, contentMap] = await Promise.all([
    cachedPanchang(date, location),
    loadFestivalContent(),
  ]);

  if (panchang.error) return sendSuccess(res, panchang);

  const observances = applyFestivalContent(panchang.observances, contentMap);
  const events = await CalendarEvent.find({
    isPublished: true,
    date: {
      $gte: new Date(`${date}T00:00:00.000Z`),
      $lte: new Date(`${date}T23:59:59.999Z`),
    },
  })
    .sort({ date: 1 })
    .lean();

  return sendSuccess(res, {
    ...panchang,
    observances,
    festivals: observances.filter((item) => item.type === "festival"),
    vrat: observances.filter((item) => item.type === "vrat"),
    events,
  });
});

/** GET /api/festivals?year=2026&city=... */
export const listFestivals = asyncHandler(async (req, res) => {
  const location = resolveLocation(req.query.city, req.user);
  const year = Number(req.query.year) || Number(todayKey(location.tz).slice(0, 4));
  const type = req.query.type;

  if (year < 1900 || year > 2100) {
    throw ApiError.badRequest("year must be between 1900 and 2100");
  }

  const contentMap = await loadFestivalContent();
  const all = [];

  for (let month = 1; month <= 12; month += 1) {
    const monthKey = `${year}-${String(month).padStart(2, "0")}`;
    const days = getMonthPanchang(monthKey, location);
    all.push(...collectFromDays(days, contentMap));
  }

  const filtered = type ? all.filter((item) => item.type === type) : all;
  const today = todayKey(location.tz);

  return sendSuccess(res, filtered, {
    year,
    count: filtered.length,
    location: { id: location.id, name: location.name, tz: location.tz },
    next: filtered.find((item) => item.date >= today) || null,
  });
});

/** GET /api/festivals/upcoming?days=60 */
export const upcomingFestivals = asyncHandler(async (req, res) => {
  const location = resolveLocation(req.query.city, req.user);
  const start = req.query.start || todayKey(location.tz);
  const days = Math.min(120, Math.max(1, Number(req.query.days) || 60));

  if (!isValidDateKey(start)) {
    throw ApiError.badRequest("start must be in YYYY-MM-DD format");
  }

  const contentMap = await loadFestivalContent();
  const months = new Set(eachDay(start, addDays(start, days)).map((d) => d.slice(0, 7)));
  const collected = [];

  for (const monthKey of months) {
    const daysData = getMonthPanchang(monthKey, location);
    collected.push(...collectFromDays(daysData, contentMap));
  }

  const filtered = collected
    .filter((item) => item.date >= start && item.date <= addDays(start, days))
    .sort((a, b) => a.date.localeCompare(b.date));

  return sendSuccess(res, filtered, {
    start,
    days,
    count: filtered.length,
    location: { id: location.id, name: location.name, tz: location.tz },
  });
});

/** GET /api/festivals/:idOrSlug */
export const getFestival = asyncHandler(async (req, res) => {
  const location = resolveLocation(req.query.city, req.user);
  const { id } = req.params;

  const doc = await Festival.findOne({
    $or: [{ slug: id }, ...(id.match(/^[a-f0-9]{24}$/i) ? [{ _id: id }] : [])],
  }).lean();

  if (!doc) throw ApiError.notFound("Festival not found");

  const year = Number(req.query.year) || Number(todayKey(location.tz).slice(0, 4));
  const contentMap = await loadFestivalContent();
  const occurrences = [];

  for (const targetYear of [year, year + 1]) {
    for (let month = 1; month <= 12; month += 1) {
      const monthKey = `${targetYear}-${String(month).padStart(2, "0")}`;
      const daysData = getMonthPanchang(monthKey, location);
      occurrences.push(
        ...collectFromDays(daysData, contentMap).filter(
          (item) => item.slug === doc.slug,
        ),
      );
    }
    if (occurrences.length) break;
  }

  const today = todayKey(location.tz);

  return sendSuccess(res, {
    ...doc,
    occurrences,
    nextDate: occurrences.find((item) => item.date >= today) || occurrences[0] || null,
  });
});

/** GET /api/calendar/events?from=&to= - admin created events. */
export const listEvents = asyncHandler(async (req, res) => {
  const filter = { isPublished: true };

  if (req.query.from || req.query.to) {
    filter.date = {};
    if (req.query.from) filter.date.$gte = new Date(req.query.from);
    if (req.query.to) filter.date.$lte = new Date(req.query.to);
  }

  const events = await CalendarEvent.find(filter).sort({ date: 1 }).limit(200).lean();
  return sendSuccess(res, events);
});
