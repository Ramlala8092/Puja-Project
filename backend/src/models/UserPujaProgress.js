import mongoose from "mongoose";

const userPujaProgressSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    puja: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Puja",
      required: true,
      index: true,
    },
    completedSteps: {
      type: [Number],
      default: [],
      validate: {
        validator: (value) => value.every((step) => step >= 0 && step < 500),
        message: "Invalid step index",
      },
    },
    currentStep: { type: Number, min: 0, default: 0 },
    totalSteps: { type: Number, min: 0, default: 0 },
    percent: { type: Number, min: 0, max: 100, default: 0 },
    startedAt: { type: Date, default: Date.now },
    lastActivityAt: { type: Date, default: Date.now },
    completedAt: { type: Date },
    notes: { type: String, trim: true, maxlength: 1000, default: "" },
  },
  { timestamps: true },
);

userPujaProgressSchema.index({ user: 1, puja: 1 }, { unique: true });
userPujaProgressSchema.index({ user: 1, lastActivityAt: -1 });

export const UserPujaProgress = mongoose.model(
  "UserPujaProgress",
  userPujaProgressSchema,
);
export default UserPujaProgress;
