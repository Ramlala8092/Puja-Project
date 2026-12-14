import mongoose from "mongoose";

/**
 * Cache of computed panchang values.
 *
 * This collection never stores hand-written panchang data: documents are only
 * written by the calculation service, keyed by date + location. Deleting the
 * collection is always safe - values are recomputed from the ephemeris.
 */
const panchangSchema = new mongoose.Schema(
  {
    dateKey: { type: String, required: true, match: /^\d{4}-\d{2}-\d{2}$/ },
    locationKey: { type: String, required: true },
    location: {
      cityId: { type: String },
      name: { type: String },
      lat: { type: Number },
      lon: { type: Number },
      tz: { type: String },
    },
    data: { type: mongoose.Schema.Types.Mixed, required: true },
    engine: {
      source: { type: String },
      ayanamsaSystem: { type: String },
      ayanamsaValue: { type: Number },
    },
    computedAt: { type: Date, default: Date.now },
  },
  { timestamps: true },
);

panchangSchema.index({ dateKey: 1, locationKey: 1 }, { unique: true });
panchangSchema.index({ computedAt: 1 }, { expireAfterSeconds: 60 * 60 * 24 * 400 });

export const Panchang = mongoose.model("Panchang", panchangSchema);
export default Panchang;
