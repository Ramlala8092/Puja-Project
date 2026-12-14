import mongoose from "mongoose";
import { Puja } from "../models/Puja.js";
import { UserPujaProgress } from "../models/UserPujaProgress.js";
import { UserFavorite } from "../models/UserFavorite.js";
import { ApiError, asyncHandler, sendSuccess } from "../utils/apiError.js";

async function resolvePuja(idOrSlug) {
  const query = mongoose.isValidObjectId(idOrSlug)
    ? { _id: idOrSlug }
    : { slug: idOrSlug };
  const puja = await Puja.findOne(query).select("_id slug title steps");
  if (!puja) throw ApiError.notFound("Puja not found");
  return puja;
}

const progressView = (progress) => ({
  id: progress._id,
  puja: progress.puja,
  completedSteps: progress.completedSteps,
  currentStep: progress.currentStep,
  totalSteps: progress.totalSteps,
  percent: progress.percent,
  startedAt: progress.startedAt,
  lastActivityAt: progress.lastActivityAt,
  completedAt: progress.completedAt,
  notes: progress.notes,
});

/** POST /api/progress - start or update progress for a puja. */
export const saveProgress = asyncHandler(async (req, res) => {
  const { pujaId, completedSteps, currentStep, notes } = req.body;
  const puja = await resolvePuja(pujaId);

  const total = puja.steps.length;
  const completed = Array.isArray(completedSteps)
    ? [...new Set(completedSteps.filter((n) => Number.isInteger(n) && n >= 0 && n < total))].sort(
        (a, b) => a - b,
      )
    : [];

  const percent = total ? Math.round((completed.length / total) * 100) : 0;

  const progress = await UserPujaProgress.findOneAndUpdate(
    { user: req.user._id, puja: puja._id },
    {
      $set: {
        completedSteps: completed,
        currentStep: Math.min(Math.max(0, Number(currentStep) || 0), Math.max(0, total - 1)),
        totalSteps: total,
        percent,
        lastActivityAt: new Date(),
        ...(percent === 100 ? { completedAt: new Date() } : {}),
        ...(notes !== undefined ? { notes } : {}),
      },
      $setOnInsert: { startedAt: new Date() },
    },
    { new: true, upsert: true, setDefaultsOnInsert: true },
  ).populate("puja", "slug title emoji image duration");

  if (completed.length) {
    req.user.recordActivity(
      "step_complete",
      `Completed ${completed.length}/${total} steps of ${puja.title.en}`,
      { puja: puja.slug },
    );
    await req.user.save();
  }

  return sendSuccess(res, progressView(progress), undefined, 201);
});

/** GET /api/progress */
export const listProgress = asyncHandler(async (req, res) => {
  const items = await UserPujaProgress.find({ user: req.user._id })
    .sort({ lastActivityAt: -1 })
    .limit(50)
    .populate("puja", "slug title emoji image duration category")
    .lean();

  return sendSuccess(res, items);
});

/** PUT /api/progress/:id */
export const updateProgress = asyncHandler(async (req, res) => {
  const progress = await UserPujaProgress.findOne({
    _id: req.params.id,
    user: req.user._id,
  });

  if (!progress) throw ApiError.notFound("Progress record not found");

  const { completedSteps, currentStep, notes } = req.body;

  if (Array.isArray(completedSteps)) {
    progress.completedSteps = [
      ...new Set(
        completedSteps.filter(
          (n) => Number.isInteger(n) && n >= 0 && n < progress.totalSteps,
        ),
      ),
    ].sort((a, b) => a - b);
    progress.percent = progress.totalSteps
      ? Math.round((progress.completedSteps.length / progress.totalSteps) * 100)
      : 0;
    if (progress.percent === 100) progress.completedAt = new Date();
    else progress.completedAt = undefined;
  }

  if (currentStep !== undefined) {
    progress.currentStep = Math.min(
      Math.max(0, Number(currentStep) || 0),
      Math.max(0, progress.totalSteps - 1),
    );
  }

  if (notes !== undefined) progress.notes = notes;
  progress.lastActivityAt = new Date();
  await progress.save();

  return sendSuccess(res, progressView(progress));
});

/** POST /api/progress/:pujaId/toggle - mark/unmark one step. */
export const toggleStep = asyncHandler(async (req, res) => {
  const puja = await resolvePuja(req.params.pujaId);
  const stepIndex = Number(req.body.stepIndex);
  const total = puja.steps.length;

  if (!Number.isInteger(stepIndex) || stepIndex < 0 || stepIndex >= total) {
    throw ApiError.badRequest("Invalid step index");
  }

  let progress = await UserPujaProgress.findOne({
    user: req.user._id,
    puja: puja._id,
  });

  if (!progress) {
    progress = new UserPujaProgress({
      user: req.user._id,
      puja: puja._id,
      completedSteps: [],
      totalSteps: total,
    });
  }

  const set = new Set(progress.completedSteps);
  if (set.has(stepIndex)) set.delete(stepIndex);
  else set.add(stepIndex);

  progress.completedSteps = [...set].sort((a, b) => a - b);
  progress.totalSteps = total;
  progress.currentStep = Math.min(stepIndex + 1, Math.max(0, total - 1));
  progress.percent = total
    ? Math.round((progress.completedSteps.length / total) * 100)
    : 0;
  progress.lastActivityAt = new Date();
  progress.completedAt = progress.percent === 100 ? new Date() : undefined;
  await progress.save();

  return sendSuccess(res, progressView(progress));
});

/** DELETE /api/progress/:id - reset a puja's progress. */
export const resetProgress = asyncHandler(async (req, res) => {
  const result = await UserPujaProgress.findOneAndDelete({
    _id: req.params.id,
    user: req.user._id,
  });
  if (!result) throw ApiError.notFound("Progress record not found");
  return sendSuccess(res, { message: "Progress reset" });
});

/* ------------------------------- favourites ------------------------------- */

/** GET /api/favorites */
export const listFavorites = asyncHandler(async (req, res) => {
  const favorites = await UserFavorite.find({ user: req.user._id })
    .sort({ createdAt: -1 })
    .populate("puja", "slug title festival emoji image duration price category")
    .lean();

  return sendSuccess(res, favorites.filter((item) => item.puja));
});

/** POST /api/favorites */
export const addFavorite = asyncHandler(async (req, res) => {
  const puja = await resolvePuja(req.body.pujaId);

  const favorite = await UserFavorite.findOneAndUpdate(
    { user: req.user._id, puja: puja._id },
    { $setOnInsert: { user: req.user._id, puja: puja._id } },
    { new: true, upsert: true, setDefaultsOnInsert: true },
  );

  req.user.recordActivity("favorite", `Saved ${puja.title.en}`, { puja: puja.slug });
  await req.user.save();

  return sendSuccess(res, favorite, undefined, 201);
});

/** DELETE /api/favorites/:pujaId */
export const removeFavorite = asyncHandler(async (req, res) => {
  const puja = await resolvePuja(req.params.pujaId);
  await UserFavorite.findOneAndDelete({ user: req.user._id, puja: puja._id });
  return sendSuccess(res, { message: "Removed from favourites" });
});
