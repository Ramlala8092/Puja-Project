import mongoose from "mongoose";

const localized = (required = false) =>
  new mongoose.Schema(
    {
      en: { type: String, trim: true, required },
      hi: { type: String, trim: true, required },
    },
    { _id: false },
  );

const pujaSchema = new mongoose.Schema(
  {
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^[a-z0-9-]+$/, "Slug may only contain lowercase letters, numbers and dashes"],
    },
    title: { type: localized(true), required: true },
    festival: { type: localized(true), required: true },
    description: { type: localized(true), required: true },
    significance: { type: localized(true), required: true },
    preparation: { type: localized(), default: undefined },
    duration: { type: localized(true), required: true },
    bestTime: { type: localized(), default: undefined },
    image: { type: String, trim: true, default: "" },
    emoji: { type: String, trim: true, default: "🙏" },
    color: { type: String, trim: true, default: "from-orange-500 to-amber-500" },
    price: { type: Number, min: 0, max: 100000, default: 0 },
    category: {
      type: String,
      enum: ["festival", "weekly", "vrat", "sanskar", "daily"],
      default: "festival",
      index: true,
    },
    level: {
      type: String,
      enum: ["beginner", "intermediate", "advanced"],
      default: "beginner",
    },
    videoUrl: { type: String, trim: true, default: "" },
    audioUrl: { type: String, trim: true, default: "" },
    tags: [{ type: String, trim: true, lowercase: true }],
    steps: [{ type: mongoose.Schema.Types.ObjectId, ref: "PujaStep" }],
    samagri: [{ type: mongoose.Schema.Types.ObjectId, ref: "PujaSamagri" }],
    isFeatured: { type: Boolean, default: false, index: true },
    isPublished: { type: Boolean, default: true, index: true },
    order: { type: Number, default: 0 },
    viewCount: { type: Number, default: 0, min: 0 },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true },
);

pujaSchema.index({ "title.en": "text", "title.hi": "text", "description.en": "text" });
pujaSchema.index({ isPublished: 1, isFeatured: 1, order: 1 });

export const Puja = mongoose.model("Puja", pujaSchema);
export default Puja;
