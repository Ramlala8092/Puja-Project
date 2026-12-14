import { User } from "../models/User.js";
import { ApiError, asyncHandler, sendSuccess } from "../utils/apiError.js";
import { publicUser } from "./authController.js";
import { findCity } from "../utils/cities.js";

export const getProfile = asyncHandler(async (req, res) =>
  sendSuccess(res, { user: publicUser(req.user) }),
);

export const updateProfile = asyncHandler(async (req, res) => {
  const { name, avatar, language, zodiacSign, location, preferences, cityId } = req.body;

  if (name !== undefined) req.user.name = name;
  if (avatar !== undefined) req.user.avatar = avatar;
  if (language !== undefined) req.user.language = language;
  if (zodiacSign !== undefined) req.user.zodiacSign = zodiacSign;

  if (cityId) {
    const city = findCity(cityId);
    if (!city) throw ApiError.badRequest("Unknown city");
    req.user.location = {
      cityId: city.id,
      name: city.name.en,
      lat: city.lat,
      lon: city.lon,
      tz: city.tz,
    };
  } else if (location && typeof location === "object") {
    req.user.location = {
      cityId: location.cityId || req.user.location?.cityId || "varanasi",
      name: location.name || req.user.location?.name || "Varanasi",
      lat: typeof location.lat === "number" ? location.lat : req.user.location?.lat,
      lon: typeof location.lon === "number" ? location.lon : req.user.location?.lon,
      tz: location.tz || req.user.location?.tz || "Asia/Kolkata",
    };
  }

  if (preferences && typeof preferences === "object") {
    req.user.preferences = {
      ...req.user.preferences.toObject?.(),
      ...req.user.preferences,
      ...preferences,
    };
  }

  req.user.recordActivity("profile", "Updated profile details");
  await req.user.save();

  return sendSuccess(res, { user: publicUser(req.user) });
});

export const addReminder = asyncHandler(async (req, res) => {
  const { label, time, days, pujaId } = req.body;

  if (req.user.reminders.length >= 20) {
    throw ApiError.badRequest("You can keep up to 20 reminders");
  }

  req.user.reminders.push({
    label,
    time,
    days: Array.isArray(days) ? days : [],
    puja: pujaId || undefined,
    enabled: true,
  });

  req.user.recordActivity("profile", `Added reminder: ${label}`);
  await req.user.save();

  return sendSuccess(res, { reminders: req.user.reminders }, undefined, 201);
});

export const deleteReminder = asyncHandler(async (req, res) => {
  const reminder = req.user.reminders.id(req.params.reminderId);
  if (!reminder) throw ApiError.notFound("Reminder not found");

  reminder.deleteOne();
  await req.user.save();

  return sendSuccess(res, { reminders: req.user.reminders });
});

export const getActivity = asyncHandler(async (req, res) => {
  const limit = Math.min(Number(req.query.limit) || 20, 100);
  const activity = [...req.user.activity]
    .sort((a, b) => new Date(b.at) - new Date(a.at))
    .slice(0, limit);

  return sendSuccess(res, { activity });
});

export const deleteAccount = asyncHandler(async (req, res) => {
  req.user.isActive = false;
  req.user.recordActivity("profile", "Account deactivated");
  await req.user.save();

  return sendSuccess(res, { message: "Account deactivated" });
});

export const listCities = asyncHandler(async (req, res) => {
  const { cities } = await import("../utils/cities.js");
  return sendSuccess(res, {
    cities: cities.map((city) => ({
      id: city.id,
      name: city.name,
      state: city.state,
      country: city.country,
      lat: city.lat,
      lon: city.lon,
      tz: city.tz,
    })),
  });
});
