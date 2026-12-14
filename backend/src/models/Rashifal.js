import mongoose from "mongoose";

const readingSchema = new mongoose.Schema(
  {
    overall: { type: String, trim: true, default: "" },
    career: { type: String, trim: true, default: "" },
    health: { type: String, trim: true, default: "" },
    finance: { type: String, trim: true, default: "" },
    love: { type: String, trim: true, default: "" },
  },
  { _id: false },
);

const localizedReadingSchema = new mongoose.Schema(
  {
    en: { type: readingSchema, default: () => ({}) },
    hi: { type: readingSchema, default: () => ({}) },
  },
  { _id: false },
);

/**
 * Rashifal content.
 *
 * IMPORTANT: this is illustrative cultural content, not a scientific
 * prediction. Every API response carries the disclaimer below and the
 * `source` field so the UI can label it honestly.
 */
const rashifalSchema = new mongoose.Schema(
  {
    sign: {
      type: String,
      required: true,
      unique: true,
      enum: [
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
      ],
    },
    order: { type: Number, min: 1, max: 12, required: true },
    name: {
      en: { type: String, required: true, trim: true },
      hi: { type: String, required: true, trim: true },
    },
    western: { type: String, required: true, trim: true },
    symbol: { type: String, default: "♈" },
    element: {
      en: { type: String, trim: true, default: "" },
      hi: { type: String, trim: true, default: "" },
    },
    luckyNumber: { type: Number, min: 1, max: 99, default: 1 },
    luckyColor: {
      en: { type: String, trim: true, default: "" },
      hi: { type: String, trim: true, default: "" },
    },
    periods: {
      daily: { type: localizedReadingSchema, default: () => ({}) },
      weekly: { type: localizedReadingSchema, default: () => ({}) },
      monthly: { type: localizedReadingSchema, default: () => ({}) },
    },
    source: {
      type: String,
      enum: ["illustrative", "admin"],
      default: "illustrative",
    },
    disclaimer: {
      en: {
        type: String,
        default:
          "Illustrative cultural content for devotional use only. It is not a scientific prediction or professional advice.",
      },
      hi: {
        type: String,
        default:
          "यह सामग्री केवल सांस्कृतिक और भक्ति उद्देश्य के लिए है। यह वैज्ञानिक भविष्यवाणी या पेशेवर सलाह नहीं है।",
      },
    },
    updatedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true },
);

rashifalSchema.index({ order: 1 });

export const Rashifal = mongoose.model("Rashifal", rashifalSchema);
export default Rashifal;
