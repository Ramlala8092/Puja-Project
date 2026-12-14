import mongoose from "mongoose";

/**
 * Kundli / birth chart.
 *
 * Lagna, Rashi, Nakshatra and the basic planetary positions are computed by the
 * local astronomical engine (see services/panchang/astro.js). House cusps,
 * dashas and matchmaking require a dedicated astrology service and are marked
 * as `requiresExternalService` in the response.
 */
const kundliSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      index: true,
    },
    birthDetails: {
      name: { type: String, trim: true, maxlength: 80, default: "" },
      date: { type: String, required: true, match: /^\d{4}-\d{2}-\d{2}$/ },
      time: { type: String, required: true, match: /^([01]\d|2[0-3]):([0-5]\d)$/ },
      place: { type: String, trim: true, required: true, maxlength: 120 },
      latitude: { type: Number, required: true, min: -90, max: 90 },
      longitude: { type: Number, required: true, min: -180, max: 180 },
      timezone: { type: String, required: true, trim: true },
    },
    result: {
      lagna: {
        index: { type: Number },
        name: { en: String, hi: String },
        degreeInSign: Number,
      },
      rashi: {
        index: { type: Number },
        name: { en: String, hi: String },
      },
      nakshatra: {
        index: { type: Number },
        name: { en: String, hi: String },
        pada: Number,
      },
      moonLongitude: Number,
      sunLongitude: Number,
      sunrise: Date,
      sunset: Date,
      planets: [
        {
          key: String,
          name: { en: String, hi: String },
          longitude: Number,
          rashi: { en: String, hi: String },
          degreeInSign: Number,
          retrograde: Boolean,
        },
      ],
      houses: [
        {
          number: Number,
          rashi: { en: String, hi: String },
        },
      ],
    },
    engine: {
      source: String,
      ayanamsa: String,
      computedAt: Date,
    },
    requiresExternalService: {
      type: Boolean,
      default: true,
    },
    externalNotes: {
      en: { type: String, default: "" },
      hi: { type: String, default: "" },
    },
  },
  { timestamps: true },
);

kundliSchema.index({ user: 1, createdAt: -1 });

export const Kundli = mongoose.model("Kundli", kundliSchema);
export default Kundli;
