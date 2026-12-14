import { Router } from "express";
import { body, param } from "express-validator";
import {
  addReminder,
  deleteAccount,
  deleteReminder,
  getActivity,
  getProfile,
  updateProfile,
} from "../controllers/userController.js";
import { protect } from "../middleware/auth.js";
import { validate } from "../middleware/validate.js";

const router = Router();

router.use(protect);

router.get("/profile", getProfile);
router.put(
  "/profile",
  body("name").optional().trim().isLength({ min: 2, max: 80 }),
  body("avatar").optional().isString().isLength({ max: 500 }),
  body("language").optional().isIn(["en", "hi"]),
  body("zodiacSign")
    .optional()
    .isIn([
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
    ]),
  validate,
  updateProfile,
);

router.get("/activity", getActivity);

router.post(
  "/reminders",
  body("label").trim().isLength({ min: 2, max: 120 }).withMessage("Reminder label is required"),
  body("time").matches(/^([01]\d|2[0-3]):([0-5]\d)$/).withMessage("Time must be HH:MM"),
  body("days").optional().isArray(),
  validate,
  addReminder,
);

router.delete(
  "/reminders/:reminderId",
  param("reminderId").isMongoId().withMessage("Invalid reminder id"),
  validate,
  deleteReminder,
);

router.delete("/account", deleteAccount);

export default router;
