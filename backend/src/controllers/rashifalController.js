import { Rashifal } from "../models/Rashifal.js";
import { ApiError, asyncHandler, sendSuccess } from "../utils/apiError.js";

const SIGNS = [
  "mesh",
  "vrishabh",
  "mithun",
  "kark",
  "singh",
  "kanya",
  "tula",
  "vrishchik",
  "dhanu",
  "makar",
  "kumbh",
  "meen",
];

/** GET /api/rashifal?period=daily|weekly|monthly */
export const listRashifal = asyncHandler(async (req, res) => {
  const period = ["daily", "weekly", "monthly"].includes(req.query.period)
    ? req.query.period
    : "daily";

  const docs = await Rashifal.find().sort({ order: 1 }).lean();

  const data = docs.map((doc) => ({
    sign: doc.sign,
    order: doc.order,
    name: doc.name,
    western: doc.western,
    symbol: doc.symbol,
    element: doc.element,
    luckyNumber: doc.luckyNumber,
    luckyColor: doc.luckyColor,
    period,
    reading: doc.periods?.[period] || doc.periods?.daily || null,
    source: doc.source,
    disclaimer: doc.disclaimer,
    updatedAt: doc.updatedAt,
  }));

  return sendSuccess(res, data, {
    period,
    count: data.length,
    note: "Rashifal content is illustrative cultural material, not a scientific prediction.",
  });
});

/** GET /api/rashifal/:sign */
export const getRashifal = asyncHandler(async (req, res) => {
  const sign = String(req.params.sign || "").toLowerCase();

  if (!SIGNS.includes(sign)) {
    throw ApiError.badRequest(`Unknown sign. Use one of: ${SIGNS.join(", ")}`);
  }

  const doc = await Rashifal.findOne({ sign }).lean();
  if (!doc) throw ApiError.notFound("Rashifal content is not available for this sign yet");

  return sendSuccess(res, {
    ...doc,
    note: "Illustrative cultural content for devotional use; not a scientific prediction.",
  });
});
