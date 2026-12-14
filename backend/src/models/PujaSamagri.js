import mongoose from "mongoose";

const pujaSamagriSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    name: {
      en: { type: String, required: true, trim: true },
      hi: { type: String, required: true, trim: true },
    },
    category: {
      type: String,
      enum: ["flowers", "fruits", "food", "puja-items", "idols", "clothing", "other"],
      default: "other",
      index: true,
    },
    description: {
      en: { type: String, trim: true, default: "" },
      hi: { type: String, trim: true, default: "" },
    },
    isEssential: { type: Boolean, default: true },
    pujas: [{ type: mongoose.Schema.Types.ObjectId, ref: "Puja" }],
  },
  { timestamps: true },
);

pujaSamagriSchema.index({ "name.en": "text", "name.hi": "text" });

export const PujaSamagri = mongoose.model("PujaSamagri", pujaSamagriSchema);
export default PujaSamagri;
