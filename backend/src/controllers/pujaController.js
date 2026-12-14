import mongoose from "mongoose";
import { Puja } from "../models/Puja.js";
import { PujaStep } from "../models/PujaStep.js";
import { PujaSamagri } from "../models/PujaSamagri.js";
import { UserPujaProgress } from "../models/UserPujaProgress.js";
import { UserFavorite } from "../models/UserFavorite.js";
import { ApiError, asyncHandler, sendSuccess } from "../utils/apiError.js";

const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const listProjection =
  "slug title festival description duration price emoji image color category level tags isFeatured order viewCount steps createdAt";

/** GET /api/pujas - paginated, filterable, searchable catalogue. */
export const listPujas = asyncHandler(async (req, res) => {
  const page = Math.max(1, Number(req.query.page) || 1);
  const limit = Math.min(50, Math.max(1, Number(req.query.limit) || 12));
  const skip = (page - 1) * limit;

  const filter = { isPublished: true };

  if (req.query.category) filter.category = req.query.category;
  if (req.query.featured === "true") filter.isFeatured = true;
  if (req.query.level) filter.level = req.query.level;

  if (req.query.search) {
    const term = new RegExp(escapeRegex(String(req.query.search).trim()), "i");
    filter.$or = [{ "title.en": term }, { "title.hi": term }, { tags: term }];
  }

  const sort =
    req.query.sort === "title"
      ? { "title.en": 1 }
      : req.query.sort === "newest"
        ? { createdAt: -1 }
        : { order: 1, "title.en": 1 };

  const [items, total] = await Promise.all([
    Puja.find(filter).select(listProjection).sort(sort).skip(skip).limit(limit).lean(),
    Puja.countDocuments(filter),
  ]);

  const data = items.map((item) => ({
    ...item,
    id: item.slug,
    stepCount: item.steps?.length || 0,
    steps: undefined,
  }));

  return sendSuccess(res, data, {
    page,
    limit,
    total,
    pages: Math.max(1, Math.ceil(total / limit)),
  });
});

/** GET /api/pujas/:id - accepts an ObjectId or a slug. */
export const getPuja = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const query = mongoose.isValidObjectId(id) ? { _id: id } : { slug: id };

  const puja = await Puja.findOne({ ...query, isPublished: true })
    .populate({ path: "steps", options: { sort: { order: 1 } } })
    .populate("samagri", "slug name category description isEssential")
    .lean();

  if (!puja) throw ApiError.notFound("Puja not found");

  // View counter + activity are best-effort and never block the response.
  Puja.updateOne({ _id: puja._id }, { $inc: { viewCount: 1 } }).catch(() => {});
  if (req.user) {
    req.user.recordActivity("puja_view", `Viewed ${puja.title.en}`, { slug: puja.slug });
    req.user.save().catch(() => {});
  }

  return sendSuccess(res, { ...puja, id: puja.slug });
});

/** POST /api/pujas (admin) */
export const createPuja = asyncHandler(async (req, res) => {
  const body = req.body;

  const existing = await Puja.findOne({ slug: body.slug });
  if (existing) throw ApiError.conflict("A puja with this slug already exists");

  const puja = await Puja.create({
    ...body,
    createdBy: req.user._id,
    steps: [],
  });

  if (Array.isArray(body.steps) && body.steps.length) {
    const steps = await PujaStep.insertMany(
      body.steps.map((step, index) => ({
        ...step,
        puja: puja._id,
        order: index + 1,
      })),
    );
    puja.steps = steps.map((step) => step._id);
    await puja.save();
  }

  req.user.recordActivity("puja_view", `Created puja ${puja.title.en}`);
  await req.user.save();

  return sendSuccess(res, { puja }, undefined, 201);
});

/** PUT /api/pujas/:id (admin) */
export const updatePuja = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const query = mongoose.isValidObjectId(id) ? { _id: id } : { slug: id };

  const puja = await Puja.findOne(query);
  if (!puja) throw ApiError.notFound("Puja not found");

  const { steps, ...rest } = req.body;
  Object.assign(puja, rest);

  if (Array.isArray(steps)) {
    await PujaStep.deleteMany({ puja: puja._id });
    const created = await PujaStep.insertMany(
      steps.map((step, index) => ({ ...step, puja: puja._id, order: index + 1 })),
    );
    puja.steps = created.map((step) => step._id);
  }

  await puja.save();
  return sendSuccess(res, { puja });
});

/** DELETE /api/pujas/:id (admin) */
export const deletePuja = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const query = mongoose.isValidObjectId(id) ? { _id: id } : { slug: id };

  const puja = await Puja.findOne(query);
  if (!puja) throw ApiError.notFound("Puja not found");

  await Promise.all([
    PujaStep.deleteMany({ puja: puja._id }),
    UserPujaProgress.deleteMany({ puja: puja._id }),
    UserFavorite.deleteMany({ puja: puja._id }),
    PujaSamagri.updateMany({ pujas: puja._id }, { $pull: { pujas: puja._id } }),
    puja.deleteOne(),
  ]);

  return sendSuccess(res, { message: "Puja deleted" });
});

/** GET /api/pujas/meta/samagri - shared samagri catalogue. */
export const listSamagri = asyncHandler(async (req, res) => {
  const samagri = await PujaSamagri.find().sort({ "name.en": 1 }).lean();
  return sendSuccess(res, samagri);
});
