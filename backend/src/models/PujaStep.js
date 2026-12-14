import mongoose from "mongoose";

const localized = (required = false) =>
  new mongoose.Schema(
    {
      en: { type: String, trim: true, required },
      hi: { type: String, trim: true, required },
    },
    { _id: false },
  );

const pujaStepSchema = new mongoose.Schema(
  {
    puja: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Puja",
      required: true,
      index: true,
    },
    order: { type: Number, required: true, min: 1 },
    title: { type: localized(true), required: true },
    instruction: { type: localized(true), required: true },
    material: { type: localized(), default: undefined },
    mantra: {
      sanskrit: { type: String, trim: true, default: "" },
      transliteration: { type: String, trim: true, default: "" },
      hindiMeaning: { type: String, trim: true, default: "" },
      englishMeaning: { type: String, trim: true, default: "" },
    },
    image: { type: String, trim: true, default: "" },
    audioUrl: { type: String, trim: true, default: "" },
    durationMinutes: { type: Number, min: 0, max: 240, default: 2 },
  },
  { timestamps: true },
);

pujaStepSchema.index({ puja: 1, order: 1 }, { unique: true });

export const PujaStep = mongoose.model("PujaStep", pujaStepSchema);
export default PujaStep;
