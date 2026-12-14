import mongoose from "mongoose";

const localized = (required = false) =>
  new mongoose.Schema(
    {
      en: { type: String, trim: true, required },
      hi: { type: String, trim: true, required },
    },
    { _id: false },
  );

/**
 * Festival content + the lunar rule that produces its date.
 * The date itself is always computed by services/panchang.
 */
const festivalSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    name: { type: localized(true), required: true },
    type: {
      type: String,
      enum: ["festival", "vrat"],
      default: "festival",
      index: true,
    },
    description: { type: localized(), default: undefined },
    emoji: { type: String, trim: true, default: "🪔" },
    image: { type: String, trim: true, default: "" },
    regions: [{ type: String, trim: true }],
    rule: {
      month: { type: Number, min: 0, max: 11 },
      paksha: { type: String, enum: ["shukla", "krishna", "both"] },
      tithi: { type: Number, min: 1, max: 15 },
      window: {
        type: String,
        enum: ["sunrise", "midday", "aparahna", "pradosh", "nishita", "moonrise"],
        default: "sunrise",
      },
      solarSign: { type: Number, min: 0, max: 11 },
      fixed: {
        month: { type: Number, min: 1, max: 12 },
        day: { type: Number, min: 1, max: 31 },
      },
    },
    isActive: { type: Boolean, default: true, index: true },
    isFeatured: { type: Boolean, default: false },
    source: {
      type: String,
      enum: ["classical-rule", "admin"],
      default: "classical-rule",
    },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true },
);

festivalSchema.index({ isActive: 1, type: 1 });

export const Festival = mongoose.model("Festival", festivalSchema);
export default Festival;
