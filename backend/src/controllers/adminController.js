import { User } from "../models/User.js";
import { Puja } from "../models/Puja.js";
import { PujaSamagri } from "../models/PujaSamagri.js";
import { Festival } from "../models/Festival.js";
import { CalendarEvent } from "../models/CalendarEvent.js";
import { Rashifal } from "../models/Rashifal.js";
import { Panchang } from "../models/Panchang.js";
import { UserPujaProgress } from "../models/UserPujaProgress.js";
import { UserFavorite } from "../models/UserFavorite.js";
import { Kundli } from "../models/Kundli.js";
import { ApiError, asyncHandler, sendSuccess } from "../utils/apiError.js";

/** GET /api/admin/dashboard */
export const getAdminDashboard = asyncHandler(async (req, res) => {
  const sevenDaysAgo = new Date(Date.now() - 7 * 86400000);

  const [
    totalUsers,
    activeUsers,
    admins,
    newUsers,
    totalPujas,
    publishedPujas,
    featuredPujas,
    totalFestivals,
    activeFestivals,
    totalEvents,
    progressRecords,
    completedPujas,
    favorites,
    kundlis,
    cachedPanchang,
    recentUsers,
    topPujas,
  ] = await Promise.all([
    User.countDocuments(),
    User.countDocuments({ lastLoginAt: { $gte: sevenDaysAgo }, isActive: true }),
    User.countDocuments({ role: "admin" }),
    User.countDocuments({ createdAt: { $gte: sevenDaysAgo } }),
    Puja.countDocuments(),
    Puja.countDocuments({ isPublished: true }),
    Puja.countDocuments({ isFeatured: true }),
    Festival.countDocuments(),
    Festival.countDocuments({ isActive: true }),
    CalendarEvent.countDocuments(),
    UserPujaProgress.countDocuments(),
    UserPujaProgress.countDocuments({ percent: 100 }),
    UserFavorite.countDocuments(),
    Kundli.countDocuments(),
    Panchang.countDocuments(),
    User.find()
      .sort({ createdAt: -1 })
      .limit(6)
      .select("name email role createdAt lastLoginAt isActive")
      .lean(),
    Puja.find()
      .sort({ viewCount: -1 })
      .limit(5)
      .select("slug title viewCount isFeatured isPublished")
      .lean(),
  ]);

  const activityUsers = await User.find({ "activity.0": { $exists: true } })
    .sort({ updatedAt: -1 })
    .limit(20)
    .select("name email activity")
    .lean();

  const activity = activityUsers
    .flatMap((user) =>
      (user.activity || []).map((item) => ({
        ...item,
        user: { id: user._id, name: user.name, email: user.email },
      })),
    )
    .sort((a, b) => new Date(b.at) - new Date(a.at))
    .slice(0, 20);

  return sendSuccess(res, {
    users: { total: totalUsers, active: activeUsers, admins, newThisWeek: newUsers },
    content: {
      pujas: { total: totalPujas, published: publishedPujas, featured: featuredPujas },
      festivals: { total: totalFestivals, active: activeFestivals },
      events: totalEvents,
      panchangCacheEntries: cachedPanchang,
    },
    engagement: {
      progressRecords,
      completedPujas,
      favorites,
      kundlis,
    },
    recentUsers,
    topPujas,
    activity,
  });
});

/** GET /api/admin/users */
export const listUsers = asyncHandler(async (req, res) => {
  const page = Math.max(1, Number(req.query.page) || 1);
  const limit = Math.min(50, Math.max(1, Number(req.query.limit) || 10));
  const filter = {};

  if (req.query.search) {
    const term = new RegExp(
      String(req.query.search).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
      "i",
    );
    filter.$or = [{ name: term }, { email: term }];
  }

  if (req.query.role) filter.role = req.query.role;
  if (req.query.active === "true") filter.isActive = true;
  if (req.query.active === "false") filter.isActive = false;

  const [users, total] = await Promise.all([
    User.find(filter)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .select("name email role isActive createdAt lastLoginAt language location zodiacSign")
      .lean(),
    User.countDocuments(filter),
  ]);

  return sendSuccess(res, users, {
    page,
    limit,
    total,
    pages: Math.max(1, Math.ceil(total / limit)),
  });
});

/** PUT /api/admin/users/:id */
export const updateUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) throw ApiError.notFound("User not found");

  if (user._id.equals(req.user._id) && req.body.role === "user") {
    throw ApiError.badRequest("You cannot remove your own admin role");
  }

  if (req.body.role && ["user", "admin"].includes(req.body.role)) {
    user.role = req.body.role;
  }
  if (typeof req.body.isActive === "boolean") user.isActive = req.body.isActive;

  await user.save();
  return sendSuccess(res, {
    id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    isActive: user.isActive,
  });
});

/** GET /api/admin/activity */
export const listActivity = asyncHandler(async (req, res) => {
  const limit = Math.min(100, Math.max(1, Number(req.query.limit) || 30));
  const users = await User.find({ "activity.0": { $exists: true } })
    .sort({ updatedAt: -1 })
    .limit(30)
    .select("name email activity")
    .lean();

  const activity = users
    .flatMap((user) =>
      (user.activity || []).map((item) => ({
        ...item,
        user: { id: user._id, name: user.name, email: user.email },
      })),
    )
    .sort((a, b) => new Date(b.at) - new Date(a.at))
    .slice(0, limit);

  return sendSuccess(res, activity);
});

/* -------------------------------- festivals ------------------------------- */

export const createFestival = asyncHandler(async (req, res) => {
  const festival = await Festival.create({ ...req.body, source: "admin", createdBy: req.user._id });
  return sendSuccess(res, festival, undefined, 201);
});

export const updateFestival = asyncHandler(async (req, res) => {
  const festival = await Festival.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!festival) throw ApiError.notFound("Festival not found");
  return sendSuccess(res, festival);
});

export const deleteFestival = asyncHandler(async (req, res) => {
  const festival = await Festival.findByIdAndDelete(req.params.id);
  if (!festival) throw ApiError.notFound("Festival not found");
  return sendSuccess(res, { message: "Festival removed" });
});

/* --------------------------------- events -------------------------------- */

export const listAllEvents = asyncHandler(async (req, res) => {
  const events = await CalendarEvent.find().sort({ date: -1 }).limit(200).lean();
  return sendSuccess(res, events);
});

export const createEvent = asyncHandler(async (req, res) => {
  const event = await CalendarEvent.create({ ...req.body, createdBy: req.user._id });
  return sendSuccess(res, event, undefined, 201);
});

export const updateEvent = asyncHandler(async (req, res) => {
  const event = await CalendarEvent.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!event) throw ApiError.notFound("Event not found");
  return sendSuccess(res, event);
});

export const deleteEvent = asyncHandler(async (req, res) => {
  const event = await CalendarEvent.findByIdAndDelete(req.params.id);
  if (!event) throw ApiError.notFound("Event not found");
  return sendSuccess(res, { message: "Event removed" });
});

/* -------------------------------- rashifal ------------------------------- */

export const updateRashifal = asyncHandler(async (req, res) => {
  const { sign } = req.params;
  const rashifal = await Rashifal.findOneAndUpdate(
    { sign },
    { $set: { ...req.body, sign, source: "admin", updatedBy: req.user._id } },
    { new: true, runValidators: true, upsert: false },
  );
  if (!rashifal) throw ApiError.notFound("Rashifal entry not found");
  return sendSuccess(res, rashifal);
});

/* --------------------------------- samagri ------------------------------- */

export const listAllSamagri = asyncHandler(async (req, res) => {
  const items = await PujaSamagri.find().sort({ "name.en": 1 }).lean();
  return sendSuccess(res, items);
});

export const createSamagri = asyncHandler(async (req, res) => {
  const item = await PujaSamagri.create(req.body);
  return sendSuccess(res, item, undefined, 201);
});

export const updateSamagri = asyncHandler(async (req, res) => {
  const item = await PujaSamagri.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!item) throw ApiError.notFound("Samagri item not found");
  return sendSuccess(res, item);
});

export const deleteSamagri = asyncHandler(async (req, res) => {
  const item = await PujaSamagri.findByIdAndDelete(req.params.id);
  if (!item) throw ApiError.notFound("Samagri item not found");
  await Puja.updateMany({ samagri: item._id }, { $pull: { samagri: item._id } });
  return sendSuccess(res, { message: "Samagri item removed" });
});

/* ------------------------------ panchang cache ---------------------------- */

export const getPanchangCacheInfo = asyncHandler(async (req, res) => {
  const [count, latest] = await Promise.all([
    Panchang.countDocuments(),
    Panchang.findOne().sort({ computedAt: -1 }).select("computedAt").lean(),
  ]);

  return sendSuccess(res, {
    entries: count,
    latestComputedAt: latest?.computedAt || null,
    note: "Panchang values are computed from the astronomical engine. This collection is only a cache and can be cleared safely.",
  });
});

export const clearPanchangCache = asyncHandler(async (req, res) => {
  const result = await Panchang.deleteMany({});
  return sendSuccess(res, {
    deleted: result.deletedCount,
    message: "Panchang cache cleared. Values will be recomputed on demand.",
  });
});

/* -------------------------------- featured -------------------------------- */

export const togglePujaFeatured = asyncHandler(async (req, res) => {
  const puja = await Puja.findById(req.params.id);
  if (!puja) throw ApiError.notFound("Puja not found");
  puja.isFeatured = !puja.isFeatured;
  await puja.save();
  return sendSuccess(res, { id: puja._id, slug: puja.slug, isFeatured: puja.isFeatured });
});

export const toggleFestivalFeatured = asyncHandler(async (req, res) => {
  const festival = await Festival.findById(req.params.id);
  if (!festival) throw ApiError.notFound("Festival not found");
  festival.isFeatured = !festival.isFeatured;
  await festival.save();
  return sendSuccess(res, {
    id: festival._id,
    slug: festival.slug,
    isFeatured: festival.isFeatured,
  });
});
