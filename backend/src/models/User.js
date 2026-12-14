import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const activitySchema = new mongoose.Schema(
  {
    type: {
      type: String,
      enum: ["login", "register", "puja_view", "step_complete", "favorite", "kundli", "profile"],
      required: true,
    },
    message: { type: String, trim: true, maxlength: 300 },
    meta: { type: mongoose.Schema.Types.Mixed },
    at: { type: Date, default: Date.now },
  },
  { _id: false },
);

const reminderSchema = new mongoose.Schema(
  {
    puja: { type: mongoose.Schema.Types.ObjectId, ref: "Puja" },
    label: { type: String, trim: true, maxlength: 120 },
    time: {
      type: String,
      match: [/^([01]\d|2[0-3]):([0-5]\d)$/, "Reminder time must be HH:MM"],
    },
    days: {
      type: [Number],
      default: [],
      validate: {
        validator: (value) => value.every((day) => day >= 0 && day <= 6),
        message: "Reminder days must be between 0 (Sunday) and 6 (Saturday)",
      },
    },
    enabled: { type: Boolean, default: true },
  },
  { _id: true, timestamps: true },
);

const locationSchema = new mongoose.Schema(
  {
    cityId: { type: String, trim: true, default: "varanasi" },
    name: { type: String, trim: true, default: "Varanasi" },
    lat: { type: Number, min: -90, max: 90, default: 25.3176 },
    lon: { type: Number, min: -180, max: 180, default: 82.9739 },
    tz: { type: String, trim: true, default: "Asia/Kolkata" },
  },
  { _id: false },
);

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
      minlength: 2,
      maxlength: 80,
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, "Please provide a valid email"],
    },
    password: {
      type: String,
      minlength: 8,
      select: false,
    },
    googleId: { type: String, index: true, sparse: true },
    avatar: { type: String, trim: true, default: "" },
    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user",
      index: true,
    },
    language: { type: String, enum: ["en", "hi"], default: "en" },
    location: { type: locationSchema, default: () => ({}) },
    zodiacSign: {
      type: String,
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
      default: "mesh",
    },
    preferences: {
      festivalNotifications: { type: Boolean, default: true },
      dailyPanchang: { type: Boolean, default: true },
      darkMode: { type: Boolean, default: false },
    },
    reminders: { type: [reminderSchema], default: [] },
    activity: { type: [activitySchema], default: [] },
    isActive: { type: Boolean, default: true },
    lastLoginAt: { type: Date },
    passwordChangedAt: { type: Date },
    passwordResetToken: { type: String, select: false },
    passwordResetExpires: { type: Date, select: false },
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: true,
      transform(doc, ret) {
        delete ret.password;
        delete ret.passwordResetToken;
        delete ret.passwordResetExpires;
        delete ret.__v;
        return ret;
      },
    },
  },
);

userSchema.index({ createdAt: -1 });
userSchema.index({ lastLoginAt: -1 });

userSchema.pre("save", async function hashPassword(next) {
  if (!this.isModified("password") || !this.password) return next();
  const salt = await bcrypt.genSalt(12);
  this.password = await bcrypt.hash(this.password, salt);
  if (!this.isNew) this.passwordChangedAt = new Date(Date.now() - 1000);
  return next();
});

userSchema.methods.comparePassword = function comparePassword(candidate) {
  if (!this.password) return Promise.resolve(false);
  return bcrypt.compare(candidate, this.password);
};

/** Keeps the embedded activity log small. */
userSchema.methods.recordActivity = function recordActivity(type, message, meta) {
  this.activity.unshift({ type, message, meta, at: new Date() });
  if (this.activity.length > 100) this.activity = this.activity.slice(0, 100);
};

export const User = mongoose.model("User", userSchema);
export default User;
