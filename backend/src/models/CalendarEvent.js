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
 * Admin managed events that are not derived from a lunar rule:
 * temple programmes, satsang, community pujas, reminders ...
 */
const calendarEventSchema = new mongoose.Schema(
  {
    title: { type: localized(true), required: true },
    description: { type: localized(), default: undefined },
    date: { type: Date, required: true, index: true },
    endDate: { type: Date },
    allDay: { type: Boolean, default: true },
    type: {
      type: String,
      enum: ["festival", "vrat", "puja", "temple", "satsang", "other"],
      default: "other",
      index: true,
    },
    location: { type: String, trim: true, maxlength: 200, default: "" },
    link: { type: String, trim: true, default: "" },
    color: { type: String, trim: true, default: "orange" },
    isPublished: { type: Boolean, default: true, index: true },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true },
);

calendarEventSchema.index({ date: 1, isPublished: 1 });

export const CalendarEvent = mongoose.model("CalendarEvent", calendarEventSchema);
export default CalendarEvent;
