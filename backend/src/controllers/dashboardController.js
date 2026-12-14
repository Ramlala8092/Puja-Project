import { Puja } from "../models/Puja.js";
import { Rashifal } from "../models/Rashifal.js";
import { UserPujaProgress } from "../models/UserPujaProgress.js";
import { UserFavorite } from "../models/UserFavorite.js";
import { asyncHandler, sendSuccess } from "../utils/apiError.js";
import { addDays, isValidDateKey, todayKey } from "../utils/time.js";
import { cachedPanchang } from "../services/panchang/cache.js";
import { getRangePanchang } from "../services/panchang/panchang.js";
import {
  applyFestivalContent,
  loadFestivalContent,
} from "../services/calendar/festivalContent.js";
import { resolveLocation } from "./panchangController.js";

/**
 * GET /api/dashboard
 * One personalised payload for the user dashboard: panchang for the selected
 * date, the week strip, upcoming observances, progress, favourites, reminders
 * and the daily rashifal.
 */
export const getDashboard = asyncHandler(async (req, res) => {
  const location = resolveLocation(req.query.city, req.user);
  const dateKey = req.query.date || todayKey(location.tz);

  if (!isValidDateKey(dateKey)) {
    throw new Error("date must be in YYYY-MM-DD format");
  }

  const [panchang, contentMap] = await Promise.all([
    cachedPanchang(dateKey, location),
    loadFestivalContent(),
  ]);

  const week = getRangePanchang(dateKey, 7, location).map((day) => ({
    date: day.date,
    weekday: day.weekday,
    tithi: day.tithi,
    nakshatra: day.nakshatra,
    sunrise: day.sun.sunrise,
    sunset: day.sun.sunset,
    festivals: applyFestivalContent(day.festivals || [], contentMap),
    vrat: applyFestivalContent(day.vrat || [], contentMap),
  }));

  const upcomingDays = 45;
  const upcomingRaw = getRangePanchang(dateKey, upcomingDays, location);
  const upcoming = [];

  for (const day of upcomingRaw) {
    const observances = applyFestivalContent(day.observances || [], contentMap);
    for (const item of observances) {
      upcoming.push({ ...item, date: day.date, weekday: day.weekday });
    }
  }

  const [progress, favorites, pujaCount, rashifal] = await Promise.all([
    UserPujaProgress.find({ user: req.user._id })
      .sort({ lastActivityAt: -1 })
      .limit(6)
      .populate("puja", "slug title emoji image duration category")
      .lean(),
    UserFavorite.find({ user: req.user._id })
      .sort({ createdAt: -1 })
      .limit(6)
      .populate("puja", "slug title emoji image duration category")
      .lean(),
    Puja.countDocuments({ isPublished: true }),
    Rashifal.findOne({ sign: req.user.zodiacSign || "mesh" }).lean(),
  ]);

  const observances = panchang.error
    ? []
    : applyFestivalContent(panchang.observances, contentMap);

  return sendSuccess(res, {
    date: dateKey,
    today: todayKey(location.tz),
    location: {
      id: location.id,
      name: location.name,
      state: location.state,
      country: location.country,
      lat: location.lat,
      lon: location.lon,
      tz: location.tz,
    },
    panchang: {
      ...panchang,
      observances,
      festivals: observances.filter((item) => item.type === "festival"),
      vrat: observances.filter((item) => item.type === "vrat"),
    },
    week,
    upcoming: upcoming.slice(0, 12),
    progress: progress.filter((item) => item.puja),
    favorites: favorites.filter((item) => item.puja),
    activity: [...req.user.activity]
      .sort((a, b) => new Date(b.at) - new Date(a.at))
      .slice(0, 8),
    reminders: req.user.reminders,
    rashifal: rashifal
      ? {
          sign: rashifal.sign,
          name: rashifal.name,
          symbol: rashifal.symbol,
          luckyNumber: rashifal.luckyNumber,
          luckyColor: rashifal.luckyColor,
          reading: rashifal.periods?.daily || null,
          disclaimer: rashifal.disclaimer,
          source: rashifal.source,
        }
      : null,
    stats: {
      totalPujas: pujaCount,
      inProgress: progress.filter((item) => item.percent > 0 && item.percent < 100).length,
      completed: progress.filter((item) => item.percent === 100).length,
      savedPujas: favorites.length,
    },
    rangeEnd: addDays(dateKey, upcomingDays),
  });
});
